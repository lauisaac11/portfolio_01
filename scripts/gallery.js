import { portfolioSections } from "./content.js";
import {
  getDragScrollLeft,
  getGalleryControls,
  getShiftWheelDelta,
  hasDragStarted,
} from "./gallery-state.js";
import { translate } from "./i18n.js";

function localized(value, locale) {
  return value?.[locale] ?? value?.en ?? "";
}

function createHeading(section, locale) {
  const heading = document.querySelector(`[data-section-heading="${section.id}"]`);
  if (!heading) {
    return;
  }

  heading.innerHTML = `
    <span class="section-number">${section.number}</span>
    <h2 id="${section.id}-title">${localized(section.title, locale)}</h2>
    <div class="portfolio-section__meta">
      <p>${localized(section.description, locale)}</p>
      ${section.duties ? `<p class="portfolio-section__duties">${localized(section.duties, locale)}</p>` : ""}
    </div>
  `;
}

function createCard(item, locale) {
  const button = document.createElement("button");
  button.className = "work-card pixel-action";
  button.type = "button";
  button.dataset.category = item.category;
  button.dataset.openItem = item.id;
  button.setAttribute(
    "aria-label",
    `${translate("work.open", locale)}：${localized(item.title, locale)}`,
  );
  button.innerHTML = `
    <span class="work-card__media">
      <img
        src="${item.image}"
        alt="${localized(item.alt, locale)}"
        loading="lazy"
        decoding="async"
        draggable="false"
      >
    </span>
    <span class="work-card__footer">
      <strong>${localized(item.title, locale)}</strong>
      <span aria-hidden="true">↗</span>
    </span>
  `;
  return button;
}

function updateControls(viewport, previous, next) {
  const { canPrevious, canNext } = getGalleryControls(viewport);
  previous.disabled = !canPrevious;
  next.disabled = !canNext;
}

function renderGallery(section, locale) {
  const root = document.querySelector(`[data-gallery="${section.id}"]`);
  if (!root) {
    return;
  }

  root.innerHTML = "";
  const viewport = document.createElement("div");
  viewport.className = "gallery__viewport";
  viewport.tabIndex = 0;
  viewport.setAttribute("aria-label", localized(section.title, locale));

  section.items.forEach((item) => viewport.append(createCard(item, locale)));

  const toolbar = document.createElement("div");
  toolbar.className = "gallery__toolbar";
  toolbar.innerHTML = `
    <span class="gallery__controls">
      <button class="gallery__control pixel-action" type="button" data-gallery-previous aria-label="${translate("work.previous", locale)}">←</button>
      <button class="gallery__control pixel-action" type="button" data-gallery-next aria-label="${translate("work.next", locale)}">→</button>
    </span>
  `;

  root.append(viewport, toolbar);
  const previous = toolbar.querySelector("[data-gallery-previous]");
  const next = toolbar.querySelector("[data-gallery-next]");
  const scrollAmount = () => Math.min(viewport.clientWidth * 0.78, 760);

  previous.addEventListener("click", () => {
    viewport.scrollBy({ left: -scrollAmount(), behavior: "smooth" });
  });
  next.addEventListener("click", () => {
    viewport.scrollBy({ left: scrollAmount(), behavior: "smooth" });
  });

  let dragState = null;
  let suppressClick = false;

  viewport.addEventListener("pointerdown", (event) => {
    if (
      event.pointerType !== "mouse" ||
      event.button !== 0 ||
      !event.isPrimary
    ) {
      return;
    }

    dragState = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: viewport.scrollLeft,
      dragged: false,
    };
  });

  viewport.addEventListener("pointermove", (event) => {
    if (!dragState || event.pointerId !== dragState.pointerId) {
      return;
    }

    if (
      !dragState.dragged &&
      hasDragStarted({
        startX: dragState.startX,
        currentX: event.clientX,
      })
    ) {
      dragState.dragged = true;
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add("is-dragging", "has-mouse-dragged");
    }

    if (!dragState.dragged) {
      return;
    }

    event.preventDefault();
    viewport.scrollLeft = getDragScrollLeft({
      startScrollLeft: dragState.startScrollLeft,
      startX: dragState.startX,
      currentX: event.clientX,
    });
  });

  function finishDrag(event) {
    if (!dragState || event.pointerId !== dragState.pointerId) {
      return;
    }

    const completedDrag = dragState.dragged;
    if (viewport.hasPointerCapture(event.pointerId)) {
      viewport.releasePointerCapture(event.pointerId);
    }
    viewport.classList.remove("is-dragging");
    dragState = null;

    if (completedDrag) {
      suppressClick = true;
      globalThis.setTimeout(() => {
        suppressClick = false;
      }, 0);
    }
  }

  viewport.addEventListener("pointerup", finishDrag);
  viewport.addEventListener("pointercancel", finishDrag);
  viewport.addEventListener("lostpointercapture", (event) => {
    if (dragState && event.pointerId === dragState.pointerId) {
      viewport.classList.remove("is-dragging");
      dragState = null;
    }
  });
  viewport.addEventListener(
    "click",
    (event) => {
      if (!suppressClick) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    },
    true,
  );
  viewport.addEventListener("dragstart", (event) => event.preventDefault());

  viewport.addEventListener(
    "wheel",
    (event) => {
      const horizontalDelta = getShiftWheelDelta(event);
      if (!horizontalDelta) {
        return;
      }

      const maximumScroll = viewport.scrollWidth - viewport.clientWidth;
      const movingForward = horizontalDelta > 0;
      const canMove =
        (movingForward && viewport.scrollLeft < maximumScroll - 2) ||
        (!movingForward && viewport.scrollLeft > 2);

      if (canMove) {
        event.preventDefault();
        viewport.scrollLeft += horizontalDelta;
      }
    },
    { passive: false },
  );

  const refresh = () => updateControls(viewport, previous, next);
  viewport.addEventListener("scroll", refresh, { passive: true });
  globalThis.addEventListener("resize", refresh, { passive: true });
  requestAnimationFrame(refresh);
}

export function initGalleries({ getLocale }) {
  const render = () => {
    const locale = getLocale();
    portfolioSections.forEach((section) => {
      createHeading(section, locale);
      renderGallery(section, locale);
    });
  };

  document.addEventListener("portfolio:localechange", render);
  render();
}
