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

// Contact form: validation, then opens Gmail with the message filled in.
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = document.getElementById('formStatus');

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      status.textContent = 'Please complete all required fields correctly.';
      status.className = 'form-status error';
      return;
    }

    // Honeypot check for simple bot submissions.
    if (contactForm.elements['_honey'] && contactForm.elements['_honey'].value) return;

    // Collect the form fields.
    const data = Object.fromEntries(new FormData(contactForm).entries());
    const subject = data.subject || ('Portfolio message from ' + (data.name || 'a visitor'));

    const lines = [];
    for (const key in data) {
      if (key.startsWith('_') || key === 'subject') continue;
      lines.push(key.charAt(0).toUpperCase() + key.slice(1) + ': ' + data[key]);
    }

    const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=tanni23105101041@diu.edu.bd'
      + '&su=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(lines.join('\n\n'));

    window.open(gmailUrl, '_blank', 'noopener');

    status.textContent = 'Gmail is opening in a new tab. Please press Send there to deliver your message.';
    status.className = 'form-status success';
  });
}
