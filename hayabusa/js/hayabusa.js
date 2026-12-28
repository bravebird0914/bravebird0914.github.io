(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var stars = document.getElementById('sky-stars');
  var streaks = document.getElementById('sky-streaks');

  if (stars) {
    for (var i = 0; i < 56; i += 1) {
      var star = document.createElement('span');
      star.className = 'star';
      star.style.left = (Math.random() * 100) + '%';
      star.style.top = (Math.random() * 72) + '%';
      star.style.animationDelay = (Math.random() * 4) + 's';
      stars.appendChild(star);
    }
  }

  if (streaks && !reduceMotion) {
    for (var j = 0; j < 8; j += 1) {
      var streak = document.createElement('span');
      streak.className = 'streak';
      streak.style.top = (6 + Math.random() * 68) + '%';
      streak.style.animationDuration = (4.5 + Math.random() * 6) + 's';
      streak.style.animationDelay = (-Math.random() * 8) + 's';
      streaks.appendChild(streak);
    }
  }
})();

(function () {
  var video = document.getElementById('sample-video');
  var sound = document.getElementById('sample-sound');
  var toggle = document.getElementById('sample-toggle');
  var player = document.getElementById('sample-player');
  var picks = Array.prototype.slice.call(document.querySelectorAll('.sample-pick'));
  if (!video || !sound || !toggle || !player || !picks.length) return;

  var clips = [
    'sample_mov/q1.mp4',
    'sample_mov/q2.mp4',
    'sample_mov/q3.mp4',
    'sample_mov/q4.mp4',
    'sample_mov/q5.mp4',
    'sample_mov/q6.mp4'
  ];
  var index = 0;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var held = reduceMotion;
  var flashTimer = 0;
  var reduceMotionFlash = reduceMotion;

  function paint() {
    picks.forEach(function (pick, i) {
      var on = i === index;
      pick.classList.toggle('is-on', on);
      pick.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    sound.setAttribute('aria-pressed', video.muted ? 'false' : 'true');
    sound.textContent = video.muted ? '音を出す' : '音を消す';
    player.classList.toggle('is-held', held);
    toggle.setAttribute('aria-label', held ? '再生' : '一時停止');
  }

  function flash(kind) {
    if (reduceMotionFlash) return;
    player.classList.remove('is-flash', 'is-flash-pause', 'is-flash-play');
    player.classList.add('is-flash', kind === 'pause' ? 'is-flash-pause' : 'is-flash-play');
    window.clearTimeout(flashTimer);
    flashTimer = window.setTimeout(function () {
      player.classList.remove('is-flash', 'is-flash-pause', 'is-flash-play');
    }, 520);
  }

  function play() {
    if (held || document.hidden) return;
    var attempt = video.play();
    if (attempt && attempt.catch) attempt.catch(function () {});
  }

  function toggleHold() {
    held = !held;
    if (held) video.pause();
    else play();
    paint();
    flash(held ? 'pause' : 'play');
  }

  function show(next) {
    index = (next + clips.length) % clips.length;
    video.src = clips[index];
    video.muted = sound.getAttribute('aria-pressed') !== 'true';
    held = false;
    paint();
    play();
  }

  video.muted = true;
  video.addEventListener('ended', function () {
    show(index + 1);
  });

  toggle.addEventListener('click', toggleHold);

  sound.addEventListener('click', function () {
    video.muted = !video.muted;
    paint();
  });

  picks.forEach(function (pick) {
    pick.addEventListener('click', function () {
      show(Number(pick.getAttribute('data-index')));
    });
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) video.pause();
    else play();
  });

  if (reduceMotion) {
    video.removeAttribute('autoplay');
    video.pause();
  }

  paint();
  play();
})();
