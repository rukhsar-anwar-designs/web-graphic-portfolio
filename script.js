// Filter for Graphic Designs
const buttons = document.querySelectorAll('.filters button');
const designs = document.querySelectorAll('.design');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.getAttribute('data-filter');
    designs.forEach(d => {
      if (cat === 'all' || d.getAttribute('data-cat') === cat) {
        d.style.display = 'block';
      } else {
        d.style.display = 'none';
      }
    });
  });
});
