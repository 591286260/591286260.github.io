document.getElementById('year').textContent = new Date().getFullYear();

const buttons = document.querySelectorAll('[data-filter]');
const publications = document.querySelectorAll('.publication-list li');

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    buttons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    publications.forEach((publication) => {
      publication.hidden = filter !== 'all' && publication.dataset.kind !== filter;
    });
  });
});
