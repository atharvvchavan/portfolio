(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var stages = [
    ['Lint', '0:08'], ['Tests, Python 3.11 and 3.12', '0:41'], ['Security scans', '0:27'],
    ['Docker build and smoke test', '1:12'], ['Deploy to staging, health gate', '0:19'],
    ['Manual approval', '0:04'], ['Deploy to production', '0:15']
  ];
  var log = document.getElementById('log'), state = document.getElementById('state');
  var rows = stages.map(function (s) {
    var r = document.createElement('div'); r.className = 'row';
    r.innerHTML = '<i>·</i><span>' + s[0] + '</span><em></em>';
    log.appendChild(r); return r;
  });
  function mark(i) { rows[i].classList.add('done'); rows[i].querySelector('i').textContent = '✓'; rows[i].querySelector('em').textContent = stages[i][1]; }
  function runPipeline() {
    state.textContent = 'running';
    if (reduce) { rows.forEach(function (_, i) { mark(i) }); state.textContent = 'passed'; state.className = 'pass'; return; }
    var i = 0;
    (function step() {
      if (i === rows.length) { state.textContent = 'passed'; state.className = 'pass'; return; }
      mark(i); i++; setTimeout(step, 600);
    })();
  }
  function typeLines(el) {
    var lines = [].slice.call(el.querySelectorAll('.l'));
    if (reduce) return;
    lines.forEach(function (l) { l.style.visibility = 'hidden'; });
    var i = 0;
    (function next() { if (i < lines.length) { lines[i].style.visibility = 'visible'; i++; setTimeout(next, 700); } })();
  }
  var once = function (el, fn) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { io.disconnect(); fn(); }
    }, { threshold: .4 });
    io.observe(el);
  };
  once(document.getElementById('win'), runPipeline);
  once(document.getElementById('miss'), function () { typeLines(document.getElementById('miss')); });
  var cp = document.getElementById('copy'), msg = document.getElementById('copied');
  if (cp) {
    cp.addEventListener('click', function () {
      var t = cp.getAttribute('data-email');
      function ok() { msg.textContent = 'Copied ' + t; setTimeout(function () { msg.textContent = '' }, 2500) }
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(ok, function () { msg.textContent = t }) }
      else { msg.textContent = t }
    })
  }
})();