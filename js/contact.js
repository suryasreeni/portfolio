/* ==========================================================================
   CONTACT FORM & WHATSAPP SUBMISSION
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
});

/* Contact Form Validation & WhatsApp Submission */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const company = document.getElementById('form-company').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) {
      showAlert('Please fill in all required fields.', 'error');
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Opening WhatsApp...';
    btn.disabled = true;

    const waText =
      `Hello Surya, I'm ${name} (${email})` +
      (company ? ` from ${company}` : '') +
      `.\n\n${message}`;

    const waUrl = `https://wa.me/971541445421?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, '_blank');

    showAlert('Redirecting you to WhatsApp to send your message directly.', 'success');
    form.reset();

    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.disabled = false;
    }, 2000);
  });
}

function showAlert(msg, type) {
  const alertBox = document.getElementById('form-alert');
  if (!alertBox) return;

  alertBox.style.display = 'block';
  alertBox.textContent = msg;

  if (type === 'success') {
    alertBox.style.background = 'rgba(16, 185, 129, 0.15)';
    alertBox.style.border = '1px solid rgba(16, 185, 129, 0.4)';
    alertBox.style.color = '#34d399';
  } else {
    alertBox.style.background = 'rgba(239, 68, 68, 0.15)';
    alertBox.style.border = '1px solid rgba(239, 68, 68, 0.4)';
    alertBox.style.color = '#f87171';
  }
}

/* Quick WhatsApp Click Launcher (used by the WhatsApp link in contact-info-card) */
/* ==========================================================================
   WHATSAPP QUICK CONNECT (contact-info-card link only)
   ========================================================================== */

/* Quick WhatsApp Click Launcher (used by the WhatsApp link in contact-info-card) */
function openWhatsAppConnect() {
  const text = encodeURIComponent('Hello! I came across your Laravel portfolio and would like to discuss PHP Laravel job opportunities in the UAE.');
  window.open(`https://wa.me/971541445421?text=${text}`, '_blank');
}