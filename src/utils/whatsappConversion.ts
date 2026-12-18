export const sendEnquiryAndOpenWhatsApp = (waUrl: string) => {
  // Pehle blank tab kholo (popup blocker se bachne ke liye, user click ke turant baad)
  const waWindow = window.open('', '_blank');

  let opened = false;
  const goToWhatsApp = () => {
    if (opened) return;
    opened = true;
    if (waWindow) waWindow.location.href = waUrl;
    else window.open(waUrl, '_blank');
  };

  if (typeof window.gtag !== 'function') {
    goToWhatsApp();
    return;
  }

  window.gtag('event', 'conversion', {
    send_to: 'AW-17935729584/tWbdCOeqo88dELCHtuhC',
    value: 1.0,
    currency: 'INR',
    event_callback: goToWhatsApp,
    event_timeout: 2000,
  });

  // Fallback: 2 second mein WhatsApp zaroor khul jaye
  setTimeout(goToWhatsApp, 2000);
};
