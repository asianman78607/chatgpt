const cursor = document.querySelector(".cursor");
const themeToggle = document.querySelector(".theme-toggle");
const root = document.documentElement;

const setTheme = (theme) => {
  root.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("theme", theme);
};

const storedTheme = localStorage.getItem("theme");
if (storedTheme) {
  setTheme(storedTheme);
}

document.addEventListener("mousemove", (event) => {
  if (!cursor) return;
  cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
});

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    cursor.style.opacity = "0.8";
  });
  card.addEventListener("mouseleave", () => {
    cursor.style.opacity = "0.4";
  });
});

themeToggle.addEventListener("click", () => {
  const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  setTheme(nextTheme);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".section, .hero-card").forEach((section) => {
  observer.observe(section);
});
