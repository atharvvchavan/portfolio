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