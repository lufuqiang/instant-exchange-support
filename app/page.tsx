"use client";

import { useEffect, useState } from "react";
import { localeOrder, locales } from "@/content/locales.js";

type LocaleCode = keyof typeof locales;

const supportEmail = "lu517300599@gmail.com";
const supportHref = "mailto:lu517300599@gmail.com?subject=InstRate%20Support";

function useSiteLocale() {
  const [locale, setLocaleState] = useState<LocaleCode>("en");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("lang");
    const preferred = requested && requested in locales ? requested as LocaleCode : "en";
    setLocaleState(preferred);
  }, []);

  function setLocale(next: LocaleCode) {
    setLocaleState(next);
    const url = new URL(window.location.href);
    if (next === "en") url.searchParams.delete("lang");
    else url.searchParams.set("lang", next);
    window.history.replaceState({}, "", url);
  }

  return [locale, setLocale] as const;
}

export default function Home() {
  const [locale, setLocale] = useSiteLocale();
  const copy = locales[locale];
  const support = copy.support;

  useEffect(() => {
    document.documentElement.lang = copy.htmlLang;
    document.documentElement.dir = copy.dir;
    document.title = `${copy.appName} · ${support.pageName}`;
  }, [copy, support.pageName]);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label={`${copy.appName} ${support.pageName}`}>
          <img src="/app-icon.png" alt="" width="48" height="48" />
          <span>
            <strong>{copy.appName}</strong>
            <small>{support.pageName}</small>
          </span>
        </a>

        <label className="language-control">
          <span className="sr-only">Language</span>
          <select value={locale} onChange={(event) => setLocale(event.target.value as LocaleCode)} aria-label="Language">
            {localeOrder.map((code) => <option key={code} value={code}>{locales[code as LocaleCode].label}</option>)}
          </select>
        </label>
      </header>

      <div className="page-shell" id="top">
        <section className="hero" aria-labelledby="support-title">
          <div className="hero-copy">
            <p className="eyebrow">{support.eyebrow}</p>
            <h1 id="support-title">{support.title.split("\n").map((line, index) => <span key={line}>{index > 0 && <br />}{line}</span>)}</h1>
            <p className="hero-intro">{support.intro}</p>
            <div className="hero-actions">
              <a className="primary-button" href={supportHref}>{support.emailAction} <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#faq">{support.faqAction} ↓</a>
            </div>
          </div>

          <aside className="contact-card" aria-label={support.emailLabel}>
            <span className="contact-symbol" aria-hidden="true">@</span>
            <p className="card-label">{support.emailLabel}</p>
            <a href={supportHref}>{supportEmail}</a>
            <p className="contact-note">{support.contactNote}</p>
          </aside>
        </section>

        <section className="faq-section" id="faq" aria-labelledby="faq-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{support.faqEyebrow}</p>
              <h2 id="faq-title">{support.faqTitle}</h2>
            </div>
          </div>
          <div className="faq-grid">
            {support.faqs.map(([question, answer], index) => (
              <article className="faq-card" key={question}>
                <span className="faq-number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{question}</h3>
                <p>{answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" aria-labelledby="contact-title">
          <div>
            <p className="eyebrow">{support.contactEyebrow}</p>
            <h2 id="contact-title">{support.contactTitle}</h2>
            <p>{support.contactText}</p>
          </div>
          <a className="mail-address" href={supportHref}>{supportEmail} <span aria-hidden="true">↗</span></a>
        </section>
      </div>

      <footer>
        <div className="footer-inner">
          <div>
            <strong>{copy.company}</strong>
            <p>© 2026 {copy.company}</p>
          </div>
          <div className="footer-links">
            <a href={`/privacy${locale === "en" ? "" : `?lang=${encodeURIComponent(locale)}`}`}>{copy.nav.privacy}</a>
            <a href={supportHref}>{supportEmail}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
