const menu = document.getElementById("menuToggle"),
  nav = document.getElementById("nav");
menu.addEventListener("click", () => {
  let open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.textContent = "☰";
    menu.setAttribute("aria-expanded", "false");
  }),
);
// Four Colour Theme Selector
const themeToggle = document.getElementById("themeToggle");

const themes = ["cyan", "emerald", "purple", "light"];
let currentTheme = 0;
themeToggle.addEventListener("click", () => {
    currentTheme = (currentTheme + 1) % themes.length;

    const selectedTheme = themes[currentTheme];

    document.body.dataset.theme = selectedTheme;

    document.body.classList.toggle(
        "light",
        selectedTheme === "light"
    );
});
document.getElementById("year").textContent = new Date().getFullYear();
const links = [...document.querySelectorAll(".nav a")];
const obs = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting)
        links.forEach((a) =>
          a.classList.toggle("active", a.hash === "#" + e.target.id),
        );
    }),
  { rootMargin: "-35% 0px -55% 0px" },
);
document.querySelectorAll("main section[id]").forEach((s) => obs.observe(s));
const reveal = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        reveal.unobserve(e.target);
      }
    }),
  { threshold: 0.08 },
);
document
  .querySelectorAll(
    ".heading,.card,.edu,.project,.training,.interest-grid article,.activity,.cert,.inspire,.contact form",
  )
  .forEach((x) => {
    x.classList.add("reveal");
    reveal.observe(x);
  });
// Replace these sample URLs with your real public profile links before publishing.
const SOCIAL_URLS = {
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/",
  instagram: "https://www.instagram.com/",
};
document
  .querySelectorAll(".socials .three-grid a")
  .forEach((a, i) => (a.href = Object.values(SOCIAL_URLS)[i]));
const atlasInstagramUrl = "https://www.instagram.com/";
document.querySelector(".green-btn").href = atlasInstagramUrl;
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.currentTarget;
  if (!f.reportValidity()) return;
  const d = new FormData(f),
    subject = encodeURIComponent("[Portfolio] " + d.get("subject")),
    body = encodeURIComponent(
      `Name: ${d.get("name")}\nEmail: ${d.get("email")}\n\n${d.get("message")}`,
    );
  document.getElementById("formStatus").textContent =
    "Opening your email app. Review the message and press Send to deliver it.";
  location.href = `mailto:sohan.career2001@gmail.com?subject=${subject}&body=${body}`;
});
