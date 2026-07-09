import { profile } from "./content.js";
import { translate } from "./i18n.js";

function fallbackCopy(value) {
  const input = document.createElement("textarea");
  input.value = value;
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.append(input);
  input.select();
  const successful = document.execCommand("copy");
  input.remove();
  return successful;
}

export function initContact({ getLocale }) {
  const button = document.querySelector("[data-copy-email]");
  const status = document.querySelector("[data-contact-status]");

  button?.addEventListener("click", async () => {
    let copied = false;

    try {
      await navigator.clipboard.writeText(profile.email);
      copied = true;
    } catch {
      copied = fallbackCopy(profile.email);
    }

    const messageKey = copied ? "contact.copied" : "contact.copyFailed";
    if (status) {
      status.textContent = translate(messageKey, getLocale());
    }
    button.textContent = translate(messageKey, getLocale());

    globalThis.setTimeout(() => {
      button.textContent = translate("contact.copy", getLocale());
    }, 1800);
  });
}
