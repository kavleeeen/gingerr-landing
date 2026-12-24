// Hero demo: plays the example voice note as a transcript, then shows what
// Ginger understood. With no JavaScript, or with reduced motion, the finished
// state in the HTML is simply shown as it is.
(function () {
  var note = document.getElementById('note');
  var mic = document.getElementById('mic');
  var hint = document.getElementById('hint');
  var transcript = document.getElementById('transcript');
  var chips = Array.prototype.slice.call(document.querySelectorAll('#chips li'));
  var bill = document.getElementById('bill');
  if (!note || !mic || !transcript) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timers = [];

  // Wrap each word so it can light up as it is "said".
  var words = transcript.textContent.trim().split(/\s+/);
  transcript.textContent = '';
  var spans = words.map(function (word) {
    var span = document.createElement('span');
    span.className = 'w said';
    span.textContent = word + ' ';
    transcript.appendChild(span);
    return span;
  });

  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }

  function finish() {
    note.classList.remove('is-playing');
    mic.setAttribute('aria-label', 'Play the example voice note again');
    hint.textContent = 'That took about 20 seconds to say.';
  }

  function play() {
    timers.forEach(clearTimeout);
    timers = [];

    if (reduced) { finish(); return; }

    note.classList.add('is-playing');
    hint.textContent = 'Listening…';
    spans.forEach(function (s) { s.classList.remove('said'); });
    chips.forEach(function (c) { c.classList.add('wait'); });
    bill.classList.add('wait');

    var step = 95;
    spans.forEach(function (s, i) {
      later(function () { s.classList.add('said'); }, i * step);
    });

    var afterSpeech = spans.length * step + 350;
    chips.forEach(function (c, i) {
      later(function () { c.classList.remove('wait'); }, afterSpeech + i * 110);
    });
    later(function () {
      bill.classList.remove('wait');
      finish();
    }, afterSpeech + chips.length * 110 + 300);
  }

  mic.addEventListener('click', play);
})();
