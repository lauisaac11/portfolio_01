export function initNavigation() {
  const header = document.querySelector("[data-site-header]");
  const navigation = document.querySelector("[data-navigation]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const links = [...document.querySelectorAll("[data-nav-link]")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function setScrolled() {
    header?.classList.toggle("is-scrolled", globalThis.scrollY > 16);
  }

  function menuLabel(open) {
    const isChinese = document.documentElement.lang === "zh-TW";
    if (open) {
      return isChinese ? "關閉選單" : "Close menu";
    }
    return isChinese ? "選單" : "Menu";
  }

  function closeMenu() {
    navigation?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", menuLabel(false));
    document.body.classList.remove("menu-open");
  }

  menuToggle?.addEventListener("click", () => {
    const willOpen = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(willOpen));
    menuToggle.setAttribute("aria-label", menuLabel(willOpen));
    navigation?.classList.toggle("is-open", willOpen);
    document.body.classList.toggle("menu-open", willOpen);
  });

  links.forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
  document.addEventListener("portfolio:localechange", () => {
    const isOpen = menuToggle?.getAttribute("aria-expanded") === "true";
    menuToggle?.setAttribute("aria-label", menuLabel(isOpen));
  });

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) {
        return;
      }

      links.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${visible.target.id}`;
        link.classList.toggle("is-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    },
    { rootMargin: "-35% 0px -55%", threshold: [0, 0.2, 0.6] },
  );

  sections.forEach((section) => observer.observe(section));
  globalThis.addEventListener("scroll", setScrolled, { passive: true });
  setScrolled();
}
