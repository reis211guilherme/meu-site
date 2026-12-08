const root = document.documentElement;
const header = document.querySelector(".header");
const navbar = document.querySelector(".navbar");
const menuToggle = document.querySelector(".menu-toggle");
const themeToggle = document.querySelector(".theme-toggle");
const navLinks = [...navbar.querySelectorAll("a")];

/* Mobile menu */
function setMenu(open) {
    navbar.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    menuToggle.querySelector("i").className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
}

menuToggle.addEventListener("click", () => setMenu(!navbar.classList.contains("open")));
navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

/* Header background on scroll */
const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 16);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

/* Theme (key kept from the previous version so saved preferences survive) */
function setTheme(dark) {
    root.dataset.theme = dark ? "dark" : "light";
    themeToggle.setAttribute("aria-pressed", String(dark));
}

setTheme(root.dataset.theme !== "light");

themeToggle.addEventListener("click", () => {
    const dark = root.dataset.theme === "light";
    setTheme(dark);
    try { localStorage.setItem("darkMode", String(dark)); } catch (e) { /* storage blocked: theme just won't persist */ }
});

/* Reveal on scroll + active nav link. Without IntersectionObserver content stays visible. */
if ("IntersectionObserver" in window) {
    root.classList.add("js");

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
            });
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));
}

document.getElementById("year").textContent = new Date().getFullYear();