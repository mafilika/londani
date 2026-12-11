(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  }));
  document.getElementById('year').textContent = new Date().getFullYear();

  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    items.forEach(item => observer.observe(item));
  } else items.forEach(item => item.classList.add('visible'));

  const lightbox = document.getElementById('lightbox');
  const image = lightbox.querySelector('img');
  const caption = lightbox.querySelector('p');
  document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
    image.src = item.dataset.src;
    image.alt = item.dataset.title;
    caption.textContent = item.dataset.title + ' — illustrative reference';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }));
  const close = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    image.src = '';
    document.body.style.overflow = '';
  };
  lightbox.querySelector('.lightbox-close').addEventListener('click', close);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  document.getElementById('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent('Plumbing enquiry — ' + data.get('service'));
    const body = encodeURIComponent(
      'Hello Roandiswa Plumbing Solutions,\n\nI would like to request a plumbing quote.\n\n' +
      'Full name: ' + data.get('name') + '\n' +
      'Phone: ' + data.get('phone') + '\n' +
      'Email: ' + (data.get('email') || 'Not provided') + '\n' +
      'Service: ' + data.get('service') + '\n\n' +
      'Project description:\n' + data.get('message') + '\n\nThank you.'
    );
    document.getElementById('form-status').textContent = 'An email draft is being prepared in your email application. Review it and press Send to submit your enquiry.';
    window.location.href = 'mailto:Londoniisrael@gmail.com?subject=' + subject + '&body=' + body;
  });
})();