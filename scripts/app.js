import { profile } from "./content.js";
import { initContact } from "./contact.js";
import { initGalleries } from "./gallery.js";
import { createLocaleController, translate } from "./i18n.js";
import { initLightbox } from "./lightbox.js";
import { initNavigation } from "./navigation.js";
import { createPixelTransition } from "./pixel-transition.js";

document.documentElement.classList.add("js");

function localized(value, locale) {
  return value?.[locale] ?? value?.en ?? "";
}

function renderProfile(locale) {
  document.querySelectorAll("[data-profile-name]").forEach((element) => {
    element.textContent = localized(profile.name, locale);
  });
  document.querySelectorAll("[data-profile-role]").forEach((element) => {
    element.textContent = localized(profile.role, locale);
  });
  document.querySelectorAll("[data-profile-bio]").forEach((element) => {
    element.textContent = localized(profile.bio, locale);
  });
}

function initReveal() {
  const elements = document.querySelectorAll("[data-reveal]");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach((element) => element.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8%" },
  );
  elements.forEach((element) => observer.observe(element));
}

function initImageFallbacks(getLocale) {
  document.addEventListener(
    "error",
    (event) => {
      const image = event.target;
      if (!(image instanceof HTMLImageElement) || image.dataset.errorHandled) {
        return;
      }

      image.dataset.errorHandled = "true";
      const fallback = document.createElement("span");
      fallback.className = "image-error";
      fallback.textContent = translate("misc.imageError", getLocale());
      image.replaceWith(fallback);
    },
    true,
  );
}

function start() {
  let localeController;
  localeController = createLocaleController({
    onChange: (locale) => renderProfile(locale),
  });

  const getLocale = () => localeController.getLocale();
  const transition = createPixelTransition();

  renderProfile(getLocale());
  initGalleries({ getLocale });
  initLightbox({ getLocale, transition });
  initNavigation();
  initContact({ getLocale });
  initReveal();
  initImageFallbacks(getLocale);

  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start, { once: true });
} else {
  start();
}
