/* ==========================================================================
   WHATSAPP QUICK CONNECT (contact-info-card link only)
   ========================================================================== */

function openWhatsAppConnect() {
  const text = encodeURIComponent('Hello! I came across your Laravel portfolio and would like to discuss PHP Laravel job opportunities in the UAE.');
  window.open(`https://wa.me/971541445421?text=${text}`, '_blank');
}