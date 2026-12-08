    // Open / close every answer at once (Module 7: loops + attribute changes)
    document.getElementById('faqOpenAll').addEventListener('click', function () {
      document.querySelectorAll('.faq-list details').forEach(function (item) {
        item.setAttribute('open', '');
      });
    });
    document.getElementById('faqCloseAll').addEventListener('click', function () {
      document.querySelectorAll('.faq-list details').forEach(function (item) {
        item.removeAttribute('open');
      });
    });

    // Music is ON by default. Browsers refuse sound until the visitor interacts,
    var music = document.getElementById('bgMusic');
    var toggle = document.getElementById('musicToggle');
    music.volume = 0.45;
    var started = false;
    var mutedByUser = localStorage.getItem('musicOff') === '1';

    function startMusic() {
      if (started || mutedByUser) { return; }
      var saved = parseFloat(localStorage.getItem('musicTime'));
      if (saved) { music.currentTime = saved; }
      var attempt = music.play();
      if (attempt && attempt.then) {
        attempt.then(function () {
          started = true;
          toggle.classList.add('playing');
        }).catch(function () {  });
      }
    }
    startMusic();
    ['click', 'keydown', 'touchstart'].forEach(function (name) {
      document.addEventListener(name, startMusic);
    });
    window.addEventListener('pagehide', function () {
      localStorage.setItem('musicTime', music.currentTime);
    });
    music.addEventListener('timeupdate', function () {
      localStorage.setItem('musicTime', music.currentTime);
    });

    toggle.addEventListener('click', function (event) {
      event.stopPropagation();
      if (music.paused) {
        mutedByUser = false;
        localStorage.removeItem('musicOff');
        music.play();
        started = true;
        toggle.classList.add('playing');
      } else {
        mutedByUser = true;
        localStorage.setItem('musicOff', '1');
        music.pause();
        toggle.classList.remove('playing');
      }
    });
    var toTop = document.getElementById('toTop');
    function updateScrollBtn() {
      toTop.classList.toggle('down', window.scrollY < 500);
    }
    updateScrollBtn();
    window.addEventListener('scroll', updateScrollBtn);
    toTop.addEventListener('click', function () {
      if (window.scrollY < 500) {
        window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.section .wrap, .page-hero .wrap, .drive-grid, .reviews-scroller').forEach(function (el) {
      el.classList.add('reveal');
      revealObserver.observe(el);
    });

    var progress = document.getElementById('scrollProgress');
    var heroBg = document.getElementById('heroBg');
    window.addEventListener('scroll', function () {
      var max = document.body.scrollHeight - window.innerHeight;
      progress.style.width = (window.scrollY / max * 100) + '%';
      if (heroBg) { heroBg.style.transform = 'translateY(' + (window.scrollY * 0.3) + 'px) scale(1.08)'; }
    });

    var scroller = document.getElementById('reviewsScroller');
    if (scroller) {
      document.getElementById('revPrev').addEventListener('click', function () {
        scroller.scrollBy({ left: -360, behavior: 'smooth' });
      });
      document.getElementById('revNext').addEventListener('click', function () {
        scroller.scrollBy({ left: 360, behavior: 'smooth' });
      });
    }

  

  // FAQ search: hide the questions that do not contain what was typed
  (function () {
    var box = document.getElementById('faqSearch');
    var items = document.querySelectorAll('.faq-list details');
    var count = document.getElementById('faqCount');
    if (!box) { return; }
    box.addEventListener('input', function () {
      var term = box.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (item) {
        var match = item.textContent.toLowerCase().indexOf(term) !== -1;
        item.style.display = match ? '' : 'none';
        if (match) { shown++; }
      });
      count.textContent = term ? shown + ' of ' + items.length + ' questions match' : '';
    });
  })();

    // v17: the tools button. One click opens the list and turns the button.
    var toolsFab = document.getElementById('toolsFab');
    var toolsMain = document.getElementById('toolsMain');
    if (toolsFab && toolsMain) {
      toolsMain.addEventListener('click', function () {
        var open = toolsFab.classList.toggle('open');
        toolsMain.setAttribute('aria-expanded', open);
      });
    }
  

  // Instagram slider: a list of posts, shown as cards that move by themselves.
  // image is empty until a real post picture is added; the card then shows a designed placeholder.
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
