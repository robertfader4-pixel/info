document.querySelectorAll('.term').forEach(term => {
  term.setAttribute('tabindex', '0');
  term.addEventListener('click', () => {
    document.querySelectorAll('.term.active').forEach(t => {
      if (t !== term) t.classList.remove('active');
    });
    term.classList.toggle('active');
  });
});

document.addEventListener('click', event => {
  if (!event.target.classList.contains('term')) {
    document.querySelectorAll('.term.active').forEach(t => t.classList.remove('active'));
  }
});
