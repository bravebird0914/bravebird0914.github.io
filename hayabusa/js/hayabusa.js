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

  var textEl = document.getElementById('buzzer-text');
  var answerEl = document.getElementById('buzzer-answer');
  var lamp = document.getElementById('buzzer-lamp');
  if (!textEl || !answerEl || !lamp) return;

  var question = 'この鳥は時速300キロで急降下する、日本最速の猛禽で、その名は';
  var answer = 'ハヤブサ';
  var pressAt = 12;

  function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  async function playOnce() {
    textEl.textContent = '';
    answerEl.textContent = '';
    lamp.classList.remove('is-on');

    var limit = Math.min(pressAt, question.length);
    for (var n = 0; n < limit; n += 1) {
      textEl.textContent += question.charAt(n);
      if (!reduceMotion) await wait(85);
    }

    lamp.classList.add('is-on');
    answerEl.textContent = '押した！';
    if (!reduceMotion) await wait(260);
    answerEl.textContent = '押した！ ' + answer;
  }

  async function loop() {
    if (reduceMotion) {
      await playOnce();
      return;
    }
    while (true) {
      await playOnce();
      await wait(2400);
    }
  }

  loop();
})();

(function () {
  var video = document.getElementById('sample-video');
  var sound = document.getElementById('sample-sound');
  var picks = Array.prototype.slice.call(document.querySelectorAll('.sample-pick'));
  if (!video || !sound || !picks.length) return;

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
  var wantPlay = !reduceMotion;

  function paint() {
    picks.forEach(function (pick, i) {
      var on = i === index;
      pick.classList.toggle('is-on', on);
      pick.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    sound.setAttribute('aria-pressed', video.muted ? 'false' : 'true');
    sound.textContent = video.muted ? '音を出す' : '音を消す';
  }

  function play() {
    if (!wantPlay || document.hidden) return;
    var attempt = video.play();
    if (attempt && attempt.catch) attempt.catch(function () {});
  }

  function show(next) {
    index = (next + clips.length) % clips.length;
    video.src = clips[index];
    video.muted = sound.getAttribute('aria-pressed') !== 'true';
    paint();
    play();
  }

  video.muted = true;
  video.addEventListener('ended', function () {
    show(index + 1);
  });

  sound.addEventListener('click', function () {
    video.muted = !video.muted;
    paint();
    play();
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
