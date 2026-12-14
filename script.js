/* ==========================================================
   1. Dark / light mode
   Dark is the default. The visitor's choice is remembered.
   ========================================================== */
const themeBtn = document.getElementById('themeBtn');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  if (themeBtn) {
    themeBtn.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
    themeBtn.setAttribute('aria-pressed', String(theme === 'light'));
  }
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem('theme');
} catch (error) {
  // Storage can be blocked in some browsers. The default theme is used.
}
applyTheme(savedTheme === 'light' ? 'light' : 'dark');

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch (error) {
      // Ignore. The theme still changes for this visit.
    }
  });
}

/* ==========================================================
   2. Mobile navigation menu
   ========================================================== */
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ==========================================================
   3. Current year in the footer
   ========================================================== */
const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

/* ==========================================================
   4. Contact form: check the fields, then open Gmail
      with the message already filled in
   ========================================================== */
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = document.getElementById('formStatus');

    // Stop if a required field is empty or wrong.
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      status.textContent = 'Please complete all required fields correctly.';
      status.className = 'form-status error';
      return;
    }

    // Simple spam check: bots fill the hidden field, people never see it.
    if (contactForm.elements['_honey'] && contactForm.elements['_honey'].value) {
      return;
    }

    // Collect the form fields.
    const data = Object.fromEntries(new FormData(contactForm).entries());
    const subject = data.subject || ('Portfolio message from ' + (data.name || 'a visitor'));

    const lines = [];
    for (const key in data) {
      if (key.startsWith('_') || key === 'subject') continue;
      lines.push(key.charAt(0).toUpperCase() + key.slice(1) + ': ' + data[key]);
    }

    // Build the Gmail compose link and open it in a new tab.
    const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=tanni23105101041@diu.edu.bd'
      + '&su=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(lines.join('\n\n'));

    window.open(gmailUrl, '_blank', 'noopener');

    status.textContent = 'Gmail is opening in a new tab. Please press Send there to deliver your message.';
    status.className = 'form-status success';
  });
}
