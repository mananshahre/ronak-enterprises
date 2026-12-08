    // Enquiry form: check the details before anything is sent (Module 7: events + DOM feedback)
    var form = document.getElementById('enquiryForm');
    var formMessage = document.getElementById('formStatus');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = document.getElementById('name').value.trim();
      var phone = document.getElementById('phone').value.trim();
      var digits = phone.replace(/[^0-9]/g, '');

      if (name.length < 2) {
        formMessage.textContent = 'Please tell us your name, so we know whom to ask for.';
        formMessage.className = 'form-status error';
        return;
      }
      if (digits.length < 10) {
        formMessage.textContent = 'That phone number looks short. A 10-digit mobile number works best.';
        formMessage.className = 'form-status error';
        return;
      }
      var email = document.getElementById('email').value.trim();
      var subject = document.getElementById('subject').value.trim();
      var messageText = document.getElementById('message').value.trim();
      // a simple email check: something@something.something
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        formMessage.textContent = 'Please enter a valid email address, so we can write back.';
        formMessage.className = 'form-status error';
        return;
      }
      if (subject.length < 3) {
        formMessage.textContent = 'Please add a short subject for your enquiry.';
        formMessage.className = 'form-status error';
        return;
      }
      if (messageText.length < 3) {
        formMessage.textContent = 'Please tell us what you need.';
        formMessage.className = 'form-status error';
        return;
      }
      var sendButton = form.querySelector('button[type="submit"]');
      sendButton.disabled = true;
      formMessage.textContent = 'Sending...';
      formMessage.className = 'form-status';

      var details = new URLSearchParams();
      details.append('entry.1041538024', name);
      details.append('entry.595923879', phone);
      details.append('entry.1407724806', email);
      details.append('entry.1278050377', subject);
      details.append('entry.1096130930', document.getElementById('vehicle').value);
      details.append('entry.395228353', messageText);

      fetch('https://docs.google.com/forms/d/e/1FAIpQLSeHZNcR43DAi1JctVMX01iSzC6_GGSWMCtNEUVSGDtpOTfh9w/formResponse', {
        method: 'POST',
        mode: 'no-cors',
        body: details
      })
        .then(function () {
          formMessage.textContent = '';
          formMessage.className = 'form-status';
          form.reset();
          alert('Thank you for reaching out to Ronak Enterprises. We will get back to you as soon as possible.');
        })
        .catch(function () {
          formMessage.textContent = 'Sorry, that did not go through. Please call +91 98791 45577 and we will note your enquiry right away.';
          formMessage.className = 'form-status error';
        })
        .then(function () { sendButton.disabled = false; });
    });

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
  
