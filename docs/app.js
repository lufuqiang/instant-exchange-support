import { localeOrder, locales } from "./locales.js";

const supportEmail = "lu517300599@gmail.com";
const supportHref = "mailto:lu517300599@gmail.com?subject=InstRate%20Support";
const privacyHref = "mailto:lu517300599@gmail.com?subject=InstRate%20Privacy";
const page = document.body.dataset.page === "privacy" ? "privacy" : "support";
const rootPath = document.body.dataset.root || ".";
const siteRoot = document.querySelector("#site-root");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function urlLocale() {
  const requested = new URLSearchParams(window.location.search).get("lang");
  return requested && requested in locales ? requested : "en";
}

let activeLocale = urlLocale();

function localeQuery() {
  return activeLocale === "en" ? "" : `?lang=${encodeURIComponent(activeLocale)}`;
}

function languageControl() {
  const options = localeOrder.map((code) => `<option value="${code}"${code === activeLocale ? " selected" : ""}>${escapeHtml(locales[code].label)}</option>`).join("");
  return `<label class="language-control"><span class="sr-only">Language</span><select id="language-select" aria-label="Language">${options}</select></label>`;
}

function header(copy, pageName, homeHref) {
  return `<header class="site-header">
    <a class="brand" href="${homeHref}" aria-label="${escapeHtml(copy.appName)} ${escapeHtml(pageName)}">
      <img src="${rootPath}/app-icon.png" alt="" width="48" height="48">
      <span><strong>${escapeHtml(copy.appName)}</strong><small>${escapeHtml(pageName)}</small></span>
    </a>
    ${languageControl()}
  </header>`;
}

function footer(copy, primaryLink, primaryLabel, emailHref) {
  return `<footer><div class="footer-inner">
    <div><strong>${escapeHtml(copy.company)}</strong><p>© 2026 ${escapeHtml(copy.company)}</p></div>
    <div class="footer-links"><a href="${primaryLink}">${escapeHtml(primaryLabel)}</a><a href="${emailHref}">${supportEmail}</a></div>
  </div></footer>`;
}

function renderSupport(copy) {
  const support = copy.support;
  const title = support.title.split("\n").map(escapeHtml).join("<br>");
  const faqs = support.faqs.map(([question, answer], index) => `<article class="faq-card">
    <span class="faq-number">${String(index + 1).padStart(2, "0")}</span>
    <h3>${escapeHtml(question)}</h3><p>${escapeHtml(answer)}</p>
  </article>`).join("");

  siteRoot.innerHTML = `${header(copy, support.pageName, "#top")}
    <div class="page-shell" id="top">
      <section class="hero" aria-labelledby="support-title">
        <div class="hero-copy"><p class="eyebrow">${escapeHtml(support.eyebrow)}</p><h1 id="support-title">${title}</h1>
          <p class="hero-intro">${escapeHtml(support.intro)}</p>
          <div class="hero-actions"><a class="primary-button" href="${supportHref}">${escapeHtml(support.emailAction)} <span aria-hidden="true">↗</span></a><a class="text-link" href="#faq">${escapeHtml(support.faqAction)} ↓</a></div>
        </div>
        <aside class="contact-card" aria-label="${escapeHtml(support.emailLabel)}"><span class="contact-symbol" aria-hidden="true">@</span><p class="card-label">${escapeHtml(support.emailLabel)}</p><a href="${supportHref}">${supportEmail}</a><p class="contact-note">${escapeHtml(support.contactNote)}</p></aside>
      </section>
      <section class="faq-section" id="faq" aria-labelledby="faq-title"><div class="section-heading"><div><p class="eyebrow">${escapeHtml(support.faqEyebrow)}</p><h2 id="faq-title">${escapeHtml(support.faqTitle)}</h2></div></div><div class="faq-grid">${faqs}</div></section>
      <section class="contact-section" aria-labelledby="contact-title"><div><p class="eyebrow">${escapeHtml(support.contactEyebrow)}</p><h2 id="contact-title">${escapeHtml(support.contactTitle)}</h2><p>${escapeHtml(support.contactText)}</p></div><a class="mail-address" href="${supportHref}">${supportEmail} <span aria-hidden="true">↗</span></a></section>
    </div>
    ${footer(copy, `privacy/${localeQuery()}`, copy.nav.privacy, supportHref)}`;
}

function renderPrivacy(copy) {
  const privacy = copy.privacy;
  const toc = privacy.sections.map((section, index) => `<a href="#section-${index + 1}">${escapeHtml(section.title)}</a>`).join("");
  const sections = privacy.sections.map((section, index) => {
    const paragraphs = (section.paragraphs || []).map((text) => `<p>${escapeHtml(text)}</p>`).join("");
    const bullets = section.bullets ? `<ul>${section.bullets.map((text) => `<li>${escapeHtml(text)}</li>`).join("")}</ul>` : "";
    const contact = index === privacy.sections.length - 1 ? `<p class="privacy-contact"><strong>${escapeHtml(privacy.operatorLabel)}:</strong> ${escapeHtml(copy.company)}<br><strong>${escapeHtml(privacy.emailLabel)}:</strong> <a class="inline-link" href="${privacyHref}">${supportEmail}</a></p>` : "";
    return `<section class="policy-section" id="section-${index + 1}"><h2>${escapeHtml(section.title)}</h2>${paragraphs}${bullets}${contact}</section>`;
  }).join("");

  siteRoot.innerHTML = `${header(copy, privacy.pageName, `../${localeQuery()}`)}
    <div class="policy-shell">
      <section class="policy-hero"><p class="eyebrow">${escapeHtml(privacy.eyebrow)}</p><h1>${escapeHtml(privacy.title)}</h1><p class="policy-summary">${escapeHtml(privacy.summary)}</p><p class="policy-date">${escapeHtml(privacy.effective)}</p></section>
      <div class="policy-layout"><nav class="policy-toc" aria-label="${escapeHtml(privacy.contents)}"><p>${escapeHtml(privacy.contents)}</p>${toc}</nav><article class="policy-content"><div class="policy-highlight"><strong>${escapeHtml(privacy.coreTitle)}</strong><p>${escapeHtml(privacy.coreText)}</p></div>${sections}</article></div>
    </div>
    ${footer(copy, `../${localeQuery()}`, copy.nav.support, privacyHref)}`;
}

function render() {
  const copy = locales[activeLocale] || locales.en;
  document.documentElement.lang = copy.htmlLang;
  document.documentElement.dir = copy.dir;
  document.title = `${copy.appName} · ${page === "privacy" ? copy.privacy.pageName : copy.support.pageName}`;
  if (page === "privacy") renderPrivacy(copy); else renderSupport(copy);
  document.querySelector("#language-select")?.addEventListener("change", (event) => {
    activeLocale = event.target.value;
    const url = new URL(window.location.href);
    if (activeLocale === "en") url.searchParams.delete("lang");
    else url.searchParams.set("lang", activeLocale);
    window.history.replaceState({}, "", url);
    render();
  });
}

render();
