// Mobile navigation toggle and current year
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false');
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Contact form: validation + email delivery through FormSubmit AJAX.
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      status.textContent = 'Please complete all required fields correctly.';
      status.className = 'form-status error';
      return;
    }

    // Honeypot check for simple bot submissions.
    if (contactForm.elements['_honey'].value) return;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    status.textContent = 'Sending your message...';
    status.className = 'form-status';

    // Convert form fields to JSON for FormSubmit's AJAX endpoint.
    const formData = new FormData(contactForm);
    const payload = Object.fromEntries(formData.entries());
    delete payload['_honey'];

    try {
      const response = await fetch('https://formsubmit.co/ajax/tanni23105101041@diu.edu.bd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json();

      if (response.ok && (result.success === true || result.success === 'true')) {
        status.textContent = 'Your message was sent successfully! Thank you for contacting me.';
        status.className = 'form-status success';
        contactForm.reset();
      } else {
        throw new Error(result.message || 'The form service could not accept the message.');
      }
    } catch (error) {
      status.textContent = error.message ? ('Message not sent: ' + error.message + ' If this is your first submission, check your inbox and Spam for FormSubmit activation. You can also email tanni23105101041@diu.edu.bd directly.') : 'Sorry, your message could not be sent right now. Please email me directly at tanni23105101041@diu.edu.bd.';
      status.className = 'form-status error';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
    }
  });
}
