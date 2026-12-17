const progressBar = document.querySelector("[data-scroll-progress]");
const scrollTopLink = document.querySelector(".scroll-top");
const navLinks = [...document.querySelectorAll('.navbar .nav-link[href^="#"]')];
let scrollUpdateScheduled = false;

function updateScrollUI() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

  progressBar.style.transform = `scaleX(${progress})`;
  scrollTopLink.classList.toggle("is-visible", window.scrollY > 420);
  scrollUpdateScheduled = false;
}

window.addEventListener("scroll", () => {
  if (!scrollUpdateScheduled) {
    window.requestAnimationFrame(updateScrollUI);
    scrollUpdateScheduled = true;
  }
}, { passive: true });
window.addEventListener("resize", updateScrollUI);
updateScrollUI();

if ("IntersectionObserver" in window) {
  const revealElements = document.querySelectorAll(
    ".section-heading, .skill-card, .case-card, .work-report-card, .contact-panel"
  );
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          const isCurrent = link.hash === `#${entry.target.id}`;
          link.classList.toggle("active", isCurrent);
          if (isCurrent) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      }
    });
  }, { rootMargin: "-25% 0px -65% 0px" });

  navLinks.forEach((link) => {
    const section = document.querySelector(link.hash);
    if (section) navObserver.observe(section);
  });
}
