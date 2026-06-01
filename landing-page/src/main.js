import "./assets/css/main.css";
import "./style.css";

console.log("MolaMola Industries - landing page loaded");

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  
  window.addEventListener("load", () => {
    setTimeout(() => {
      body.classList.remove("is-preload");
    }, 100);
  });

  const header = document.querySelector("#header");
  const nav = document.querySelector("#nav");
  const main = document.querySelector("#main");

  if (nav && main) {
    if (header) {
      const headerObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            nav.classList.add("alt");
          } else {
            nav.classList.remove("alt");
          }
        },
        { threshold: 0 }
      );
      headerObserver.observe(header);
    }
  }

  const navLinks = document.querySelectorAll("#nav a");

  const navToggle = document.querySelector("#nav-toggle");
  if (navToggle) {
    navToggle.addEventListener("click", () => {
      nav.classList.toggle("open");
      navToggle.classList.toggle("active");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        navToggle.classList.remove("active");
      });
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  const sections = document.querySelectorAll("section[id]");
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${id}`) {
              link.classList.add("active");
            }
          });
        }
      });
    },
    { threshold: 0.5 }
  );
  sections.forEach((section) => sectionObserver.observe(section));
});
