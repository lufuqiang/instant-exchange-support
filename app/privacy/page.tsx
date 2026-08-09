"use client";

import { useEffect, useState } from "react";

type Language = "zh" | "en";

const supportEmail = "lu517300599@gmail.com";
const privacyEmailHref =
  "mailto:lu517300599@gmail.com?subject=Instant%20Exchange%20Privacy";

function ChinesePolicy() {
  return (
    <>
      <section className="policy-hero">
        <p className="eyebrow">即刻汇率 · 隐私</p>
        <h1>隐私政策</h1>
        <p className="policy-summary">
          我们重视您的隐私。本政策说明即刻汇率如何处理您在使用汇率换算、智能扫价、自动识别和其他功能时涉及的信息。
        </p>
        <p className="policy-date">生效日期：2026 年 8 月 10 日</p>
      </section>

      <div className="policy-layout">
        <nav className="policy-toc" aria-label="隐私政策目录">
          <p>目录</p>
          <a href="#overview-zh">政策概览</a>
          <a href="#data-zh">信息处理</a>
          <a href="#permissions-zh">设备权限</a>
          <a href="#sharing-zh">共享与第三方</a>
          <a href="#retention-zh">保存与删除</a>
          <a href="#rights-zh">您的选择</a>
          <a href="#contact-zh">联系我们</a>
        </nav>

        <article className="policy-content">
          <div className="policy-highlight">
            <strong>核心承诺</strong>
            <p>
              即刻汇率无需注册账号，不含第三方广告或跨应用追踪。相机画面、所选照片、屏幕文字和换算输入均在您的设备上处理，不会上传给我们。
            </p>
          </div>

          <section className="policy-section" id="overview-zh">
            <h2>1. 适用范围与运营者</h2>
            <p>
              本政策适用于由深圳路得青云信息科技有限公司（“我们”）运营的“即刻汇率”iOS 应用及其配套技术支持页面。本政策不适用于您通过链接访问的第三方网站或服务。
            </p>
          </section>

          <section className="policy-section" id="data-zh">
            <h2>2. 我们如何处理信息</h2>
            <h3>设备端功能数据</h3>
            <p>
              您选择的货币、换算金额、显示设置、语言偏好以及缓存的汇率数据保存在您的设备或 App 与小组件共享的本地存储中，用于提供换算、离线使用和小组件功能。我们不会通过这些本地数据识别您。
            </p>

            <h3>汇率与行情请求</h3>
            <p>
              联网更新时，App 会向我们的汇率服务发送所需货币代码、货币对和行情区间，以返回当前汇率或趋势数据。相机内容、照片、屏幕文字、具体换算金额和精确位置不会随这些请求发送。与一般互联网服务相同，服务器可能为传输、安全防护和故障排查而短暂处理 IP 地址、请求时间、请求路径及技术状态等标准网络信息；这些信息不用于广告或跨应用追踪。
            </p>

            <h3>支持邮件</h3>
            <p>
              当您主动联系我们时，我们会收到您的邮箱地址、邮件内容以及您选择提供的设备型号、系统版本或截图，仅用于回复、排查问题、改进服务及履行必要的法律义务。请勿在支持邮件中发送与问题无关的敏感个人信息。
            </p>

            <h3>购买信息</h3>
            <p>
              永久版购买和恢复购买由 Apple 处理。App 仅通过 StoreKit 获取商品信息和购买权益状态，以解锁对应功能；我们不会取得您的完整付款卡信息或 Apple 账户密码。
            </p>
          </section>

          <section className="policy-section" id="permissions-zh">
            <h2>3. 设备权限与本地处理</h2>
            <ul>
              <li><strong>相机：</strong>仅在您使用“智能扫价”时识别价格。画面与识别结果在设备上处理，不上传给我们。</li>
              <li><strong>照片：</strong>仅处理您通过系统照片选择器主动选择的图片，以在设备上识别价格。App 不会浏览您的完整照片库，也不会把所选图片上传给我们。</li>
              <li><strong>位置：</strong>仅在您主动开启“根据位置切换基准货币”后请求使用期间位置，用于通过 Apple 的系统定位与地理编码能力判断国家或地区并建议当地货币。我们不会接收或保存您的精确位置。</li>
              <li><strong>快捷指令与屏幕文字：</strong>自动识别功能接收您通过 Apple 快捷指令主动传入的文字，并在设备上解析金额和使用本地汇率换算；文字不会上传给我们。</li>
            </ul>
            <p>
              您可以随时在 iOS“设置”中更改相机或位置权限，也可以在 App 设置中关闭按位置切换货币。关闭权限可能使对应功能无法使用，但不会影响基础汇率换算。
            </p>
          </section>

          <section className="policy-section" id="sharing-zh">
            <h2>4. 信息共享、广告与第三方</h2>
            <p>
              我们不出售您的个人信息，不使用第三方广告 SDK，不进行跨 App 或网站追踪，也不使用第三方分析 SDK。仅在提供功能所必需的情况下与服务提供方处理有限信息，例如 Apple 提供 App Store 购买、系统定位、地理编码、照片选择和快捷指令能力，网络基础设施用于传输汇率请求。
            </p>
            <p>
              这些第三方服务会依其自身条款和隐私政策处理信息。我们要求代表我们处理信息的服务提供方采取与本政策及适用法律相当的保护措施。我们也可能在法律要求、保护用户安全或维护合法权益所必需时披露有限信息。
            </p>
          </section>

          <section className="policy-section" id="retention-zh">
            <h2>5. 信息保存、安全与删除</h2>
            <ul>
              <li>设备端偏好和缓存通常保留至您在 App 内更改设置、清除相关数据或卸载 App。</li>
              <li>相机画面、所选照片及识别文字仅为完成功能而在设备内临时处理；我们不在服务器上保存这些内容。</li>
              <li>支持邮件保留至问题处理完成及合理的业务记录期结束；您可以申请删除，但法律要求保留的内容除外。</li>
              <li>汇率服务产生的临时运行或安全日志仅在维护服务、预防滥用及排查故障所必需的有限期间保留，随后删除或去标识化。</li>
            </ul>
            <p>
              我们采用与信息性质相适应的技术和管理措施保护信息，但任何网络传输或存储方式都无法保证绝对安全。
            </p>
          </section>

          <section className="policy-section" id="rights-zh">
            <h2>6. 您的选择与权利</h2>
            <p>
              您可以拒绝或撤回可选权限、关闭位置建议、删除 App 以移除本地数据，并通过下方邮箱申请访问、更正或删除您在支持沟通中提供的个人信息。我们会根据适用法律核实并处理请求。
            </p>
            <p>
              即刻汇率面向一般用户，不以儿童为目标，也不会有意收集儿童的个人信息。如果您认为儿童向我们提供了个人信息，请联系我们删除。
            </p>
          </section>

          <section className="policy-section" id="changes-zh">
            <h2>7. 政策更新</h2>
            <p>
              如果应用功能或信息处理方式发生变化，我们会更新本页面并调整生效日期。重大变化会在适当情况下通过 App 或其他显著方式提示。
            </p>
          </section>

          <section className="policy-section" id="contact-zh">
            <h2>8. 联系我们</h2>
            <p>
              运营者：深圳路得青云信息科技有限公司<br />
              隐私联系邮箱：<a className="inline-link" href={privacyEmailHref}>{supportEmail}</a>
            </p>
            <p>如对本政策或个人信息处理有疑问，或希望提交访问、更正、删除或撤回同意请求，请通过上述邮箱联系我们。</p>
          </section>
        </article>
      </div>
    </>
  );
}

function EnglishPolicy() {
  return (
    <>
      <section className="policy-hero">
        <p className="eyebrow">Instant Exchange · Privacy</p>
        <h1>Privacy Policy</h1>
        <p className="policy-summary">
          We respect your privacy. This policy explains how Instant Exchange handles information when you use currency conversion, Price Scanner, Auto Recognition and related features.
        </p>
        <p className="policy-date">Effective date: 10 August 2026</p>
      </section>

      <div className="policy-layout">
        <nav className="policy-toc" aria-label="Privacy policy contents">
          <p>Contents</p>
          <a href="#overview-en">Overview</a>
          <a href="#data-en">Information handling</a>
          <a href="#permissions-en">Device permissions</a>
          <a href="#sharing-en">Sharing and third parties</a>
          <a href="#retention-en">Retention and deletion</a>
          <a href="#rights-en">Your choices</a>
          <a href="#contact-en">Contact us</a>
        </nav>

        <article className="policy-content">
          <div className="policy-highlight">
            <strong>Our core commitment</strong>
            <p>
              Instant Exchange requires no account, contains no third-party advertising and does not track you across apps. Camera images, selected photos, on-screen text and conversion inputs are processed on your device and are not uploaded to us.
            </p>
          </div>

          <section className="policy-section" id="overview-en">
            <h2>1. Scope and operator</h2>
            <p>
              This policy applies to the Instant Exchange iOS app and its support pages, operated by ShenZhen LuDeQingYun Information Technology Co., Ltd (“we”, “us” or “our”). It does not apply to third-party sites or services that you visit through external links.
            </p>
          </section>

          <section className="policy-section" id="data-en">
            <h2>2. How we handle information</h2>
            <h3>On-device feature data</h3>
            <p>
              Your selected currencies, conversion amount, display settings, language preference and cached exchange rates are stored locally on your device or in local storage shared between the app and its widget. This supports conversion, offline use and widget functionality. We do not use this local data to identify you.
            </p>

            <h3>Exchange-rate and market requests</h3>
            <p>
              When rates are updated online, the app sends the required currency codes, currency pair and chart range to our exchange-rate service so it can return current or historical data. Camera content, photos, on-screen text, specific conversion amounts and precise location are not sent with these requests. As with ordinary internet services, standard network information such as IP address, request time, request path and technical status may be processed briefly for delivery, security and troubleshooting. It is not used for advertising or cross-app tracking.
            </p>

            <h3>Support correspondence</h3>
            <p>
              If you contact us, we receive your email address, message and any device details, system version or screenshots you choose to provide. We use this information only to reply, investigate issues, improve the service and meet necessary legal obligations. Please do not include unrelated sensitive personal information in support messages.
            </p>

            <h3>Purchase information</h3>
            <p>
              Lifetime purchases and restoration are processed by Apple. The app uses StoreKit only to obtain product information and entitlement status so it can unlock paid features. We do not receive your full payment card details or Apple Account password.
            </p>
          </section>

          <section className="policy-section" id="permissions-en">
            <h2>3. Device permissions and local processing</h2>
            <ul>
              <li><strong>Camera:</strong> used only when you open Price Scanner to recognise prices. Images and recognised results are processed on your device and are not uploaded to us.</li>
              <li><strong>Photos:</strong> only an image you actively select through Apple’s system picker is processed on-device to recognise a price. The app cannot browse your full photo library and does not upload the selected image to us.</li>
              <li><strong>Location:</strong> requested only after you enable location-based base-currency suggestions. Apple’s system location and geocoding services are used to determine a country or region and suggest its currency. We do not receive or retain your precise location.</li>
              <li><strong>Shortcuts and on-screen text:</strong> Auto Recognition receives text that you deliberately pass through an Apple Shortcut, parses amounts and converts them using locally cached rates. That text is not uploaded to us.</li>
            </ul>
            <p>
              You can change camera or location permissions at any time in iOS Settings, or turn off location-based suggestions in the app. Disabling a permission may prevent the related feature from working but does not affect basic currency conversion.
            </p>
          </section>

          <section className="policy-section" id="sharing-en">
            <h2>4. Sharing, advertising and third parties</h2>
            <p>
              We do not sell personal information, use third-party advertising SDKs, track you across apps or websites, or use third-party analytics SDKs. Limited information is processed by service providers only where needed to provide a feature—for example, Apple provides App Store purchasing, system location, geocoding, photo selection and Shortcuts, while network infrastructure carries exchange-rate requests.
            </p>
            <p>
              Third-party services process information under their own terms and privacy policies. We require providers acting for us to offer protections equivalent to this policy and applicable law. We may also disclose limited information where required by law, necessary to protect users or needed to defend legitimate rights.
            </p>
          </section>

          <section className="policy-section" id="retention-en">
            <h2>5. Retention, security and deletion</h2>
            <ul>
              <li>On-device preferences and caches normally remain until you change them, clear the relevant data or uninstall the app.</li>
              <li>Camera images, selected photos and recognised text are processed temporarily on-device to perform the requested feature; we do not retain them on our servers.</li>
              <li>Support correspondence is retained until the issue is resolved and for a reasonable business-record period. You may request deletion unless retention is required by law.</li>
              <li>Temporary operational or security logs from the rate service are kept only for the limited period needed to maintain the service, prevent abuse and troubleshoot failures, then deleted or de-identified.</li>
            </ul>
            <p>
              We use technical and organisational measures appropriate to the nature of the information. No method of internet transmission or storage, however, can be guaranteed to be completely secure.
            </p>
          </section>

          <section className="policy-section" id="rights-en">
            <h2>6. Your choices and rights</h2>
            <p>
              You may refuse or withdraw optional permissions, turn off location suggestions, uninstall the app to remove local data, and contact us to request access to, correction of or deletion of personal information supplied in support correspondence. We will verify and handle requests as required by applicable law.
            </p>
            <p>
              Instant Exchange is a general-audience app and is not directed to children. We do not knowingly collect children’s personal information. If you believe a child has provided personal information to us, please contact us so it can be deleted.
            </p>
          </section>

          <section className="policy-section" id="changes-en">
            <h2>7. Changes to this policy</h2>
            <p>
              We may update this page when app features or information-handling practices change. We will revise the effective date and, where appropriate, provide a prominent notice in the app or by other suitable means.
            </p>
          </section>

          <section className="policy-section" id="contact-en">
            <h2>8. Contact us</h2>
            <p>
              Operator: ShenZhen LuDeQingYun Information Technology Co., Ltd<br />
              Privacy email: <a className="inline-link" href={privacyEmailHref}>{supportEmail}</a>
            </p>
            <p>If you have questions about this policy or our handling of information, or wish to request access, correction, deletion or withdrawal of consent, contact us at the email above.</p>
          </section>
        </article>
      </div>
    </>
  );
}

export default function PrivacyPage() {
  const [language, setLanguageState] = useState<Language>("zh");

  useEffect(() => {
    let preferred: Language = navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
    try {
      const saved = window.localStorage.getItem("instant-exchange-support-language");
      if (saved === "zh" || saved === "en") preferred = saved;
    } catch {}
    setLanguageState(preferred);
  }, []);

  function setLanguage(next: Language) {
    setLanguageState(next);
    try {
      window.localStorage.setItem("instant-exchange-support-language", next);
    } catch {}
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="/" aria-label={language === "zh" ? "返回即刻汇率技术支持" : "Back to Instant Exchange support"}>
          <img src="/app-icon.png" alt="" width="48" height="48" />
          <span>
            <strong>{language === "zh" ? "即刻汇率" : "Instant Exchange"}</strong>
            <small>{language === "zh" ? "隐私政策" : "Privacy Policy"}</small>
          </span>
        </a>

        <div className="language-switcher" role="group" aria-label="Language">
          <button type="button" className={language === "zh" ? "active" : ""} aria-pressed={language === "zh"} onClick={() => setLanguage("zh")}>中文</button>
          <button type="button" className={language === "en" ? "active" : ""} aria-pressed={language === "en"} onClick={() => setLanguage("en")}>English</button>
        </div>
      </header>

      <div className="policy-shell">
        {language === "zh" ? <ChinesePolicy /> : <EnglishPolicy />}
      </div>

      <footer>
        <div className="footer-inner">
          <div>
            <strong>{language === "zh" ? "深圳路得青云信息科技有限公司" : "ShenZhen LuDeQingYun Information Technology Co., Ltd"}</strong>
            <p>© 2026 {language === "zh" ? "深圳路得青云信息科技有限公司" : "ShenZhen LuDeQingYun Information Technology Co., Ltd"}</p>
          </div>
          <div className="footer-links">
            <a href="/">{language === "zh" ? "技术支持" : "Support"}</a>
            <a href={privacyEmailHref}>{supportEmail}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
