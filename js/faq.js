// FAQ page code

// open all / close all
var faqItems = document.querySelectorAll('.faq-list details');
document.getElementById('faqOpenAll').addEventListener('click', function () {
  for (var i = 0; i < faqItems.length; i++) {
    faqItems[i].setAttribute('open', '');
  }
});
document.getElementById('faqCloseAll').addEventListener('click', function () {
  for (var i = 0; i < faqItems.length; i++) {
    faqItems[i].removeAttribute('open');
  }
});

// search box: hide the questions that do not have the typed word
var box = document.getElementById('faqSearch');
var count = document.getElementById('faqCount');
box.addEventListener('input', function () {
  var term = box.value.trim().toLowerCase();
  var shown = 0;
  for (var i = 0; i < faqItems.length; i++) {
    var match = faqItems[i].textContent.toLowerCase().indexOf(term) !== -1;
    faqItems[i].style.display = match ? '' : 'none';
    if (match) {
      shown++;
    }
  }
  count.textContent = term ? shown + ' of ' + faqItems.length + ' questions match' : '';
});

// Instagram posts as cards that move by themselves
var instaPosts = [
  { link: 'https://www.instagram.com/ronakenterprise.tyres', image: 'images/insta-1.jpg', alt: 'Instagram post: With best tyres, you are always the winner. A tyre tic-tac-toe on a forest road.' },
  { link: 'https://www.instagram.com/ronakenterprise.tyres', image: 'images/insta-2.jpg', alt: 'Instagram post: Roaming around? Get a smoother upgrade, Michelin and Bridgestone tyres at Ronak Enterprises.' },
  { link: 'https://www.instagram.com/ronakenterprise.tyres', image: 'images/insta-3.jpg', alt: 'Instagram post for Children\'s Day: 20% less noise equals 100% more giggles.' },
  { link: 'https://www.instagram.com/ronakenterprise.tyres', image: 'images/insta-4.jpg', alt: 'Instagram post: Paisa nahi, quality and safety matters. Michelin and Bridgestone tyres, a grey car in front of a city building.' },
  { link: 'https://www.instagram.com/ronakenterprise.tyres', image: 'images/insta-5.jpg', alt: 'Instagram post: the world\'s best and most liked tyre brands, Michelin and Bridgestone, available in Anand.' },
  { link: 'https://www.instagram.com/ronakenterprise.tyres', image: 'images/insta-6.jpg', alt: 'Instagram post: Adventure or family? We are there for both. A grey SUV on a forest trail.' },
  { link: 'https://www.instagram.com/ronakenterprise.tyres', image: 'images/insta-7.jpg', alt: 'Instagram post: the first Michelin logo, a trivia post about the pioneer of the tubeless tyre.' },
  { link: 'https://www.instagram.com/ronakenterprise.tyres', image: 'images/insta-8.jpg', alt: 'Instagram post: Monsoon checklist, four tyre care tips for wet roads.' },
  { link: 'https://www.instagram.com/ronakenterprise.tyres', image: 'images/insta-9.jpg', alt: 'Instagram post: a quiz about the purpose of a drop centre rim in a tyre.' },
  { link: 'https://www.instagram.com/ronakenterprise.tyres', image: 'images/insta-10.jpg', alt: 'Instagram post: conquer the wet roads like a pro, four tyre care tips.' },
  { link: 'https://www.instagram.com/ronakenterprise.tyres', image: 'images/insta-11.jpg', alt: 'Instagram post: a quiz about what a green valve stem cap means in tyres.' },
  { link: 'https://www.instagram.com/ronakenterprise.tyres', image: 'images/insta-12.jpg', alt: 'Instagram post: Puncture the Myths, about the air pressure printed on a tyre.' },
  { link: 'https://www.instagram.com/ronakenterprise.tyres', image: 'images/insta-13.jpg', alt: 'Instagram post: myth versus fact on filling tyres with nitrogen.' },
  { link: 'https://www.instagram.com/ronakenterprise.tyres', image: 'images/insta-15.jpg', alt: 'Instagram post: tyre markings explained.' },
  { link: 'https://www.instagram.com/ronakenterprise.tyres', image: 'images/insta-16.jpg', alt: 'Instagram post: the most expensive tyre, Z-Tyres.' },
  { link: 'https://www.instagram.com/ronakenterprise.tyres', image: 'images/insta-17.jpg', alt: 'Instagram post: Rolling Life 365, 8.3 million tyres a day.' },
  { link: 'https://www.instagram.com/ronakenterprise.tyres', image: 'images/insta-18.jpg', alt: 'Instagram post: where the name tyre comes from.' }
];
var slider = document.getElementById('instaSlider');
for (var i = 0; i < instaPosts.length; i++) {
  var p = instaPosts[i];
  var a = document.createElement('a');
  a.className = 'insta-card';
  a.href = p.link;
  a.target = '_blank';
  a.rel = 'noopener';
  if (p.image) {
    a.innerHTML = '<img src="' + p.image + '" alt="' + p.alt + '" loading="lazy"><span class="insta-tag">Instagram</span>';
  } else {
    a.setAttribute('aria-label', 'Instagram post ' + (i + 1) + ' (opens Instagram)');
    a.innerHTML = '<span class="insta-ph"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1"/></svg><b>Post ' + (i + 1) + '</b></span><span class="insta-tag">Instagram</span>';
  }
  slider.appendChild(a);
}
var paused = false;
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
slider.addEventListener('mouseenter', function () { paused = true; });
slider.addEventListener('mouseleave', function () { paused = false; });
slider.addEventListener('touchstart', function () { paused = true; });
slider.addEventListener('touchend', function () { setTimeout(function () { paused = false; }, 4000); });
slider.addEventListener('focusin', function () { paused = true; });
slider.addEventListener('focusout', function () { paused = false; });
if (!reduce) {
  setInterval(function () {
    if (paused) { return; }
    var step = slider.querySelector('.insta-card').offsetWidth + 20;
    if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 10) {
      slider.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      slider.scrollBy({ left: step, behavior: 'smooth' });
    }
  }, 3500);
}
