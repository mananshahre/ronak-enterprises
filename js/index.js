// Home page code

// reviews are kept in an array of objects
var reviews = [
  { quote: 'Excellent service and professional work. I got my car tyres replaced, along with wheel balancing and wheel alignment. The entire process was smooth and quick. The owner is also very kind, supportive, and cooperative. Highly recommended!', name: 'Dr Shaktisinh Chavda', avatar: 'images/avatar-shaktisinh.jpg', source: 'Google review' },
  { quote: 'Very good service by Ronak Enterprise. Very fast service provided to me.', name: 'Deepak Prajapati', avatar: 'images/avatar-deepak.jpg', source: 'Google review' },
  { quote: 'Service was excellent and it was a nice experience.', name: 'Rashmin Prajapati', avatar: 'images/avatar-rashmin.jpg', source: 'Google review' },
  { quote: 'Service was excellent.', name: 'Bhavya Prajapati', source: 'Bridgestone Select listing' },
  { quote: 'Very good service.', name: 'Nitin Chauhan', avatar: 'images/avatar-nitin.jpg', source: 'Google review' },
  { quote: 'Bridgestone - very good service.', name: 'Harshad Thakor', source: 'Bridgestone Select listing' },
  { rating: '4.8', text: 'from 335 Google reviews', source: 'Google Business listing, Ronak Enterprises' }
    ];

// make one card for each review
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

document.getElementById('revPrev').addEventListener('click', function () {
  scroller.scrollBy({ left: -360, behavior: 'smooth' });
});
document.getElementById('revNext').addEventListener('click', function () {
  scroller.scrollBy({ left: 360, behavior: 'smooth' });
});

// the numbers in the stats band
function runCountUp(el) {
  var target = parseFloat(el.getAttribute('data-count'));
  var decimals = parseInt(el.getAttribute('data-decimals'), 10);
  var steps = 60;
  var current = 0;
  var timer = setInterval(function () {
    current++;
    el.textContent = (target * current / steps).toFixed(decimals);
    if (current >= steps) {
      clearInterval(timer);
      el.textContent = target.toFixed(decimals);
    }
  }, 20);
}
var countObserver = new IntersectionObserver(function (entries) {
  for (var i = 0; i < entries.length; i++) {
    if (entries[i].isIntersecting) {
      runCountUp(entries[i].target);
      countObserver.unobserve(entries[i].target);
    }
  }
}, { threshold: 0.6 });
var countUps = document.querySelectorAll('.count-up');
for (var i = 0; i < countUps.length; i++) {
  countObserver.observe(countUps[i]);
}

// story section: lines change while you scroll
var manifesto = document.getElementById('manifesto');
var beats = document.querySelectorAll('.sp-beat');
var spDots = document.querySelectorAll('#spDots span');
var spBg = document.getElementById('spBg');
var spRing = document.getElementById('spRing');
function updateManifesto() {
  if (!manifesto) {
    return;
  }
  var rect = manifesto.getBoundingClientRect();
  var total = manifesto.offsetHeight - window.innerHeight;
  var progress = Math.min(Math.max(-rect.top / total, 0), 1);
  var index = Math.min(beats.length - 1, Math.floor(progress * beats.length));
  for (var i = 0; i < beats.length; i++) {
    beats[i].classList.toggle('active', i === index);
  }
  for (var j = 0; j < spDots.length; j++) {
    spDots[j].classList.toggle('on', j <= index);
  }
  spBg.style.transform = 'scale(' + (1.04 + progress * 0.1).toFixed(3) + ')';
  spRing.style.transform = 'translateY(-50%) rotate(' + (progress * 100).toFixed(1) + 'deg)';
}
updateManifesto();

// the tyre turns with scroll and tilts with the mouse
var standTyre = document.getElementById('standTyre');
var tiltX = 0;
var tiltY = 0;
function updateTyre() {
  if (!standTyre) {
    return;
  }
  var spin = window.scrollY * 0.15;
  standTyre.style.transform = 'rotate(' + spin + 'deg) perspective(700px) rotateX(' + tiltY + 'deg) rotateY(' + tiltX + 'deg)';
}
document.addEventListener('mousemove', function (event) {
  tiltX = (event.clientX / window.innerWidth - 0.5) * 10;
  tiltY = (0.5 - event.clientY / window.innerHeight) * 10;
  updateTyre();
});
window.addEventListener('scroll', function () {
  updateManifesto();
  updateTyre();
});

// Talk to Ronak rows: one open at a time, each has a WhatsApp link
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

// services list: click to highlight one
var svcItems = document.querySelectorAll('#svcList li');
svcItems.forEach(function (item) {
  item.addEventListener('click', function () {
    svcItems.forEach(function (li) {
      li.classList.remove('active');
    });
    item.classList.add('active');
  });
});

// cards that flip
document.querySelectorAll('.flip').forEach(function (card) {
  card.addEventListener('pointerenter', function (event) {
    if (event.pointerType === 'mouse') {
      card.classList.add('flipped');
    }
  });
  card.addEventListener('pointerleave', function (event) {
    if (event.pointerType === 'mouse') {
      card.classList.remove('flipped');
    }
  });
  card.addEventListener('click', function (event) {
    if (event.pointerType !== 'mouse') {
      card.classList.toggle('flipped');
    }
  });
});
