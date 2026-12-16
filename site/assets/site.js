const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('is-open', !isOpen);
  });
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
    }
  });
}

const currentPath = window.location.pathname.replace(/index\.html$/, '').replace(/\/$/, '') || '/';
document.querySelectorAll('.main-nav a[data-route]').forEach((link) => {
  const route = link.getAttribute('data-route').replace(/\/$/, '') || '/';
  if (route === currentPath || (route !== '/' && currentPath.startsWith(`${route}/`))) link.setAttribute('aria-current', 'page');
});

const inquiryForm = document.querySelector('#inquiry-form');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!inquiryForm.reportValidity()) return;
    const data = new FormData(inquiryForm);
    const subject = `Steamline Growth inquiry — ${data.get('game') || data.get('name')}`;
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Game: ${data.get('game') || 'Not provided'}`,
      `Stage: ${data.get('stage') || 'Not provided'}`,
      '',
      'Project details:',
      data.get('message')
    ].join('\n');
    const mailto = `mailto:michaelgiannecchinirh760@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    const status = document.querySelector('#form-status');
    if (status) status.textContent = 'Your email app should open with a draft addressed to Michael; this site does not send or store your information.';
  });
}

document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = new Date().getFullYear();
});


document.querySelectorAll('[data-evidence-open]').forEach((trigger) => {
  const dialogId = trigger.getAttribute('aria-controls');
  const dialog = dialogId ? document.getElementById(dialogId) : null;
  if (!dialog || typeof dialog.showModal !== 'function') return;

  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    dialog.showModal();
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
});
