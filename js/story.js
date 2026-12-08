// Our Story page: the hero picture moves a little when you scroll
var heroBg = document.getElementById('heroBg');
window.addEventListener('scroll', function () {
  if (heroBg) {
    heroBg.style.transform = 'translateY(' + (window.scrollY * 0.3) + 'px) scale(1.08)';
  }
});
