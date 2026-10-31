# Fix GitHub Push Permission Error

This change resolves the **"Insufficient permissions to push workflow files"** error when pushing from AI Studio to GitHub by removing the GitHub Actions workflow configuration that triggers GitHub's restricted `workflows` OAuth scope, while keeping all 11 EduQuantum Kota content and UI updates intact.

## User Review & Critical Decisions

> [!IMPORTANT]
> GitHub blocks pushes containing workflow automation definitions unless the connected GitHub App is explicitly re-authorized with elevated `workflows` permissions. Removing the workflow configuration allows immediate one-click pushing from AI Studio with existing permissions.

- **Confirmed Fix**: Remove the GitHub Actions workflow directory and temporary error-screenshot attachments so the commit contains only standard application code and configuration, allowing AI Studio to push cleanly to GitHub right away.

---

## 1. Overview & Core Concept

- **What It Does**: Eliminates the blocked workflow file from the workspace so AI Studio's standard GitHub integration can commit and push all updated EduQuantum Kota landing page changes without requiring OAuth re-authorization.
- **Target Audience / Persona**: Project owner pushing updated franchise website changes from AI Studio to GitHub for live deployment.
- **Key Value**: Unblocks GitHub synchronization immediately while preserving 100% of the faculty, founder, `17+` experience, CTA, trust bar, comparison, and helpline updates.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Clean GitHub Push**: After removing the workflow configuration, clicking **Commit / Push to GitHub** in AI Studio succeeds immediately without any permission modal or error toast.
  2. **Unchanged Live Landing Experience**: All 11 approved visual and copy updates on the EduQuantum Kota landing page remain completely preserved across desktop, mobile, and multilingual views (`English`, `Hindi`, `Marathi`, `Gujarati`).
- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Retains the existing Kota academic luxury palette (`#002D62` Royal Navy, `#FDFDFD` Off-White, `#D4AF37` Gold) and clean typography (`Playfair Display` + `Outfit`).
- **Interactive Feedback & Motion**: All WhatsApp inquiry forms, Profit Estimator sliders, PDF Business Blueprint downloads, and mobile sticky CTAs continue working identically.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Remove Workflow Configuration Instead of Requiring GitHub App Re-Authorization**
  - *Chosen Approach*: Delete the GitHub Actions workflow directory while keeping the relative asset build configuration (`base: './'`) intact.
  - *Why*: Standard deployment platforms connected to GitHub (Vercel, Netlify, Cloudflare Pages, Hostinger, etc.) build the React app automatically on push without needing a GitHub Actions workflow file, and removing it immediately clears the permission block in AI Studio.
  - *Alternatives Considered*: Asking the user to manually revoke and re-authorize OAuth scopes in GitHub Settings adds unnecessary friction and risk.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Diagram**:

```text
┌──────────────────────────────────────────────────────────────────────┐
│                      AI Studio Workspace Commit                      │
│  ├─ Updated Landing Page & Faculty Records (All 11 Changes Intact)   │
│  ├─ Relative Build Config (Works on Root & Subpath Deployments)      │
│  └─ [REMOVED] Restricted Workflow Config (Unblocks Standard OAuth)   │
└──────────────────────────────────┬───────────────────────────────────┘
                                   │
                    Standard `contents:write` Push
                                   │
                                   ▼
┌──────────────────────────────────────────────────────────────────────┐
│                         GitHub Repository                            │
│          Triggers Automatic Live Build on Connected Host             │
└──────────────────────────────────────────────────────────────────────┘
```

- **Data Model & State**: No changes to application state, translations, or faculty records; all 11 content updates remain active.
- **Interactive Component & State Mapping**: Verified via production build and TypeScript check after removing the workflow directory and temporary screenshot files.
