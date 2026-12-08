    // The reviews as data: an array of objects. The cards you see on the page
    // are built by the loop further down (Module 6: arrays, objects, loops).
    var reviews = [
      { quote: 'Excellent service and professional work. I got my car tyres replaced, along with wheel balancing and wheel alignment. The entire process was smooth and quick. The owner is also very kind, supportive, and cooperative. Highly recommended!', name: 'Dr Shaktisinh Chavda', avatar: 'images/avatar-shaktisinh.jpg', source: 'Google review' },
      { quote: 'Very good service by Ronak Enterprise. Very fast service provided to me.', name: 'Deepak Prajapati', avatar: 'images/avatar-deepak.jpg', source: 'Google review' },
      { quote: 'Service was excellent and it was a nice experience.', name: 'Rashmin Prajapati', avatar: 'images/avatar-rashmin.jpg', source: 'Google review' },
      { quote: 'Service was excellent.', name: 'Bhavya Prajapati', source: 'Bridgestone Select listing' },
      { quote: 'Very good service.', name: 'Nitin Chauhan', avatar: 'images/avatar-nitin.jpg', source: 'Google review' },
      { quote: 'Bridgestone - very good service.', name: 'Harshad Thakor', source: 'Bridgestone Select listing' },
      { rating: '4.8', text: 'from 335 Google reviews', source: 'Google Business listing, Ronak Enterprises' }
    ];

    // Build one card per review and add it to the page (Module 7: creating and modifying elements)
    var scroller = document.getElementById('reviewsScroller');
    for (var i = 0; i < reviews.length; i++) {
      var r = reviews[i];
      var card = document.createElement('div');
      if (r.rating) {
        card.className = 'review-card rating-card';
        card.innerHTML = '<p class="big-score">' + r.rating + '<span>/5</span></p>' +
          '<p class="quote">' + r.text + '</p>' +
          '<p class="source">' + r.source + '</p>';
      } else {
        card.className = 'review-card';
        var initials = r.name.replace(/^Dr /, '').split(' ').map(function (w) { return w.charAt(0); }).join('').slice(0, 2);
        var face = r.avatar ? '<img class="avatar" src="' + r.avatar + '" alt="" width="52" height="52">' : '<div class="avatar" aria-hidden="true">' + initials + '</div>';
        card.innerHTML = face + '<div class="stars">★★★★★</div>' +
          '<p class="quote">' + r.quote + '</p>' +
          '<p class="reviewer">' + r.name + '</p>' +
          '<p class="source">' + r.source + '</p>';
      }
      scroller.appendChild(card);
    }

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
    });

    function runCountUp(el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var decimals = parseInt(el.getAttribute('data-decimals'), 10);
      var steps = 60;
      var current = 0;
      var timer = setInterval(function () {
        current++;
        el.textContent = (target * current / steps).toFixed(decimals);
        if (current >= steps) { clearInterval(timer); el.textContent = target.toFixed(decimals); }
      }, 20);
    }
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { runCountUp(entry.target); countObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    document.querySelectorAll('.count-up').forEach(function (el) { countObserver.observe(el); });

    var manifesto = document.getElementById('manifesto');
    var beats = document.querySelectorAll('.sp-beat');
    var spDots = document.querySelectorAll('#spDots span');
    var spBg = document.getElementById('spBg');
    var spRing = document.getElementById('spRing');
    function updateManifesto() {
      if (!manifesto) { return; }
      var rect = manifesto.getBoundingClientRect();
      var total = manifesto.offsetHeight - window.innerHeight;
      var progress = Math.min(Math.max(-rect.top / total, 0), 1);
      var index = Math.min(beats.length - 1, Math.floor(progress * beats.length));
      beats.forEach(function (beat, i) { beat.classList.toggle('active', i === index); });
      spDots.forEach(function (dot, i) { dot.classList.toggle('on', i <= index); });
      spBg.style.transform = 'scale(' + (1.04 + progress * 0.1).toFixed(3) + ')';
      spRing.style.transform = 'translateY(-50%) rotate(' + (progress * 100).toFixed(1) + 'deg)';
    }
    updateManifesto();

    var standTyre = document.getElementById('standTyre');
    var tiltX = 0, tiltY = 0;
    function updateTyre() {
      if (!standTyre) { return; }
      var spin = window.scrollY * 0.15;
      standTyre.style.transform = 'rotate(' + spin + 'deg) perspective(700px) rotateX(' + tiltY + 'deg) rotateY(' + tiltX + 'deg)';
    }
    document.addEventListener('mousemove', function (event) {
      tiltX = (event.clientX / window.innerWidth - 0.5) * 10;
      tiltY = (0.5 - event.clientY / window.innerHeight) * 10;
      updateTyre();
    });

    var raRows = document.querySelectorAll('.ra-row');
    raRows.forEach(function (row) {
      var link = row.querySelector('.ra-wa');
      link.href = 'https://wa.me/919879145577?text=' + encodeURIComponent('Namaste Ronak Enterprises! ' + link.getAttribute('data-msg'));
      row.querySelector('.ra-head').addEventListener('click', function () {
        var wasOpen = row.classList.contains('open');
        raRows.forEach(function (r) {
          r.classList.remove('open');
          r.querySelector('.ra-head').setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          row.classList.add('open');
          row.querySelector('.ra-head').setAttribute('aria-expanded', 'true');
        }
      });
    });

    var svcItems = document.querySelectorAll('#svcList li');
    svcItems.forEach(function (item) {
      item.addEventListener('click', function () {
        svcItems.forEach(function (li) { li.classList.remove('active'); });
        item.classList.add('active');
      });
    });

    window.addEventListener('scroll', function () {
      updateManifesto();
      updateTyre();
    });

    document.getElementById('revPrev').addEventListener('click', function () {
      scroller.scrollBy({ left: -360, behavior: 'smooth' });
    });
    document.getElementById('revNext').addEventListener('click', function () {
      scroller.scrollBy({ left: 360, behavior: 'smooth' });
    });

    document.querySelectorAll('.flip').forEach(function (card) {
      card.addEventListener('pointerenter', function (event) { if (event.pointerType === 'mouse') { card.classList.add('flipped'); } });
      card.addEventListener('pointerleave', function (event) { if (event.pointerType === 'mouse') { card.classList.remove('flipped'); } });
      card.addEventListener('click', function (event) { if (event.pointerType !== 'mouse') { card.classList.toggle('flipped'); } });
    });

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
  
