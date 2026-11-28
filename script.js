document.getElementById("year").textContent = new Date().getFullYear();

const sections = Array.from(document.querySelectorAll("main > section"));
const sectionIds = new Set(sections.map(section => section.id));
const navigationLinks = document.querySelectorAll('nav a[href^="#"]');

function showSection(id) {
  const activeId = sectionIds.has(id) ? id : (sections[0]?.id || "home");

  sections.forEach(section => {
    section.hidden = section.id !== activeId;
    section.classList.toggle("active-section", section.id === activeId && activeId !== "home");
  });

  navigationLinks.forEach(link => {
    if (link.hash === `#${activeId}`) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const activeSection = sections.find(section => section.id === activeId);
  if (activeId === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const navbarHeight = document.querySelector(".navbar")?.offsetHeight || 0;
  window.scrollTo({ top: Math.max(0, (activeSection?.offsetTop || 0) - navbarHeight), behavior: "smooth" });
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const id = link.hash.slice(1);
    if (!sectionIds.has(id)) return;

    event.preventDefault();
    if (window.location.hash !== `#${id}`) {
      window.history.pushState(null, "", `#${id}`);
    }
    showSection(id);
  });
});

window.addEventListener("popstate", () => {
  showSection(window.location.hash.slice(1));
});
window.addEventListener("hashchange", () => {
  showSection(window.location.hash.slice(1));
});
showSection(window.location.hash.slice(1));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
