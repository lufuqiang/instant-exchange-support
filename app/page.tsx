"use client";

import { useEffect, useState } from "react";

type Language = "zh" | "en";

const supportEmail = "lu517300599@gmail.com";
const supportHref =
  "mailto:lu517300599@gmail.com?subject=Instant%20Exchange%20Support";

function ChineseContent() {
  return (
    <>
      <section className="hero" aria-labelledby="support-title">
        <div className="hero-copy">
          <p className="eyebrow">即刻汇率 · 官方支持</p>
          <h1 id="support-title">需要帮助？<br />我们在这里。</h1>
          <p className="hero-intro">
            查找常见问题的解决方法，或直接联系我们。我们通常会在两个工作日内回复。
          </p>
          <div className="hero-actions">
            <a className="primary-button" href={supportHref}>
              发送支持邮件 <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#faq">查看常见问题 ↓</a>
          </div>
        </div>

        <aside className="contact-card" aria-label="联系技术支持">
          <span className="contact-symbol" aria-hidden="true">@</span>
          <p className="card-label">技术支持邮箱</p>
          <a href={supportHref}>{supportEmail}</a>
          <p className="contact-note">为便于我们定位问题，请在邮件中注明设备型号、系统版本和问题截图。</p>
        </aside>
      </section>

      <section className="faq-section" id="faq" aria-labelledby="faq-title">
        <div className="section-heading">
          <p className="eyebrow">常见问题</p>
          <h2 id="faq-title">快速找到答案</h2>
        </div>

        <div className="faq-grid">
          <article className="faq-card">
            <span className="faq-number">01</span>
            <h3>汇率数据如何更新？</h3>
            <p>
              连接网络时，即刻汇率会获取最新汇率；离线时则使用设备上最近保存的数据。汇率仅供参考，实际交易价格请以银行或支付服务商为准。
            </p>
          </article>

          <article className="faq-card">
            <span className="faq-number">02</span>
            <h3>智能扫价无法识别怎么办？</h3>
            <p>
              请在系统设置中确认已允许即刻汇率访问相机。扫描时保持光线充足、镜头稳定，并让价格数字完整显示在取景框中。
            </p>
          </article>

          <article className="faq-card">
            <span className="faq-number">03</span>
            <h3>如何使用自动识别？</h3>
            <p>
              请先在 App 的“自动识别”页面设置基准货币和目标货币，再按照页面提示添加 iOS 快捷指令。运行后即可识别当前屏幕中的金额并返回换算结果。
            </p>
          </article>

          <article className="faq-card">
            <span className="faq-number">04</span>
            <h3>如何恢复已购买的永久版？</h3>
            <p>
              请使用购买时的同一 Apple 账户登录，然后打开“设置”，进入“解锁会员”页面并点击“恢复购买”。恢复购买不会重复扣费。
            </p>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <div>
          <p className="eyebrow">联系我们</p>
          <h2 id="contact-title">还有其他问题？</h2>
          <p>欢迎发送问题、建议或功能需求。我们会认真阅读每一封邮件。</p>
        </div>
        <a className="mail-address" href={supportHref}>
          {supportEmail} <span aria-hidden="true">↗</span>
        </a>
      </section>
    </>
  );
}

function EnglishContent() {
  return (
    <>
      <section className="hero" aria-labelledby="support-title">
        <div className="hero-copy">
          <p className="eyebrow">Instant Exchange · Official Support</p>
          <h1 id="support-title">Need a hand?<br />We’re here.</h1>
          <p className="hero-intro">
            Find answers to common questions or contact us directly. We usually reply within two business days.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href={supportHref}>
              Email support <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#faq">Browse FAQs ↓</a>
          </div>
        </div>

        <aside className="contact-card" aria-label="Contact technical support">
          <span className="contact-symbol" aria-hidden="true">@</span>
          <p className="card-label">Support email</p>
          <a href={supportHref}>{supportEmail}</a>
          <p className="contact-note">To help us investigate, please include your device model, system version and screenshots.</p>
        </aside>
      </section>

      <section className="faq-section" id="faq" aria-labelledby="faq-title">
        <div className="section-heading">
          <p className="eyebrow">Frequently asked questions</p>
          <h2 id="faq-title">Find a quick answer</h2>
        </div>

        <div className="faq-grid">
          <article className="faq-card">
            <span className="faq-number">01</span>
            <h3>How are exchange rates updated?</h3>
            <p>
              Instant Exchange retrieves the latest rates when connected and uses the most recently saved data while offline. Rates are for reference only; actual transaction rates are set by your bank or payment provider.
            </p>
          </article>

          <article className="faq-card">
            <span className="faq-number">02</span>
            <h3>Why can’t Price Scanner recognise a price?</h3>
            <p>
              Check that camera access is enabled for Instant Exchange in system settings. Use good lighting, hold the camera steady and keep the full price inside the viewfinder.
            </p>
          </article>

          <article className="faq-card">
            <span className="faq-number">03</span>
            <h3>How do I use Auto Recognition?</h3>
            <p>
              Choose your base and target currencies on the Auto Recognition screen, then follow the instructions to add the iOS Shortcut. Run it to recognise amounts on the current screen and return converted values.
            </p>
          </article>

          <article className="faq-card">
            <span className="faq-number">04</span>
            <h3>How do I restore my lifetime purchase?</h3>
            <p>
              Sign in with the Apple Account used for the original purchase. Open Settings, select Unlock Pro, then tap Restore Purchases. You will not be charged again.
            </p>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <div>
          <p className="eyebrow">Contact us</p>
          <h2 id="contact-title">Still have a question?</h2>
          <p>Send us a question, suggestion or feature request. We read every message.</p>
        </div>
        <a className="mail-address" href={supportHref}>
          {supportEmail} <span aria-hidden="true">↗</span>
        </a>
      </section>
    </>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("zh");

  useEffect(() => {
    if (!navigator.language.toLowerCase().startsWith("zh")) {
      setLanguage("en");
    }
  }, []);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label={language === "zh" ? "即刻汇率技术支持首页" : "Instant Exchange support home"}>
          <img src="/app-icon.png" alt="" width="48" height="48" />
          <span>
            <strong>{language === "zh" ? "即刻汇率" : "Instant Exchange"}</strong>
            <small>{language === "zh" ? "技术支持" : "Support"}</small>
          </span>
        </a>

        <div className="language-switcher" role="group" aria-label="Language">
          <button type="button" className={language === "zh" ? "active" : ""} aria-pressed={language === "zh"} onClick={() => setLanguage("zh")}>中文</button>
          <button type="button" className={language === "en" ? "active" : ""} aria-pressed={language === "en"} onClick={() => setLanguage("en")}>English</button>
        </div>
      </header>

      <div className="page-shell" id="top">
        {language === "zh" ? <ChineseContent /> : <EnglishContent />}
      </div>

      <footer>
        <div className="footer-inner">
          <div>
            <strong>{language === "zh" ? "深圳路得青云信息科技有限公司" : "ShenZhen LuDeQingYun Information Technology Co., Ltd"}</strong>
            <p>© 2026 {language === "zh" ? "深圳路得青云信息科技有限公司" : "ShenZhen LuDeQingYun Information Technology Co., Ltd"}</p>
          </div>
          <div className="footer-links">
            <a href="/privacy">{language === "zh" ? "隐私政策" : "Privacy Policy"}</a>
            <a href={supportHref}>{supportEmail}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
