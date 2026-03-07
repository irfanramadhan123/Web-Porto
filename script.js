const navWrapper = document.querySelector(".nav");
const hamburgerButton = document.querySelector(".hamburger");
const navOverlay = document.querySelector(".nav-overlay");
const navLinks = document.querySelectorAll("nav a");
const scrollProgressBar = document.querySelector(".scroll-progress");
const backToTopButton = document.querySelector(".back-to-top");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

if (navWrapper && hamburgerButton && navOverlay) {
  const closeMenu = () => {
    navWrapper.classList.remove("menu-open");
    hamburgerButton.classList.remove("active");
    hamburgerButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-lock");
  };

  const openMenu = () => {
    navWrapper.classList.add("menu-open");
    hamburgerButton.classList.add("active");
    hamburgerButton.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-lock");
  };

  hamburgerButton.addEventListener("click", () => {
    if (navWrapper.classList.contains("menu-open")) {
      closeMenu();
      return;
    }
    openMenu();
  });

  navOverlay.addEventListener("click", closeMenu);

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) {
      closeMenu();
    }
  });
}

const revealTargets = document.querySelectorAll(
  "#hero .hero-left, #hero .hero-right, #services .service, #projects .project-card, .skills-left, .skills-right, footer #contact"
);

revealTargets.forEach((element) => element.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.2 }
);

revealTargets.forEach((element) => revealObserver.observe(element));

const sectionIds = ["hero", "services", "projects", "skills", "contact"];
const sectionElements = sectionIds
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const updateActiveLink = () => {
  const currentPosition = window.scrollY + 130;
  let activeId = sectionIds[0];

  sectionElements.forEach((section) => {
    if (currentPosition >= section.offsetTop) {
      activeId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const targetId = link.getAttribute("href");
    if (!targetId || !targetId.startsWith("#")) {
      return;
    }
    link.classList.toggle("is-active", targetId === `#${activeId}`);
  });
};

window.addEventListener("scroll", updateActiveLink, { passive: true });
window.addEventListener("load", updateActiveLink);

if (filterButtons.length > 0 && projectCards.length > 0) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter || "all";

      filterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");

      projectCards.forEach((card) => {
        const category = card.dataset.category || "";
        const shouldShow = selectedFilter === "all" || category === selectedFilter;
        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });
}

const handleScrollUi = () => {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progressWidth = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

  if (scrollProgressBar) {
    scrollProgressBar.style.width = `${progressWidth}%`;
  }

  if (backToTopButton) {
    backToTopButton.classList.toggle("show", scrollTop > 280);
  }
};

if (backToTopButton) {
  backToTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

window.addEventListener("scroll", handleScrollUi, { passive: true });
window.addEventListener("load", handleScrollUi);
