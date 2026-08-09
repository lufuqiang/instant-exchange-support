const buttons = Array.from(document.querySelectorAll("[data-language]"));
const panels = Array.from(document.querySelectorAll("[data-language-panel]"));
const localizedNodes = Array.from(document.querySelectorAll("[data-zh][data-en]"));

function setLanguage(language) {
  const activeLanguage = language === "en" ? "en" : "zh";

  document.documentElement.lang = activeLanguage === "zh" ? "zh-CN" : "en";

  buttons.forEach((button) => {
    const active = button.dataset.language === activeLanguage;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  panels.forEach((panel) => {
    panel.hidden = panel.dataset.languagePanel !== activeLanguage;
  });

  localizedNodes.forEach((node) => {
    node.textContent = node.dataset[activeLanguage];
  });

  try {
    window.localStorage.setItem("instant-exchange-support-language", activeLanguage);
  } catch {}
}

buttons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

let initialLanguage = "zh";
try {
  initialLanguage =
    window.localStorage.getItem("instant-exchange-support-language") ||
    (navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en");
} catch {
  initialLanguage = navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

setLanguage(initialLanguage);
