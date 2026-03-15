// ─── SIDEBAR ACTIVE STATE ───────────────────────────────
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-module");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id,
          );
        });
      }
    });
  },
  { rootMargin: "-20% 0px -70% 0px" },
);

sections.forEach((s) => observer.observe(s));

// ─── HAMBURGER ──────────────────────────────────────────
function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
  document.getElementById("overlay").classList.toggle("active");
}

// ─── COPY BUTTON ────────────────────────────────────────
function copyCode(btn) {
  const code = btn.closest(".code-block").querySelector("pre").innerText;
  navigator.clipboard.writeText(code).then(() => {
    btn.textContent = "✓ copié";
    btn.classList.add("copied");
    setTimeout(() => {
      btn.textContent = "copier";
      btn.classList.remove("copied");
    }, 2000);
  });
}
