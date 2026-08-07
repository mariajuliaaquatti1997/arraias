const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const yes = document.getElementById("yes");
const no = document.getElementById("no");
const answer = document.getElementById("answer");
const celebration = document.getElementById("celebration");
const closeCelebration = document.getElementById("close-celebration");

let escapes = 0;

function moveNoButton() {
  const margin = 18;
  const maxX = Math.max(margin, window.innerWidth - no.offsetWidth - margin);
  const maxY = Math.max(margin, window.innerHeight - no.offsetHeight - margin);

  no.style.position = "fixed";
  no.style.left = `${Math.random() * maxX}px`;
  no.style.top = `${Math.random() * maxY}px`;
  no.style.zIndex = "90";
  no.style.transition = "left .35s ease, top .35s ease, transform .35s ease";
  no.style.transform = `rotate(${(Math.random() * 10 - 5).toFixed(1)}deg)`;

  escapes++;
  if (escapes === 3) {
    answer.textContent = "acho que essa arraia não quer deixar você clicar aí... 🪽";
  }
}

no.addEventListener("mouseenter", moveNoButton);
no.addEventListener("touchstart", (event) => {
  event.preventDefault();
  moveNoButton();
}, { passive: false });

no.addEventListener("click", (event) => {
  event.preventDefault();
  moveNoButton();
});

yes.addEventListener("click", () => {
  celebration.classList.add("show");
  celebration.setAttribute("aria-hidden", "false");
  answer.textContent = "♡";
  hearts();
});

closeCelebration.addEventListener("click", () => {
  celebration.classList.remove("show");
  celebration.setAttribute("aria-hidden", "true");
});

function hearts() {
  for (let i = 0; i < 45; i++) {
    const el = document.createElement("span");
    el.className = "heart";
    el.textContent = Math.random() > .45 ? "♡" : "✦";
    el.style.left = `${Math.random() * 100}vw`;
    el.style.bottom = `${-20 - Math.random() * 80}px`;
    el.style.fontSize = `${12 + Math.random() * 25}px`;
    el.style.animationDelay = `${Math.random() * .8}s`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 4500);
  }
}
