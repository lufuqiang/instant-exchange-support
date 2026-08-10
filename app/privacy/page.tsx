"use client";

import { useEffect, useState } from "react";
import { localeOrder, locales } from "@/content/locales.js";

type LocaleCode = keyof typeof locales;

const privacyEmail = "lu517300599@gmail.com";
const privacyHref = "mailto:lu517300599@gmail.com?subject=InstRate%20Privacy";

export default function PrivacyPage() {
  const [locale, setLocaleState] = useState<LocaleCode>("en");
  const copy = locales[locale];
  const privacy = copy.privacy;

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("lang");
    const preferred = requested && requested in locales ? requested as LocaleCode : "en";
    setLocaleState(preferred);
  }, []);

  useEffect(() => {
    document.documentElement.lang = copy.htmlLang;
    document.documentElement.dir = copy.dir;
    document.title = `${copy.appName} · ${privacy.pageName}`;
  }, [copy, privacy.pageName]);

  function setLocale(next: LocaleCode) {
    setLocaleState(next);
    const url = new URL(window.location.href);
    if (next === "en") url.searchParams.delete("lang");
    else url.searchParams.set("lang", next);
    window.history.replaceState({}, "", url);
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href={`/${locale === "en" ? "" : `?lang=${encodeURIComponent(locale)}`}`} aria-label={`${copy.appName} ${copy.nav.support}`}>
          <img src="/app-icon.png" alt="" width="48" height="48" />
          <span>
            <strong>{copy.appName}</strong>
            <small>{privacy.pageName}</small>
          </span>
        </a>
        <label className="language-control">
          <span className="sr-only">Language</span>
          <select value={locale} onChange={(event) => setLocale(event.target.value as LocaleCode)} aria-label="Language">
            {localeOrder.map((code) => <option key={code} value={code}>{locales[code as LocaleCode].label}</option>)}
          </select>
        </label>
      </header>

      <div className="policy-shell">
        <section className="policy-hero">
          <p className="eyebrow">{privacy.eyebrow}</p>
          <h1>{privacy.title}</h1>
          <p className="policy-summary">{privacy.summary}</p>
          <p className="policy-date">{privacy.effective}</p>
        </section>

        <div className="policy-layout">
          <nav className="policy-toc" aria-label={privacy.contents}>
            <p>{privacy.contents}</p>
            {privacy.sections.map((section, index) => <a key={section.title} href={`#section-${index + 1}`}>{section.title}</a>)}
          </nav>

          <article className="policy-content">
            <div className="policy-highlight">
              <strong>{privacy.coreTitle}</strong>
              <p>{privacy.coreText}</p>
            </div>

            {privacy.sections.map((section, index) => (
              <section className="policy-section" id={`section-${index + 1}`} key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                {index === privacy.sections.length - 1 && (
                  <p className="privacy-contact">
                    <strong>{privacy.operatorLabel}:</strong> {copy.company}<br />
                    <strong>{privacy.emailLabel}:</strong> <a className="inline-link" href={privacyHref}>{privacyEmail}</a>
                  </p>
                )}
              </section>
            ))}
          </article>
        </div>
      </div>

      <footer>
        <div className="footer-inner">
          <div>
            <strong>{copy.company}</strong>
            <p>© 2026 {copy.company}</p>
          </div>
          <div className="footer-links">
            <a href={`/${locale === "en" ? "" : `?lang=${encodeURIComponent(locale)}`}`}>{copy.nav.support}</a>
            <a href={privacyHref}>{privacyEmail}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
