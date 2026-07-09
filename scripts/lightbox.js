import { allPortfolioItems } from "./content.js";
import { translate } from "./i18n.js";
import { getNextIndex } from "./lightbox-state.js";
import { getLightboxPhotoTransition } from "./lightbox-transition-state.js";

const PHOTO_TRANSITION_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

function localized(value, locale) {
  return value?.[locale] ?? value?.en ?? "";
}

export function initLightbox({ getLocale, transition }) {
  const dialog = document.querySelector("#portfolio-lightbox");
  const image = dialog?.querySelector("[data-lightbox-image]");
  const incomingImage = dialog?.querySelector("[data-lightbox-incoming]");
  const title = dialog?.querySelector("[data-lightbox-title]");
  const counter = dialog?.querySelector("[data-lightbox-counter]");
  const closeButton = dialog?.querySelector("[data-lightbox-close]");
  const previousButton = dialog?.querySelector("[data-lightbox-previous]");
  const nextButton = dialog?.querySelector("[data-lightbox-next]");

  if (!dialog || !image || !incomingImage || !title || !counter) {
    return;
  }

  const reducedMotion =
    globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  let activeIndex = 0;
  let requestedIndex = 0;
  let incomingIndex = null;
  let returnFocus = null;
  let touchStartX = 0;
  let transitionSequence = 0;
  let runningAnimations = [];

  function getItem(index) {
    return allPortfolioItems[index];
  }

  function renderImage(element, index) {
    const locale = getLocale();
    const item = getItem(index);
    if (!item) {
      return;
    }

    element.src = item.image;
    element.alt = localized(item.alt, locale);
  }

  function renderCaption(index) {
    const locale = getLocale();
    const item = getItem(index);
    if (!item) {
      return;
    }

    title.textContent = localized(item.title, locale);
    counter.textContent = translate("lightbox.counter", locale)
      .replace("{current}", String(index + 1))
      .replace("{total}", String(allPortfolioItems.length));
  }

  function clearIncomingImage() {
    incomingImage.removeAttribute("src");
    incomingImage.alt = "";
    incomingImage.setAttribute("aria-hidden", "true");
    incomingIndex = null;
  }

  function cancelPhotoTransition() {
    transitionSequence += 1;
    runningAnimations.forEach((animation) => animation.cancel());
    runningAnimations = [];
    clearIncomingImage();
    renderCaption(activeIndex);
  }

  function renderInitial(index) {
    cancelPhotoTransition();
    activeIndex = index;
    requestedIndex = index;
    renderImage(image, index);
    renderCaption(index);
  }

  function preloadImage(source) {
    return new Promise((resolve, reject) => {
      const loader = new Image();

      loader.addEventListener(
        "load",
        async () => {
          try {
            await loader.decode?.();
          } catch {
            // A completed load is sufficient when decode is unavailable.
          }
          resolve();
        },
        { once: true },
      );
      loader.addEventListener("error", reject, { once: true });
      loader.decoding = "async";
      loader.src = source;
    });
  }

  async function transitionTo(index, direction) {
    const item = getItem(index);
    if (!item) {
      return;
    }

    cancelPhotoTransition();
    const sequence = transitionSequence;

    try {
      await preloadImage(item.image);
    } catch {
      if (sequence === transitionSequence) {
        requestedIndex = activeIndex;
      }
      return;
    }

    if (sequence !== transitionSequence || !dialog.open) {
      return;
    }

    incomingIndex = index;
    renderImage(incomingImage, index);
    incomingImage.setAttribute("aria-hidden", "false");
    renderCaption(index);

    const photoTransition = getLightboxPhotoTransition({
      direction,
      reducedMotion,
    });
    const options = {
      duration: photoTransition.duration,
      easing: PHOTO_TRANSITION_EASING,
      fill: "both",
    };
    const outgoingAnimation = image.animate(photoTransition.outgoing, options);
    const incomingAnimation = incomingImage.animate(
      photoTransition.incoming,
      options,
    );
    runningAnimations = [outgoingAnimation, incomingAnimation];

    await Promise.allSettled(
      runningAnimations.map((animation) => animation.finished),
    );

    if (sequence !== transitionSequence) {
      return;
    }

    renderImage(image, index);
    runningAnimations.forEach((animation) => animation.cancel());
    activeIndex = index;
    requestedIndex = index;
    runningAnimations = [];
    clearIncomingImage();
  }

  function showItem(itemId, trigger, event) {
    const nextIndex = allPortfolioItems.findIndex((item) => item.id === itemId);
    if (nextIndex < 0) {
      return;
    }

    returnFocus = trigger;

    renderInitial(nextIndex);
    if (!dialog.open) {
      dialog.showModal();
      document.body.classList.add("lightbox-open");
    }

    requestAnimationFrame(() => {
      transition.run({
        x: event?.clientX,
        y: event?.clientY,
      });
    });
  }

  function move(direction) {
    requestedIndex = getNextIndex(
      requestedIndex,
      direction,
      allPortfolioItems.length,
    );
    void transitionTo(requestedIndex, direction);
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-item]");
    if (!trigger) {
      return;
    }

    showItem(trigger.dataset.openItem, trigger, event);
  });

  closeButton?.addEventListener("click", () => dialog.close());
  previousButton?.addEventListener("click", () => move(-1));
  nextButton?.addEventListener("click", () => move(1));

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
  });

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    dialog.close();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener(
    "touchstart",
    (event) => {
      touchStartX = event.changedTouches[0]?.clientX ?? 0;
    },
    { passive: true },
  );
  dialog.addEventListener(
    "touchend",
    (event) => {
      const delta = (event.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
      if (Math.abs(delta) > 55) {
        move(delta < 0 ? 1 : -1);
      }
    },
    { passive: true },
  );

  dialog.addEventListener("close", () => {
    cancelPhotoTransition();
    document.body.classList.remove("lightbox-open");
    image.removeAttribute("src");
    returnFocus?.focus();
  });

  document.addEventListener("portfolio:localechange", () => {
    if (dialog.open) {
      renderImage(image, activeIndex);
      if (incomingIndex !== null) {
        renderImage(incomingImage, incomingIndex);
      }
      renderCaption(incomingIndex ?? activeIndex);
    }
  });
}
