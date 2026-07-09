import { siteText } from "./content.js";

export const SUPPORTED_LOCALES = ["zh-TW", "en"];
export const LOCALE_STORAGE_KEY = "isaac-portfolio-locale";

function isSupported(locale) {
  return SUPPORTED_LOCALES.includes(locale);
}

export function resolveLocale(storedLocale, browserLanguages = []) {
  if (isSupported(storedLocale)) {
    return storedLocale;
  }

  const languages = Array.isArray(browserLanguages)
    ? browserLanguages
    : [browserLanguages].filter(Boolean);

  return languages.some((language) => String(language).toLowerCase().startsWith("zh"))
    ? "zh-TW"
    : "en";
}

function getByPath(source, path) {
  return path.split(".").reduce((value, key) => value?.[key], source);
}

export function translate(key, locale = "en") {
  const value = getByPath(siteText, key);

  if (typeof value === "string") {
    return value;
  }

  return value?.[locale] ?? value?.en ?? key;
}

export function applyLocale(locale, root = globalThis.document) {
  if (!root) {
    return;
  }

  const documentElement = root.documentElement ?? root.ownerDocument?.documentElement;
  if (documentElement) {
    documentElement.lang = locale;
  }

  root.querySelectorAll?.("[data-i18n]").forEach((element) => {
    element.textContent = translate(element.dataset.i18n, locale);
  });

  root.querySelectorAll?.("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", translate(element.dataset.i18nAria, locale));
  });

  root.querySelectorAll?.("[data-i18n-title]").forEach((element) => {
    element.setAttribute("title", translate(element.dataset.i18nTitle, locale));
  });

  root.querySelectorAll?.("[data-i18n-content]").forEach((element) => {
    element.setAttribute(
      "content",
      translate(element.dataset.i18nContent, locale),
    );
  });

  root.querySelectorAll?.("[data-i18n-alt]").forEach((element) => {
    element.setAttribute("alt", translate(element.dataset.i18nAlt, locale));
  });

  root.querySelectorAll?.("[data-locale]").forEach((element) => {
    const isActive = element.dataset.locale === locale;
    element.classList.toggle("is-active", isActive);
    element.setAttribute("aria-pressed", String(isActive));
  });

  const title = root.querySelector?.("title");
  if (title) {
    title.textContent = translate("meta.title", locale);
  }
}

export function createLocaleController({
  root = globalThis.document,
  storage = globalThis.localStorage,
  browserLanguages = globalThis.navigator?.languages ?? [globalThis.navigator?.language],
  onChange,
} = {}) {
  let storedLocale = null;

  try {
    storedLocale = storage?.getItem(LOCALE_STORAGE_KEY);
  } catch {
    storedLocale = null;
  }

  let locale = resolveLocale(storedLocale, browserLanguages);

  function setLocale(nextLocale, { persist = true } = {}) {
    if (!isSupported(nextLocale)) {
      return locale;
    }

    locale = nextLocale;
    applyLocale(locale, root);

    if (persist) {
      try {
        storage?.setItem(LOCALE_STORAGE_KEY, locale);
      } catch {
        // The selected language still applies when storage is unavailable.
      }
    }

    onChange?.(locale);
    root?.dispatchEvent?.(
      new CustomEvent("portfolio:localechange", { detail: { locale } }),
    );

    return locale;
  }

  root?.querySelectorAll?.("[data-locale]").forEach((button) => {
    button.addEventListener("click", () => setLocale(button.dataset.locale));
  });

  setLocale(locale, { persist: false });

  return {
    getLocale: () => locale,
    setLocale,
  };
}
