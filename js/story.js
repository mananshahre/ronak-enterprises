    
    // Music is ON by default. Browsers refuse sound until the visitor interacts,
    // so we try straight away, and if blocked we start on the first click, key press or touch.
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

    var toolsFab = document.getElementById('toolsFab');
    var toolsMain = document.getElementById('toolsMain');
    if (toolsFab && toolsMain) {
      toolsMain.addEventListener('click', function () {
        var open = toolsFab.classList.toggle('open');
        toolsMain.setAttribute('aria-expanded', open);
      });
    }
  
    var scrollCounters = document.querySelectorAll('.scroll-count');
    var wantsLessMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function showCount(el, progress) {
      var target = parseFloat(el.getAttribute('data-count'));
      var decimals = parseInt(el.getAttribute('data-decimals'), 10) || 0;
      var suffix = el.getAttribute('data-suffix') || '';
      el.textContent = (target * progress).toFixed(decimals) + suffix;
    }
    function runCount(el) {
      var start = null;
      function step(now) {
        if (start === null) { start = now; }
        var t = Math.min((now - start) / 1500, 1);
        var eased = 1 - Math.pow(1 - t, 3);
        showCount(el, eased);
        if (t < 1) { requestAnimationFrame(step); }
      }
      requestAnimationFrame(step);
    }
    if (!wantsLessMotion) {
      var countWatcher = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { runCount(entry.target); countWatcher.unobserve(entry.target); }
        });
      }, { threshold: 0.6 });
      scrollCounters.forEach(function (el) { showCount(el, 0); countWatcher.observe(el); });
    }
  
