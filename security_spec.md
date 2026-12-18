# EduQuantum Kota Security & Data Invariants Specification

## 1. Data Invariants
1. **PII Isolation (`leads/{leadId}`)**: Customer names, target cities, and 10-digit WhatsApp phone numbers are strictly protected PII. Public visitors may ONLY `create` a new inquiry (status hardcoded to `'new'`, phone matching `^[0-9]{10}$`). Reading (`get`, `list`), updating status/notes, and deleting leads are strictly restricted to verified admins (`isAdmin()`).
2. **Analytics Integrity (`visitor_sessions/{sessionId}`)**: Behavioral tracking documents store zero PII. Public visitors can initialize (`create`) and incrementally update (`update`) their active session (`maxScrollDepth` in `0..100`, bounded `sectionsViewed <= 15` and `actions <= 25`, immutable `sessionId` and `createdAt`, server-enforced `request.time`). Only verified admins can read (`get`, `list`) or delete session records.
3. **Admin Identity Enforcement**: Admin access strictly requires `request.auth != null && request.auth.token.email_verified == true` AND either the bootstrapped owner email (`eduquantumkota@gmail.com`) or an active record in `/admins/{request.auth.uid}`.

## 2. Adversarial "Dirty Dozen" Payloads (All Blocked)
1. Unauthenticated `list` or `get` on `/leads` -> Denied by `isAdmin()`.
2. Unauthenticated `list` or `get` on `/visitor_sessions` -> Denied by `isAdmin()`.
3. Signed-in non-admin Gmail user (`random@gmail.com`) reading `/leads` -> Denied by `isAdmin()`.
4. Spoofed token matching admin email where `email_verified == false` -> Denied by `request.auth.token.email_verified == true`.
5. Lead creation with ghost field (`isVerified: true` or `adminOverride: true`) -> Denied by `data.keys().hasOnly(...)`.
6. Lead creation with non-`'new'` initial status (`status: 'onboarded'`) -> Denied by `data.status == 'new'`.
7. Lead creation with invalid or 1MB `phone` string -> Denied by `data.phone.matches('^[0-9]{10}$')`.
8. Lead creation with fake client timestamp (`createdAt` != `request.time`) -> Denied by `data.createdAt == request.time`.
9. Visitor session `create` with 1.5KB document ID -> Denied by `isValidId(sessionId)`.
10. Visitor session `update` mutating `sessionId`, `deviceType`, or `createdAt` -> Denied by `affectedKeys().hasOnly(...)` & immutability check.
11. Visitor session `update` injecting >25 actions (`Denial of Wallet` array bloat) -> Denied by `data.actions.size() <= 25`.
12. Non-admin creating self-entry in `/admins/{uid}` (privilege escalation) -> Denied by `allow create: if isAdmin()`.
