// code used on every page: music, scroll button, progress bar, reveal, tools button

var music = document.getElementById('bgMusic');
var toggle = document.getElementById('musicToggle');
music.volume = 0.45;
var started = false;
var mutedByUser = localStorage.getItem('musicOff') === '1';

function startMusic() {
  if (started || mutedByUser) {
    return;
  }
  var saved = parseFloat(localStorage.getItem('musicTime'));
  if (saved) {
    music.currentTime = saved;
  }
  var attempt = music.play();
  if (attempt && attempt.then) {
    attempt.then(function () {
      started = true;
      toggle.classList.add('playing');
    }).catch(function () {});
  }
}
startMusic();

// browsers block sound until the visitor does something, so we also try on these
var events = ['click', 'keydown', 'touchstart'];
for (var e = 0; e < events.length; e++) {
  document.addEventListener(events[e], startMusic);
}

function saveMusicTime() {
  localStorage.setItem('musicTime', music.currentTime);
}
window.addEventListener('pagehide', saveMusicTime);
music.addEventListener('timeupdate', saveMusicTime);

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

// round button at the bottom right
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

// blocks fade in when they come into view
var revealObserver = new IntersectionObserver(function (entries) {
  for (var i = 0; i < entries.length; i++) {
    if (entries[i].isIntersecting) {
      entries[i].target.classList.add('revealed');
      revealObserver.unobserve(entries[i].target);
    }
  }
}, { threshold: 0.12 });
var revealItems = document.querySelectorAll('.section .wrap, .page-hero .wrap, .drive-grid, .reviews-scroller');
for (var i = 0; i < revealItems.length; i++) {
  revealItems[i].classList.add('reveal');
  revealObserver.observe(revealItems[i]);
}

// thin bar at the top that grows as you scroll
var progress = document.getElementById('scrollProgress');
window.addEventListener('scroll', function () {
  var max = document.body.scrollHeight - window.innerHeight;
  progress.style.width = (window.scrollY / max * 100) + '%';
});

var toolsFab = document.getElementById('toolsFab');
var toolsMain = document.getElementById('toolsMain');
if (toolsFab && toolsMain) {
  toolsMain.addEventListener('click', function () {
    var open = toolsFab.classList.toggle('open');
    toolsMain.setAttribute('aria-expanded', open);
  });
}

// numbers that count up (56+, 8, 4.8 ...)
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
    if (start === null) {
      start = now;
    }
    var t = Math.min((now - start) / 1500, 1);
    var eased = 1 - Math.pow(1 - t, 3);
    showCount(el, eased);
    if (t < 1) {
      requestAnimationFrame(step);
    }
  }
  requestAnimationFrame(step);
}
if (!wantsLessMotion) {
  var countWatcher = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        runCount(entries[i].target);
        countWatcher.unobserve(entries[i].target);
      }
    }
  }, { threshold: 0.6 });
  for (var c = 0; c < scrollCounters.length; c++) {
    showCount(scrollCounters[c], 0);
    countWatcher.observe(scrollCounters[c]);
  }
}
