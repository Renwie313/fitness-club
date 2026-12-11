document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.textContent = isOpen ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = '☰';
    }));
  }

  const form = document.querySelector('#contact-form');
  const message = document.querySelector('#form-message');
  if (form && message) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const name = document.querySelector('#name').value.trim();
      if (!name) return;
      message.textContent = `Дякуємо, ${name}! Демонстраційну заявку сформовано.`;
      form.reset();
    });
  }

  const filterButtons = document.querySelectorAll('.filter-button');
  const rows = document.querySelectorAll('.timetable tbody tr');
  const noResults = document.querySelector('#no-results');
  if (filterButtons.length && rows.length) {
    filterButtons.forEach(button => button.addEventListener('click', () => {
      filterButtons.forEach(item => item.classList.remove('active'));
      button.classList.add('active');
      const filter = button.dataset.filter;
      let shown = 0;
      rows.forEach(row => {
        const visible = filter === 'all' || row.dataset.type === filter;
        row.hidden = !visible;
        if (visible) shown++;
      });
      if (noResults) noResults.hidden = shown !== 0;
    }));
  }
});
