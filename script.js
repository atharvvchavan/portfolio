<<<<<<< HEAD
const EMAIL = "chavanatharvv@gmail.com";

const PROJECTS = [
  {
    title: "Secure Linux Server",
    stage: "Harden",
    meta: "Linux · Bash · 2026",
    line: "Ubuntu Server with SSH key login, password login disabled, a ufw firewall, and backup, cleanup and health-check scripts run by cron.",
    url: "https://github.com/atharvvchavan/linux-server-scripts"
  },
  {
    title: "Unit Converter CI/CD",
    stage: "Automate",
    meta: "GitHub Actions · 2026",
    line: "Lint, tests on two Python versions, a Docker build with a container smoke test, and image publishing to GHCR — merged only after every check passes.",
    url: "https://github.com/atharvvchavan/unit-converter"
  },
  {
    title: "Compose Notes App",
    stage: "Compose",
    meta: "Docker Compose · 2026",
    line: "Flask and PostgreSQL started together with a healthcheck and a named volume; passwords kept in a .env file outside Git.",
    url: "https://github.com/atharvvchavan/compose-notes-app"
  },
  {
    title: "This Portfolio",
    stage: "Ship",
    meta: "Nginx · Docker · 2026",
    line: "A static site served by Nginx in a Docker container, deployed by a GitHub Actions workflow on a self-hosted runner.",
    url: "#"
  }
];

document.getElementById("flow").innerHTML = PROJECTS.map((p) => `
  <div class="node">
    <span class="node__dot" aria-hidden="true"></span>
    <div class="node__body">
      <div class="node__row">
        <h3>${p.title}</h3>
        <span class="node__meta">${p.stage} · ${p.meta}</span>
      </div>
      <p>${p.line}</p>
      ${p.url !== "#" ? `<a class="node__link" href="${p.url}" target="_blank" rel="noopener">View repo</a>` : ""}
    </div>
  </div>`).join("");

// mobile nav
const navToggle = document.getElementById("navToggle");
const mobileNav = document.getElementById("mobileNav");
navToggle.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", open);
});
mobileNav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => { mobileNav.classList.remove("is-open"); navToggle.setAttribute("aria-expanded", "false"); })
);

// contact choice toggle
let chosen = "Job opportunity";
document.getElementById("choices").addEventListener("click", (e) => {
  const b = e.target.closest(".choice");
  if (!b) return;
  chosen = b.dataset.c;
  document.querySelectorAll(".choice").forEach((x) => {
    const on = x === b;
    x.classList.toggle("is-chosen", on);
    x.setAttribute("aria-pressed", on);
  });
});

// contact form -> mailto
document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("f-name").value;
  const email = document.getElementById("f-email").value;
  const msg = document.getElementById("f-msg").value;
  const body = `${msg}\n\n${name}\n${email}`;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(chosen + " enquiry")}&body=${encodeURIComponent(body)}`;
});

document.getElementById("year").textContent = new Date().getFullYear();
=======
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
>>>>>>> 09aede9 (changes to portfolio site)
