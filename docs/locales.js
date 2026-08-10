export const localeOrder = [
  "zh-Hans", "zh-Hant", "en", "ja", "ko", "de", "fr", "es",
  "it", "pt", "ru", "ar", "th", "id", "hi", "bn",
];

const companyChinese = "深圳路得青云信息科技有限公司";
const companyEnglish = "ShenZhen LuDeQingYun Information Technology Co., Ltd";

const zhHans = {
  label: "简体中文",
  htmlLang: "zh-CN",
  dir: "ltr",
  appName: "即刻汇率",
  company: companyChinese,
  support: {
    pageName: "技术支持",
    eyebrow: "即刻汇率 · 官方支持",
    title: "需要帮助？\n我们在这里。",
    intro: "查找常见问题的解决方法，或直接联系我们。我们通常会在两个工作日内回复。",
    emailAction: "发送支持邮件",
    faqAction: "查看常见问题",
    emailLabel: "技术支持邮箱",
    contactNote: "为便于我们定位问题，请在邮件中注明设备型号、系统版本和问题截图。",
    faqEyebrow: "常见问题",
    faqTitle: "快速找到答案",
    faqs: [
      ["汇率数据如何更新？", "连接网络时，App 会获取最新汇率；离线时使用设备上最近保存的数据。汇率仅供参考，实际交易价格请以银行或支付服务商为准。"],
      ["智能扫价无法识别怎么办？", "请确认已允许相机访问。扫描时保持光线充足、镜头稳定，并让价格数字完整显示在取景框中。"],
      ["如何使用自动识别？", "请先在 App 中设置基准货币和目标货币，再按提示添加 iOS 快捷指令。运行后即可识别屏幕金额并返回换算结果。"],
      ["如何恢复永久版？", "请使用购买时的同一 Apple 账户登录，在“解锁会员”页面点击“恢复购买”。恢复购买不会重复扣费。"],
    ],
    contactEyebrow: "联系我们",
    contactTitle: "还有其他问题？",
    contactText: "欢迎发送问题、建议或功能需求。我们会认真阅读每一封邮件。",
  },
  privacy: {
    pageName: "隐私政策",
    eyebrow: "即刻汇率 · 隐私",
    title: "隐私政策",
    summary: "我们重视您的隐私。本政策说明即刻汇率在提供汇率换算、智能扫价、自动识别及相关功能时如何处理信息。",
    effective: "生效日期：2026 年 8 月 10 日",
    contents: "目录",
    coreTitle: "核心承诺",
    coreText: "即刻汇率无需注册账号，不含第三方广告或跨应用追踪。相机画面、所选照片、屏幕文字和换算输入均在设备上处理，不会上传给我们。",
    sections: [
      { title: "1. 适用范围与运营者", paragraphs: ["本政策适用于由深圳路得青云信息科技有限公司运营的“即刻汇率”iOS App 及其支持页面，不适用于您通过链接访问的第三方服务。"] },
      { title: "2. 我们如何处理信息", paragraphs: ["您选择的货币、换算金额、显示设置、语言偏好及缓存汇率保存在设备本地，用于换算、离线使用和小组件功能。", "联网更新时，App 仅向汇率服务发送所需货币代码、货币对和行情区间。服务器可能为传输、安全和故障排查而短暂处理 IP 地址、请求时间和技术状态；这些信息不用于广告或跨应用追踪。", "当您主动发送支持邮件时，我们会收到邮箱地址、邮件内容及您选择提供的设备信息或截图，仅用于回复和排查问题。"] },
      { title: "3. 设备权限与本地处理", bullets: ["相机：仅在智能扫价时用于识别价格，画面和结果在设备上处理。", "照片：仅处理您通过系统选择器主动选择的图片，不浏览完整照片库，也不上传图片。", "位置：仅在您开启位置货币建议后，通过 Apple 系统服务判断国家或地区；我们不接收或保存精确位置。", "快捷指令与屏幕文字：您主动传入的文字在设备上解析并使用本地汇率换算。"] },
      { title: "4. 购买、共享与第三方", paragraphs: ["永久版购买与恢复由 Apple 处理。App 仅通过 StoreKit 获取商品和购买权益状态，我们不会取得完整支付卡信息或 Apple 账户密码。", "我们不出售个人信息，不使用第三方广告或分析 SDK，也不进行跨 App 或网站追踪。Apple 和网络基础设施仅在提供相应功能所必需时处理有限信息，并依其自身政策提供保护。"] },
      { title: "5. 保存、安全与删除", bullets: ["本地偏好和缓存通常保留至您更改设置、清除数据或卸载 App。", "相机画面、所选照片和识别文字仅在设备上临时处理，我们不在服务器保存。", "支持邮件保留至问题处理完成及合理的业务记录期结束；法律另有要求的除外。", "临时运行或安全日志仅在维护服务、预防滥用和排查故障所需的有限期间保留，随后删除或去标识化。"] },
      { title: "6. 您的选择与权利", paragraphs: ["您可以在 iOS 设置中拒绝或撤回权限、关闭位置建议、卸载 App 以移除本地数据，并联系我们申请访问、更正或删除支持沟通中提供的个人信息。"] },
      { title: "7. 儿童与政策更新", paragraphs: ["即刻汇率面向一般用户，不以儿童为目标，也不会有意收集儿童个人信息。功能或信息处理方式变化时，我们会更新本页、生效日期，并在适当情况下提供显著提示。"] },
      { title: "8. 联系我们", paragraphs: ["如对本政策或信息处理有疑问，或希望提交访问、更正、删除或撤回同意请求，请通过隐私联系邮箱联系我们。"] },
    ],
    operatorLabel: "运营者",
    emailLabel: "隐私联系邮箱",
  },
  nav: { support: "技术支持", privacy: "隐私政策" },
};

const en = {
  label: "English",
  htmlLang: "en-GB",
  dir: "ltr",
  appName: "InstRate: Currency Converter",
  company: companyEnglish,
  support: {
    pageName: "Support",
    eyebrow: "InstRate · Official Support",
    title: "Need a hand?\nWe’re here.",
    intro: "Find answers to common questions or contact us directly. We usually reply within two business days.",
    emailAction: "Email support",
    faqAction: "Browse FAQs",
    emailLabel: "Support email",
    contactNote: "To help us investigate, include your device model, system version and screenshots.",
    faqEyebrow: "Frequently asked questions",
    faqTitle: "Find a quick answer",
    faqs: [
      ["How are exchange rates updated?", "The app retrieves current rates when online and uses the most recently saved data offline. Rates are for reference; transaction rates are set by your bank or payment provider."],
      ["Why can’t Price Scanner recognise a price?", "Check that camera access is enabled. Use good lighting, hold the camera steady and keep the full price inside the viewfinder."],
      ["How do I use Auto Recognition?", "Choose your base and target currencies in the app, then add the iOS Shortcut as instructed. Run it to recognise on-screen amounts and return converted values."],
      ["How do I restore my lifetime purchase?", "Sign in with the Apple Account used for the purchase, open Unlock Pro and tap Restore Purchases. You will not be charged again."],
    ],
    contactEyebrow: "Contact us",
    contactTitle: "Still have a question?",
    contactText: "Send us a question, suggestion or feature request. We read every message.",
  },
  privacy: {
    pageName: "Privacy Policy",
    eyebrow: "InstRate · Privacy",
    title: "Privacy Policy",
    summary: "We respect your privacy. This policy explains how InstRate: Currency Converter handles information when providing conversion, Price Scanner, Auto Recognition and related features.",
    effective: "Effective date: 10 August 2026",
    contents: "Contents",
    coreTitle: "Our core commitment",
    coreText: "InstRate requires no account, contains no third-party advertising and does not track you across apps. Camera images, selected photos, on-screen text and conversion inputs are processed on your device and are not uploaded to us.",
    sections: [
      { title: "1. Scope and operator", paragraphs: ["This policy applies to the InstRate: Currency Converter iOS app and its support pages, operated by ShenZhen LuDeQingYun Information Technology Co., Ltd. It does not apply to third-party services opened through external links."] },
      { title: "2. How we handle information", paragraphs: ["Selected currencies, conversion amounts, display settings, language preferences and cached rates are stored locally for conversion, offline use and widget functionality.", "When updating online, the app sends only required currency codes, currency pairs and chart ranges to the rate service. Standard network information such as IP address, request time and technical status may be processed briefly for delivery, security and troubleshooting; it is not used for advertising or cross-app tracking.", "If you email support, we receive your address, message and any device details or screenshots you choose to provide, solely to reply and investigate the issue."] },
      { title: "3. Device permissions and local processing", bullets: ["Camera: used only by Price Scanner; images and results are processed on-device.", "Photos: only images you select through Apple’s system picker are processed. The app cannot browse your full library and does not upload images.", "Location: used only after you enable local-currency suggestions. Apple system services determine a country or region; we do not receive or retain precise location.", "Shortcuts and on-screen text: text you deliberately pass is parsed and converted on-device using cached rates."] },
      { title: "4. Purchases, sharing and third parties", paragraphs: ["Lifetime purchases and restoration are processed by Apple. StoreKit provides only product and entitlement status; we do not receive complete card details or your Apple Account password.", "We do not sell personal information, use third-party advertising or analytics SDKs, or track you across apps or websites. Apple and network infrastructure process limited information only where required to provide their features and under their own privacy terms."] },
      { title: "5. Retention, security and deletion", bullets: ["Local preferences and caches remain until you change settings, clear data or uninstall the app.", "Camera images, selected photos and recognised text are processed temporarily on-device and are not retained on our servers.", "Support correspondence is kept until the issue is resolved and for a reasonable business-record period, unless law requires longer retention.", "Temporary operational or security logs are kept only as long as needed to maintain the service, prevent abuse and troubleshoot, then deleted or de-identified."] },
      { title: "6. Your choices and rights", paragraphs: ["You may refuse or withdraw permissions in iOS Settings, disable location suggestions, uninstall the app to remove local data, and contact us to request access to, correction of or deletion of personal information supplied in support correspondence."] },
      { title: "7. Children and policy changes", paragraphs: ["InstRate is a general-audience app and is not directed to children. We do not knowingly collect children’s personal information. If features or information-handling practices change, we will update this page and its effective date and provide a prominent notice where appropriate."] },
      { title: "8. Contact us", paragraphs: ["For questions about this policy or requests to access, correct or delete information, or withdraw consent, contact us using the privacy email below."] },
    ],
    operatorLabel: "Operator",
    emailLabel: "Privacy email",
  },
  nav: { support: "Support", privacy: "Privacy Policy" },
};

const zhHant = {
  label: "繁體中文", htmlLang: "zh-Hant", dir: "ltr", appName: "即刻匯率", company: companyChinese,
  support: {
    pageName: "技術支援", eyebrow: "即刻匯率 · 官方支援", title: "需要協助？\n我們在這裡。", intro: "查看常見問題的解決方法，或直接聯絡我們。我們通常會在兩個工作天內回覆。", emailAction: "傳送支援郵件", faqAction: "查看常見問題", emailLabel: "技術支援信箱", contactNote: "為方便我們找出問題，請在郵件中註明裝置型號、系統版本及問題截圖。", faqEyebrow: "常見問題", faqTitle: "快速找到答案",
    faqs: [["匯率資料如何更新？", "連線時 App 會取得最新匯率；離線時使用裝置上最近儲存的資料。匯率僅供參考，實際交易價格請以銀行或支付服務商為準。"], ["智慧掃價無法辨識怎麼辦？", "請確認已允許相機存取。掃描時保持光線充足、鏡頭穩定，並讓價格數字完整顯示在取景框中。"], ["如何使用自動辨識？", "先在 App 中設定基準與目標貨幣，再依提示加入 iOS 捷徑。執行後即可辨識螢幕金額並傳回換算結果。"], ["如何回復永久版？", "使用購買時相同的 Apple 帳號登入，在「解鎖會員」頁面點選「回復購買」。不會重複收費。"]],
    contactEyebrow: "聯絡我們", contactTitle: "還有其他問題？", contactText: "歡迎傳送問題、建議或功能需求。我們會仔細閱讀每一封郵件。",
  },
  privacy: {
    pageName: "隱私權政策", eyebrow: "即刻匯率 · 隱私", title: "隱私權政策", summary: "我們重視您的隱私。本政策說明即刻匯率在提供匯率換算、智慧掃價、自動辨識及相關功能時如何處理資訊。", effective: "生效日期：2026 年 8 月 10 日", contents: "目錄", coreTitle: "核心承諾", coreText: "即刻匯率無需註冊帳號，不含第三方廣告或跨 App 追蹤。相機畫面、所選照片、螢幕文字和換算輸入均在裝置上處理，不會上傳給我們。",
    sections: [
      { title: "1. 適用範圍與營運者", paragraphs: ["本政策適用於由深圳路得青雲信息科技有限公司營運的「即刻匯率」iOS App 及其支援頁面，不適用於透過外部連結開啟的第三方服務。"] },
      { title: "2. 我們如何處理資訊", paragraphs: ["所選貨幣、換算金額、顯示設定、語言偏好及快取匯率儲存在裝置本機，用於換算、離線使用及小工具功能。", "連線更新時，App 僅傳送所需貨幣代碼、貨幣對及行情區間。伺服器可能短暫處理 IP 位址、請求時間及技術狀態，以供傳輸、安全及故障排除；不會用於廣告或跨 App 追蹤。", "若您主動傳送支援郵件，我們只會為回覆和排查問題而收到您的信箱、訊息及自願提供的裝置資料或截圖。"] },
      { title: "3. 裝置權限與本機處理", bullets: ["相機：僅用於智慧掃價，畫面與結果在裝置上處理。", "照片：僅處理您透過系統選擇器選取的圖片，不瀏覽完整照片圖庫，也不上傳圖片。", "位置：僅在啟用當地貨幣建議後使用 Apple 系統服務判斷國家或地區；我們不接收或保存精確位置。", "捷徑與螢幕文字：您主動傳入的文字在裝置上解析，並使用本機匯率換算。"] },
      { title: "4. 購買、分享與第三方", paragraphs: ["永久版購買及回復由 Apple 處理。StoreKit 僅提供商品和權益狀態；我們不會取得完整付款卡資料或 Apple 帳號密碼。", "我們不出售個人資訊，不使用第三方廣告或分析 SDK，也不跨 App 或網站追蹤。Apple 和網路基礎設施僅在提供功能所需時處理有限資訊。"] },
      { title: "5. 保存、安全與刪除", bullets: ["本機偏好與快取保留至您變更設定、清除資料或解除安裝 App。", "相機畫面、所選照片及辨識文字僅在裝置上暫時處理，伺服器不保存。", "支援郵件保留至問題處理完成及合理業務記錄期結束，法律另有要求者除外。", "臨時運作或安全記錄只在維護、預防濫用及排查故障所需期間保留，之後刪除或去識別化。"] },
      { title: "6. 您的選擇與權利", paragraphs: ["您可在 iOS 設定中拒絕或撤回權限、關閉位置建議、解除安裝 App 以移除本機資料，並聯絡我們申請存取、更正或刪除支援溝通中的個人資訊。"] },
      { title: "7. 兒童與政策更新", paragraphs: ["即刻匯率面向一般使用者，不以兒童為目標，也不會蓄意收集兒童個人資訊。功能或資訊處理方式改變時，我們會更新本頁及生效日期，並在適當情況下提供提示。"] },
      { title: "8. 聯絡我們", paragraphs: ["若對本政策或資訊處理有疑問，或希望提出存取、更正、刪除或撤回同意請求，請使用下方隱私聯絡信箱。"] },
    ], operatorLabel: "營運者", emailLabel: "隱私聯絡信箱",
  }, nav: { support: "技術支援", privacy: "隱私權政策" },
};

const ja = {
  label: "日本語", htmlLang: "ja", dir: "ltr", appName: "InstRate: Currency Converter", company: companyEnglish,
  support: {
    pageName: "サポート", eyebrow: "InstRate · 公式サポート", title: "お困りですか？\nサポートします。", intro: "よくある質問をご確認いただくか、直接お問い合わせください。通常2営業日以内に返信します。", emailAction: "サポートにメール", faqAction: "よくある質問を見る", emailLabel: "サポートメール", contactNote: "端末モデル、OSバージョン、問題のスクリーンショットを記載してください。", faqEyebrow: "よくある質問", faqTitle: "すぐに答えを見つける",
    faqs: [["為替レートはどのように更新されますか？", "オンライン時に最新レートを取得し、オフライン時は端末に最後に保存されたデータを使用します。レートは参考値です。"], ["価格スキャンで認識できません", "カメラへのアクセスを許可し、明るい場所で端末を安定させ、価格全体を枠内に収めてください。"], ["自動認識の使い方は？", "基準通貨と換算先通貨を設定し、案内に従ってiOSショートカットを追加してください。画面上の金額を認識して換算します。"], ["永久版を復元するには？", "購入時と同じApple Accountでサインインし、「Proを解除」で「購入を復元」をタップしてください。再課金されません。"]],
    contactEyebrow: "お問い合わせ", contactTitle: "まだ解決しませんか？", contactText: "ご質問、ご提案、機能リクエストをお送りください。すべてのメッセージを確認します。",
  },
  privacy: {
    pageName: "プライバシーポリシー", eyebrow: "InstRate · プライバシー", title: "プライバシーポリシー", summary: "本ポリシーは、InstRateが通貨換算、価格スキャン、自動認識などを提供する際の情報の取り扱いを説明します。", effective: "施行日：2026年8月10日", contents: "目次", coreTitle: "基本方針", coreText: "アカウント登録は不要で、第三者広告やアプリをまたぐ追跡はありません。カメラ画像、選択した写真、画面テキスト、換算入力は端末上で処理され、当社にアップロードされません。",
    sections: [
      { title: "1. 適用範囲と運営者", paragraphs: ["本ポリシーは、ShenZhen LuDeQingYun Information Technology Co., Ltdが運営するInstRate iOSアプリとサポートページに適用されます。外部リンク先の第三者サービスには適用されません。"] },
      { title: "2. 情報の取り扱い", paragraphs: ["選択通貨、金額、表示設定、言語設定、キャッシュされたレートは、換算、オフライン利用、ウィジェットのため端末内に保存されます。", "オンライン更新では必要な通貨コード、通貨ペア、期間のみを送信します。IPアドレス、時刻、技術状態などの標準的なネットワーク情報を配信・安全・障害調査のため一時的に処理することがありますが、広告や追跡には使用しません。", "サポートへメールした場合、返信と問題調査のため、メールアドレス、内容、任意で提供された端末情報や画像を受け取ります。"] },
      { title: "3. 端末権限とローカル処理", bullets: ["カメラ：価格スキャン時のみ使用し、画像と結果は端末上で処理します。", "写真：システムピッカーで選択した画像のみを処理し、ライブラリ全体の閲覧やアップロードはしません。", "位置情報：現地通貨の提案を有効にした場合のみAppleのシステムサービスで国・地域を判定し、正確な位置は当社に送信・保存されません。", "ショートカットと画面テキスト：明示的に渡したテキストを端末上で解析し、保存済みレートで換算します。"] },
      { title: "4. 購入、共有、第三者", paragraphs: ["購入と復元はAppleが処理します。当社はStoreKitから商品と利用権の状態のみを受け取り、完全なカード情報やApple Accountのパスワードは取得しません。", "個人情報を販売せず、広告・分析SDKや横断追跡を使用しません。Appleおよびネットワーク事業者は機能提供に必要な限定情報のみを各社ポリシーに基づき処理します。"] },
      { title: "5. 保存、セキュリティ、削除", bullets: ["端末内の設定とキャッシュは変更、消去、またはアプリ削除まで保持されます。", "カメラ画像、写真、認識テキストは端末上で一時処理され、当社サーバーには保存されません。", "サポート連絡は問題解決と合理的な業務記録期間まで保持します（法令上必要な場合を除く）。", "運用・安全ログは保守、不正防止、障害調査に必要な限定期間後に削除または匿名化します。"] },
      { title: "6. 選択と権利", paragraphs: ["iOS設定で権限を拒否・撤回し、位置提案を無効にし、アプリ削除でローカルデータを消去できます。サポート連絡で提供した個人情報の開示、訂正、削除も依頼できます。"] },
      { title: "7. 子どもと変更", paragraphs: ["本アプリは一般利用者向けで、子どもを対象としておらず、子どもの個人情報を意図的に収集しません。取り扱いが変わる場合、本ページと施行日を更新し、必要に応じて通知します。"] },
      { title: "8. お問い合わせ", paragraphs: ["本ポリシーに関する質問、情報の開示・訂正・削除・同意撤回の依頼は、下記メールへご連絡ください。"] },
    ], operatorLabel: "運営者", emailLabel: "プライバシー窓口",
  }, nav: { support: "サポート", privacy: "プライバシー" },
};

const ko = {
  label: "한국어", htmlLang: "ko", dir: "ltr", appName: "InstRate: Currency Converter", company: companyEnglish,
  support: {
    pageName: "기술 지원", eyebrow: "InstRate · 공식 지원", title: "도움이 필요하신가요?\n저희가 도와드릴게요.", intro: "자주 묻는 질문에서 해결 방법을 찾거나 직접 문의하세요. 보통 영업일 기준 2일 이내에 답변드립니다.", emailAction: "지원팀에 이메일", faqAction: "자주 묻는 질문", emailLabel: "지원 이메일", contactNote: "기기 모델, 시스템 버전 및 문제 화면을 함께 보내 주세요.", faqEyebrow: "자주 묻는 질문", faqTitle: "빠르게 답변 찾기",
    faqs: [["환율은 어떻게 업데이트되나요?", "온라인에서는 최신 환율을 가져오고 오프라인에서는 기기에 마지막으로 저장된 데이터를 사용합니다. 실제 거래 환율은 은행이나 결제 서비스 기준입니다."], ["가격 스캐너가 인식하지 못해요", "카메라 접근을 허용하고 밝은 곳에서 기기를 안정적으로 든 뒤 가격 전체가 프레임 안에 오도록 하세요."], ["자동 인식은 어떻게 사용하나요?", "기준 통화와 대상 통화를 선택한 후 안내에 따라 iOS 단축어를 추가하세요. 화면의 금액을 인식해 환산 결과를 반환합니다."], ["평생 이용권을 복원하려면?", "구매에 사용한 Apple Account로 로그인한 후 Pro 잠금 해제 화면에서 구매 복원을 누르세요. 다시 결제되지 않습니다."]],
    contactEyebrow: "문의하기", contactTitle: "추가 질문이 있나요?", contactText: "질문, 제안 또는 기능 요청을 보내 주세요. 모든 메시지를 확인합니다.",
  },
  privacy: {
    pageName: "개인정보 처리방침", eyebrow: "InstRate · 개인정보", title: "개인정보 처리방침", summary: "이 방침은 InstRate가 환율 변환, 가격 스캐너, 자동 인식 및 관련 기능을 제공할 때 정보를 처리하는 방식을 설명합니다.", effective: "시행일: 2026년 8월 10일", contents: "목차", coreTitle: "핵심 약속", coreText: "계정 가입이 필요 없으며 제3자 광고나 앱 간 추적이 없습니다. 카메라 이미지, 선택한 사진, 화면 텍스트 및 변환 입력은 기기에서 처리되며 당사로 업로드되지 않습니다.",
    sections: [
      { title: "1. 적용 범위 및 운영자", paragraphs: ["본 방침은 ShenZhen LuDeQingYun Information Technology Co., Ltd가 운영하는 InstRate iOS 앱과 지원 페이지에 적용되며 외부 링크의 제3자 서비스에는 적용되지 않습니다."] },
      { title: "2. 정보 처리 방식", paragraphs: ["선택 통화, 금액, 표시 설정, 언어 및 캐시된 환율은 변환, 오프라인 사용 및 위젯 기능을 위해 기기에 저장됩니다.", "온라인 업데이트 시 필요한 통화 코드, 통화쌍 및 기간만 전송합니다. IP 주소, 요청 시간 및 기술 상태는 전송, 보안, 문제 해결을 위해 잠시 처리될 수 있으나 광고나 앱 간 추적에 사용하지 않습니다.", "지원 이메일을 보내면 답변과 문제 해결을 위해 이메일 주소, 내용 및 사용자가 제공한 기기 정보나 스크린샷을 받습니다."] },
      { title: "3. 기기 권한 및 로컬 처리", bullets: ["카메라: 가격 스캐너에서만 사용되며 이미지와 결과는 기기에서 처리됩니다.", "사진: 시스템 선택기에서 직접 선택한 이미지만 처리하며 전체 보관함을 탐색하거나 업로드하지 않습니다.", "위치: 현지 통화 제안을 켠 경우 Apple 시스템 서비스로 국가·지역을 판단하며 정확한 위치를 수신하거나 저장하지 않습니다.", "단축어 및 화면 텍스트: 사용자가 전달한 텍스트를 기기에서 분석하고 저장된 환율로 변환합니다."] },
      { title: "4. 구매, 공유 및 제3자", paragraphs: ["구매와 복원은 Apple이 처리합니다. StoreKit은 상품과 권한 상태만 제공하며 전체 카드 정보나 Apple Account 비밀번호를 받지 않습니다.", "개인정보를 판매하지 않으며 광고·분석 SDK 또는 앱 간 추적을 사용하지 않습니다. Apple과 네트워크 서비스는 기능 제공에 필요한 제한된 정보만 자체 정책에 따라 처리합니다."] },
      { title: "5. 보관, 보안 및 삭제", bullets: ["기기 설정과 캐시는 변경, 삭제 또는 앱 제거 시까지 유지됩니다.", "카메라 이미지, 선택 사진 및 인식 텍스트는 기기에서 일시 처리되며 서버에 저장하지 않습니다.", "지원 기록은 문제 해결과 합리적인 업무 기록 기간까지 보관하며 법적 의무가 있으면 더 오래 보관할 수 있습니다.", "운영·보안 로그는 유지 관리, 악용 방지 및 문제 해결에 필요한 제한된 기간 후 삭제 또는 비식별화됩니다."] },
      { title: "6. 선택과 권리", paragraphs: ["iOS 설정에서 권한을 거부하거나 철회하고, 위치 제안을 끄고, 앱을 삭제해 로컬 데이터를 제거할 수 있습니다. 지원 연락에서 제공한 개인정보의 열람, 수정 또는 삭제를 요청할 수도 있습니다."] },
      { title: "7. 아동 및 방침 변경", paragraphs: ["InstRate는 일반 사용자를 위한 앱이며 아동을 대상으로 하지 않고 아동 개인정보를 고의로 수집하지 않습니다. 처리 방식이 바뀌면 이 페이지와 시행일을 업데이트하고 필요한 경우 알립니다."] },
      { title: "8. 문의", paragraphs: ["본 방침에 관한 질문이나 정보 열람, 수정, 삭제 또는 동의 철회 요청은 아래 개인정보 이메일로 연락해 주세요."] },
    ], operatorLabel: "운영자", emailLabel: "개인정보 이메일",
  }, nav: { support: "기술 지원", privacy: "개인정보 처리방침" },
};

const de = {
  label: "Deutsch", htmlLang: "de", dir: "ltr", appName: "InstRate: Currency Converter", company: companyEnglish,
  support: {
    pageName: "Support", eyebrow: "InstRate · Offizieller Support", title: "Brauchen Sie Hilfe?\nWir sind für Sie da.", intro: "Finden Sie Antworten auf häufige Fragen oder kontaktieren Sie uns direkt. Wir antworten gewöhnlich innerhalb von zwei Werktagen.", emailAction: "Support kontaktieren", faqAction: "FAQs ansehen", emailLabel: "Support-E-Mail", contactNote: "Bitte nennen Sie Gerätemodell und Systemversion und fügen Sie möglichst Screenshots bei.", faqEyebrow: "Häufige Fragen", faqTitle: "Schnell eine Antwort finden",
    faqs: [["Wie werden Wechselkurse aktualisiert?", "Online lädt die App aktuelle Kurse; offline nutzt sie die zuletzt auf dem Gerät gespeicherten Daten. Tatsächliche Transaktionskurse bestimmt Ihre Bank oder Ihr Zahlungsanbieter."], ["Der Preis-Scanner erkennt nichts", "Erlauben Sie den Kamerazugriff, sorgen Sie für gutes Licht, halten Sie das Gerät ruhig und zeigen Sie den vollständigen Preis im Rahmen."], ["Wie nutze ich die automatische Erkennung?", "Wählen Sie Basis- und Zielwährung und fügen Sie den iOS-Kurzbefehl hinzu. Er erkennt Beträge auf dem Bildschirm und gibt Umrechnungen zurück."], ["Wie stelle ich den Dauerzugang wieder her?", "Melden Sie sich mit dem Apple Account des Kaufs an und tippen Sie unter Pro freischalten auf Käufe wiederherstellen. Es erfolgt keine erneute Belastung."]],
    contactEyebrow: "Kontakt", contactTitle: "Noch eine Frage?", contactText: "Senden Sie uns Fragen, Vorschläge oder Funktionswünsche. Wir lesen jede Nachricht.",
  },
  privacy: {
    pageName: "Datenschutzerklärung", eyebrow: "InstRate · Datenschutz", title: "Datenschutzerklärung", summary: "Diese Erklärung beschreibt, wie InstRate Informationen bei Währungsumrechnung, Preis-Scanner, automatischer Erkennung und zugehörigen Funktionen verarbeitet.", effective: "Gültig ab: 10. August 2026", contents: "Inhalt", coreTitle: "Unser Versprechen", coreText: "InstRate benötigt kein Konto, enthält keine Werbung Dritter und verfolgt Sie nicht appübergreifend. Kamerabilder, ausgewählte Fotos, Bildschirmtext und Eingaben werden auf Ihrem Gerät verarbeitet und nicht an uns hochgeladen.",
    sections: [
      { title: "1. Geltungsbereich und Anbieter", paragraphs: ["Diese Erklärung gilt für die iOS-App InstRate und ihre Supportseiten, betrieben von ShenZhen LuDeQingYun Information Technology Co., Ltd. Sie gilt nicht für über externe Links geöffnete Dienste Dritter."] },
      { title: "2. Verarbeitung von Informationen", paragraphs: ["Ausgewählte Währungen, Beträge, Anzeige- und Spracheinstellungen sowie zwischengespeicherte Kurse bleiben für Umrechnung, Offline-Nutzung und Widgets lokal auf dem Gerät.", "Bei Online-Aktualisierungen werden nur erforderliche Währungscodes, Paare und Zeiträume gesendet. Übliche Netzwerkdaten wie IP-Adresse, Zeitpunkt und technischer Status können kurz für Übertragung, Sicherheit und Fehlerbehebung verarbeitet werden, nicht für Werbung oder Tracking.", "Wenn Sie dem Support schreiben, erhalten wir Adresse, Inhalt und freiwillig bereitgestellte Geräteangaben oder Bilder ausschließlich zur Antwort und Problemlösung."] },
      { title: "3. Geräteberechtigungen und lokale Verarbeitung", bullets: ["Kamera: nur für den Preis-Scanner; Bilder und Ergebnisse bleiben auf dem Gerät.", "Fotos: nur von Ihnen über den Systemdialog gewählte Bilder werden verarbeitet; die App durchsucht nicht Ihre gesamte Mediathek und lädt nichts hoch.", "Standort: nur nach Aktivierung lokaler Währungsvorschläge; Apple-Systemdienste bestimmen Land oder Region. Wir erhalten oder speichern keinen genauen Standort.", "Kurzbefehle und Bildschirmtext: ausdrücklich übergebener Text wird lokal analysiert und mit gespeicherten Kursen umgerechnet."] },
      { title: "4. Käufe, Weitergabe und Dritte", paragraphs: ["Käufe und Wiederherstellung verarbeitet Apple. StoreKit liefert nur Produkt- und Berechtigungsstatus; vollständige Kartendaten oder Ihr Apple-Account-Passwort erhalten wir nicht.", "Wir verkaufen keine personenbezogenen Daten, verwenden keine Werbe- oder Analyse-SDKs Dritter und kein appübergreifendes Tracking. Apple und Netzanbieter verarbeiten begrenzte Daten nur soweit für ihre Funktionen nötig."] },
      { title: "5. Aufbewahrung, Sicherheit und Löschung", bullets: ["Lokale Einstellungen und Cache bleiben bis zur Änderung, Löschung oder Deinstallation.", "Kamerabilder, Fotos und erkannter Text werden nur vorübergehend auf dem Gerät verarbeitet und nicht auf unseren Servern gespeichert.", "Supportnachrichten bleiben bis zur Lösung und für einen angemessenen Geschäftszeitraum, soweit keine längere gesetzliche Pflicht besteht.", "Betriebs- und Sicherheitsprotokolle werden nur begrenzt für Wartung, Missbrauchsschutz und Fehlerbehebung gespeichert und danach gelöscht oder anonymisiert."] },
      { title: "6. Ihre Wahlmöglichkeiten und Rechte", paragraphs: ["Sie können Berechtigungen in iOS verweigern oder widerrufen, Standortvorschläge ausschalten, durch Deinstallation lokale Daten löschen und Zugang, Berichtigung oder Löschung der im Support übermittelten Daten verlangen."] },
      { title: "7. Kinder und Änderungen", paragraphs: ["InstRate richtet sich an ein allgemeines Publikum, nicht an Kinder, und sammelt wissentlich keine Daten von Kindern. Bei Änderungen aktualisieren wir diese Seite und das Gültigkeitsdatum und weisen gegebenenfalls darauf hin."] },
      { title: "8. Kontakt", paragraphs: ["Bei Fragen oder Anträgen auf Auskunft, Berichtigung, Löschung oder Widerruf kontaktieren Sie uns über die unten angegebene Datenschutz-E-Mail."] },
    ], operatorLabel: "Anbieter", emailLabel: "Datenschutz-E-Mail",
  }, nav: { support: "Support", privacy: "Datenschutz" },
};

const fr = {
  label: "Français", htmlLang: "fr", dir: "ltr", appName: "InstRate: Currency Converter", company: companyEnglish,
  support: {
    pageName: "Assistance", eyebrow: "InstRate · Assistance officielle", title: "Besoin d’aide ?\nNous sommes là.", intro: "Consultez les réponses aux questions fréquentes ou contactez-nous directement. Nous répondons généralement sous deux jours ouvrés.", emailAction: "Envoyer un e-mail", faqAction: "Voir les questions", emailLabel: "E-mail d’assistance", contactNote: "Indiquez le modèle de l’appareil, la version du système et joignez des captures si possible.", faqEyebrow: "Questions fréquentes", faqTitle: "Trouver rapidement une réponse",
    faqs: [["Comment les taux sont-ils actualisés ?", "En ligne, l’app récupère les taux actuels ; hors ligne, elle utilise les dernières données enregistrées. Les taux réels sont fixés par votre banque ou prestataire de paiement."], ["Le scanner de prix ne reconnaît rien", "Autorisez l’accès à la caméra, utilisez un bon éclairage, tenez l’appareil stable et placez le prix entier dans le cadre."], ["Comment utiliser la reconnaissance automatique ?", "Choisissez les devises de base et cible, puis ajoutez le raccourci iOS indiqué. Il reconnaît les montants à l’écran et renvoie les conversions."], ["Comment restaurer l’achat à vie ?", "Connectez-vous avec le compte Apple utilisé lors de l’achat, ouvrez Débloquer Pro puis touchez Restaurer les achats. Aucun nouveau débit ne sera effectué."]],
    contactEyebrow: "Nous contacter", contactTitle: "Une autre question ?", contactText: "Envoyez-nous vos questions, suggestions ou demandes de fonctionnalité. Nous lisons chaque message.",
  },
  privacy: {
    pageName: "Politique de confidentialité", eyebrow: "InstRate · Confidentialité", title: "Politique de confidentialité", summary: "Cette politique explique comment InstRate traite les informations lors de la conversion, du scanner de prix, de la reconnaissance automatique et des fonctions associées.", effective: "Date d’effet : 10 août 2026", contents: "Sommaire", coreTitle: "Notre engagement", coreText: "InstRate ne nécessite aucun compte, ne contient aucune publicité tierce et ne vous suit pas entre les apps. Les images, photos choisies, textes à l’écran et saisies sont traités sur votre appareil et ne nous sont pas envoyés.",
    sections: [
      { title: "1. Champ d’application et responsable", paragraphs: ["Cette politique s’applique à l’app iOS InstRate et à ses pages d’assistance, exploitées par ShenZhen LuDeQingYun Information Technology Co., Ltd. Elle ne couvre pas les services tiers ouverts par des liens externes."] },
      { title: "2. Traitement des informations", paragraphs: ["Les devises, montants, réglages d’affichage, préférence de langue et taux en cache restent localement sur l’appareil pour la conversion, l’usage hors ligne et le widget.", "Lors d’une mise à jour en ligne, seuls les codes de devise, paires et périodes nécessaires sont envoyés. Des données réseau standard comme l’adresse IP, l’heure et l’état technique peuvent être brièvement traitées pour la transmission, la sécurité et le dépannage, jamais pour la publicité ou le suivi.", "Si vous écrivez au support, nous recevons votre adresse, votre message et les informations d’appareil ou captures que vous fournissez, uniquement pour répondre et résoudre le problème."] },
      { title: "3. Autorisations et traitement local", bullets: ["Caméra : uniquement pour le scanner de prix ; images et résultats sont traités sur l’appareil.", "Photos : seules les images choisies dans le sélecteur système sont traitées ; l’app ne parcourt pas toute la photothèque et ne les envoie pas.", "Localisation : seulement après activation des suggestions de devise locale ; les services système Apple déterminent le pays ou la région. Nous ne recevons ni ne conservons la position précise.", "Raccourcis et texte à l’écran : le texte que vous transmettez volontairement est analysé et converti localement avec les taux en cache."] },
      { title: "4. Achats, partage et tiers", paragraphs: ["Apple traite les achats et leur restauration. StoreKit fournit seulement l’état du produit et du droit d’accès ; nous ne recevons pas vos données bancaires complètes ni le mot de passe du compte Apple.", "Nous ne vendons pas de données personnelles, n’utilisons aucun SDK publicitaire ou analytique tiers et ne faisons aucun suivi inter-apps. Apple et l’infrastructure réseau traitent uniquement les informations limitées nécessaires à leurs fonctions."] },
      { title: "5. Conservation, sécurité et suppression", bullets: ["Les préférences et caches locaux restent jusqu’à leur modification, suppression ou la désinstallation.", "Images de caméra, photos et texte reconnu sont traités temporairement sur l’appareil et ne sont pas conservés sur nos serveurs.", "Les échanges avec le support sont gardés jusqu’à résolution et pendant une durée raisonnable d’archivage, sauf obligation légale contraire.", "Les journaux techniques ou de sécurité sont conservés pour une durée limitée nécessaire à la maintenance, la prévention des abus et le dépannage, puis supprimés ou désidentifiés."] },
      { title: "6. Vos choix et droits", paragraphs: ["Vous pouvez refuser ou retirer les autorisations dans iOS, désactiver les suggestions de localisation, désinstaller l’app pour effacer les données locales et demander l’accès, la rectification ou la suppression des informations fournies au support."] },
      { title: "7. Enfants et mises à jour", paragraphs: ["InstRate s’adresse au grand public, pas aux enfants, et ne collecte pas sciemment leurs données. En cas de changement, nous actualiserons cette page et la date d’effet et fournirons un avis approprié si nécessaire."] },
      { title: "8. Nous contacter", paragraphs: ["Pour toute question ou demande d’accès, de rectification, de suppression ou de retrait du consentement, utilisez l’e-mail de confidentialité ci-dessous."] },
    ], operatorLabel: "Responsable", emailLabel: "E-mail de confidentialité",
  }, nav: { support: "Assistance", privacy: "Confidentialité" },
};

const es = {
  label: "Español", htmlLang: "es", dir: "ltr", appName: "InstRate: Currency Converter", company: companyEnglish,
  support: {
    pageName: "Soporte", eyebrow: "InstRate · Soporte oficial", title: "¿Necesitas ayuda?\nEstamos aquí.", intro: "Consulta respuestas a preguntas frecuentes o contáctanos directamente. Solemos responder en dos días laborables.", emailAction: "Enviar correo", faqAction: "Ver preguntas", emailLabel: "Correo de soporte", contactNote: "Incluye el modelo del dispositivo, la versión del sistema y capturas del problema.", faqEyebrow: "Preguntas frecuentes", faqTitle: "Encuentra una respuesta rápida",
    faqs: [["¿Cómo se actualizan los tipos de cambio?", "Con conexión, la app obtiene los tipos actuales; sin conexión, usa los últimos datos guardados. El tipo real lo determina tu banco o proveedor de pago."], ["El escáner de precios no reconoce el importe", "Permite el acceso a la cámara, usa buena iluminación, mantén el dispositivo estable y coloca el precio completo dentro del marco."], ["¿Cómo uso el reconocimiento automático?", "Elige las monedas base y de destino y añade el Atajo de iOS indicado. Reconocerá importes en pantalla y devolverá las conversiones."], ["¿Cómo restauro la compra de por vida?", "Inicia sesión con la cuenta de Apple usada al comprar, abre Desbloquear Pro y toca Restaurar compras. No se te cobrará de nuevo."]],
    contactEyebrow: "Contacto", contactTitle: "¿Aún tienes dudas?", contactText: "Envíanos preguntas, sugerencias o solicitudes de funciones. Leemos todos los mensajes.",
  },
  privacy: {
    pageName: "Política de privacidad", eyebrow: "InstRate · Privacidad", title: "Política de privacidad", summary: "Esta política explica cómo InstRate trata la información al ofrecer conversión de divisas, escáner de precios, reconocimiento automático y funciones relacionadas.", effective: "Fecha de entrada en vigor: 10 de agosto de 2026", contents: "Contenido", coreTitle: "Nuestro compromiso", coreText: "InstRate no requiere cuenta, no incluye publicidad de terceros ni te rastrea entre apps. Las imágenes, fotos elegidas, texto de pantalla y entradas de conversión se procesan en tu dispositivo y no se nos envían.",
    sections: [
      { title: "1. Ámbito y responsable", paragraphs: ["Esta política se aplica a la app iOS InstRate y sus páginas de soporte, operadas por ShenZhen LuDeQingYun Information Technology Co., Ltd. No cubre servicios de terceros abiertos mediante enlaces externos."] },
      { title: "2. Cómo tratamos la información", paragraphs: ["Las monedas, importes, ajustes de pantalla, idioma y tipos en caché se guardan localmente para la conversión, el uso sin conexión y el widget.", "Al actualizar en línea solo se envían los códigos, pares y periodos necesarios. Datos de red estándar como IP, hora y estado técnico pueden procesarse brevemente para transmisión, seguridad y resolución de fallos; no se usan para publicidad ni rastreo.", "Si escribes a soporte, recibimos tu dirección, mensaje y los datos del dispositivo o capturas que decidas aportar, únicamente para responder y resolver el problema."] },
      { title: "3. Permisos y procesamiento local", bullets: ["Cámara: solo para el escáner de precios; imágenes y resultados se procesan en el dispositivo.", "Fotos: solo se procesan imágenes elegidas en el selector del sistema; la app no explora toda la fototeca ni las sube.", "Ubicación: solo al activar sugerencias de moneda local; los servicios de Apple determinan el país o región. No recibimos ni guardamos tu ubicación precisa.", "Atajos y texto de pantalla: el texto que compartes expresamente se analiza y convierte localmente con tipos guardados."] },
      { title: "4. Compras, divulgación y terceros", paragraphs: ["Apple procesa las compras y restauraciones. StoreKit solo facilita el estado del producto y derecho; no recibimos datos completos de tarjeta ni la contraseña de tu cuenta de Apple.", "No vendemos datos personales, no usamos SDK publicitarios o analíticos de terceros ni rastreamos entre apps. Apple y la infraestructura de red procesan información limitada solo cuando es necesaria para su función."] },
      { title: "5. Conservación, seguridad y eliminación", bullets: ["Las preferencias y cachés locales permanecen hasta que las cambias, borras o desinstalas la app.", "Las imágenes, fotos y texto reconocido se procesan temporalmente en el dispositivo y no se guardan en nuestros servidores.", "Los mensajes de soporte se conservan hasta resolver el asunto y durante un periodo comercial razonable, salvo obligación legal.", "Los registros operativos o de seguridad se mantienen solo el tiempo limitado necesario para mantenimiento, prevención de abusos y diagnóstico, y después se eliminan o desidentifican."] },
      { title: "6. Tus opciones y derechos", paragraphs: ["Puedes rechazar o retirar permisos en Ajustes de iOS, desactivar sugerencias de ubicación, desinstalar la app para borrar datos locales y solicitar acceso, corrección o eliminación de los datos aportados al soporte."] },
      { title: "7. Menores y cambios", paragraphs: ["InstRate es para público general, no está dirigida a menores y no recopila conscientemente sus datos. Si cambian nuestras prácticas, actualizaremos esta página y su fecha y avisaremos cuando corresponda."] },
      { title: "8. Contacto", paragraphs: ["Para preguntas o solicitudes de acceso, corrección, eliminación o retirada del consentimiento, escribe al correo de privacidad indicado abajo."] },
    ], operatorLabel: "Responsable", emailLabel: "Correo de privacidad",
  }, nav: { support: "Soporte", privacy: "Privacidad" },
};

const it = {
  label: "Italiano", htmlLang: "it", dir: "ltr", appName: "InstRate: Currency Converter", company: companyEnglish,
  support: {
    pageName: "Assistenza", eyebrow: "InstRate · Assistenza ufficiale", title: "Serve aiuto?\nSiamo qui.", intro: "Trova risposte alle domande frequenti o contattaci direttamente. Di solito rispondiamo entro due giorni lavorativi.", emailAction: "Invia un’e-mail", faqAction: "Consulta le FAQ", emailLabel: "E-mail assistenza", contactNote: "Indica modello del dispositivo, versione del sistema e allega schermate del problema.", faqEyebrow: "Domande frequenti", faqTitle: "Trova subito una risposta",
    faqs: [["Come vengono aggiornati i tassi?", "Online l’app scarica i tassi correnti; offline usa gli ultimi dati salvati. I tassi effettivi sono stabiliti dalla banca o dal fornitore di pagamento."], ["Lo scanner prezzi non riconosce l’importo", "Consenti l’accesso alla fotocamera, usa una buona illuminazione, tieni fermo il dispositivo e inquadra l’intero prezzo."], ["Come uso il riconoscimento automatico?", "Scegli valuta di base e destinazione, poi aggiungi il Comando Rapido iOS indicato. Riconoscerà gli importi sullo schermo e mostrerà le conversioni."], ["Come ripristino l’acquisto a vita?", "Accedi con l’Apple Account usato per l’acquisto, apri Sblocca Pro e tocca Ripristina acquisti. Non verrà effettuato un nuovo addebito."]],
    contactEyebrow: "Contatti", contactTitle: "Hai ancora domande?", contactText: "Inviaci domande, suggerimenti o richieste di funzioni. Leggiamo ogni messaggio.",
  },
  privacy: {
    pageName: "Informativa sulla privacy", eyebrow: "InstRate · Privacy", title: "Informativa sulla privacy", summary: "Questa informativa descrive come InstRate tratta le informazioni durante conversione, scanner prezzi, riconoscimento automatico e funzioni correlate.", effective: "Data di entrata in vigore: 10 agosto 2026", contents: "Indice", coreTitle: "Il nostro impegno", coreText: "InstRate non richiede un account, non contiene pubblicità di terzi e non effettua tracciamento tra app. Immagini, foto scelte, testo sullo schermo e dati di conversione sono elaborati sul dispositivo e non ci vengono caricati.",
    sections: [
      { title: "1. Ambito e titolare", paragraphs: ["L’informativa si applica all’app iOS InstRate e alle sue pagine di assistenza, gestite da ShenZhen LuDeQingYun Information Technology Co., Ltd. Non copre servizi terzi aperti da link esterni."] },
      { title: "2. Trattamento delle informazioni", paragraphs: ["Valute, importi, impostazioni, lingua e tassi in cache restano sul dispositivo per conversione, uso offline e widget.", "Negli aggiornamenti online vengono inviati solo codici valuta, coppie e periodi necessari. Dati di rete standard come IP, ora e stato tecnico possono essere trattati brevemente per trasmissione, sicurezza e diagnosi, non per pubblicità o tracciamento.", "Se contatti l’assistenza riceviamo indirizzo, messaggio e dati del dispositivo o schermate che scegli di inviare, solo per rispondere e risolvere il problema."] },
      { title: "3. Autorizzazioni e trattamento locale", bullets: ["Fotocamera: solo per lo scanner prezzi; immagini e risultati sono elaborati sul dispositivo.", "Foto: vengono elaborate solo immagini scelte nel selettore di sistema; l’app non sfoglia l’intera libreria né carica immagini.", "Posizione: solo dopo aver attivato i suggerimenti della valuta locale; i servizi Apple determinano paese o regione. Non riceviamo né conserviamo la posizione precisa.", "Comandi Rapidi e testo: il testo inviato volontariamente viene analizzato e convertito localmente con tassi salvati."] },
      { title: "4. Acquisti, condivisione e terzi", paragraphs: ["Apple gestisce acquisti e ripristini. StoreKit fornisce solo stato del prodotto e diritto; non riceviamo dati completi della carta o password dell’Apple Account.", "Non vendiamo dati personali, non usiamo SDK pubblicitari o analitici di terzi e non tracciamo tra app. Apple e l’infrastruttura di rete trattano dati limitati solo quando necessari alle loro funzioni."] },
      { title: "5. Conservazione, sicurezza ed eliminazione", bullets: ["Preferenze e cache locali restano finché non vengono modificate o eliminate o finché l’app non viene disinstallata.", "Immagini, foto e testo riconosciuto sono elaborati temporaneamente sul dispositivo e non conservati sui nostri server.", "Le comunicazioni di assistenza restano fino alla risoluzione e per un ragionevole periodo amministrativo, salvo obblighi di legge.", "I registri tecnici o di sicurezza restano solo per il periodo limitato necessario a manutenzione, prevenzione abusi e diagnosi, poi sono eliminati o de-identificati."] },
      { title: "6. Scelte e diritti", paragraphs: ["Puoi negare o revocare autorizzazioni nelle impostazioni iOS, disattivare i suggerimenti di posizione, disinstallare l’app per eliminare dati locali e chiedere accesso, rettifica o cancellazione dei dati forniti all’assistenza."] },
      { title: "7. Minori e modifiche", paragraphs: ["InstRate è per un pubblico generale, non è rivolta ai minori e non raccoglie consapevolmente i loro dati. Se cambiano le pratiche, aggiorneremo questa pagina e la data e forniremo un avviso quando opportuno."] },
      { title: "8. Contatti", paragraphs: ["Per domande o richieste di accesso, rettifica, cancellazione o revoca del consenso, usa l’e-mail privacy indicata sotto."] },
    ], operatorLabel: "Titolare", emailLabel: "E-mail privacy",
  }, nav: { support: "Assistenza", privacy: "Privacy" },
};

const pt = {
  label: "Português", htmlLang: "pt", dir: "ltr", appName: "InstRate: Currency Converter", company: companyEnglish,
  support: {
    pageName: "Suporte", eyebrow: "InstRate · Suporte oficial", title: "Precisa de ajuda?\nEstamos aqui.", intro: "Encontre respostas para perguntas frequentes ou fale connosco. Normalmente respondemos em até dois dias úteis.", emailAction: "Enviar e-mail", faqAction: "Ver perguntas", emailLabel: "E-mail de suporte", contactNote: "Inclua o modelo do dispositivo, a versão do sistema e capturas do problema.", faqEyebrow: "Perguntas frequentes", faqTitle: "Encontre uma resposta rápida",
    faqs: [["Como são atualizadas as taxas?", "Online, a app obtém as taxas atuais; offline, usa os últimos dados guardados. As taxas reais são definidas pelo banco ou serviço de pagamento."], ["O leitor de preços não reconhece o valor", "Autorize a câmara, use boa iluminação, mantenha o dispositivo estável e enquadre o preço completo."], ["Como uso o reconhecimento automático?", "Escolha as moedas base e de destino e adicione o Atalho do iOS indicado. Ele reconhece valores no ecrã e devolve conversões."], ["Como restauro a compra vitalícia?", "Inicie sessão com a Conta Apple usada na compra, abra Desbloquear Pro e toque em Restaurar compras. Não haverá nova cobrança."]],
    contactEyebrow: "Contacte-nos", contactTitle: "Ainda tem dúvidas?", contactText: "Envie perguntas, sugestões ou pedidos de funcionalidades. Lemos todas as mensagens.",
  },
  privacy: {
    pageName: "Política de privacidade", eyebrow: "InstRate · Privacidade", title: "Política de privacidade", summary: "Esta política explica como o InstRate trata informações ao oferecer conversão, leitor de preços, reconhecimento automático e funcionalidades relacionadas.", effective: "Data de vigência: 10 de agosto de 2026", contents: "Conteúdo", coreTitle: "O nosso compromisso", coreText: "O InstRate não exige conta, não contém publicidade de terceiros e não o rastreia entre apps. Imagens, fotos escolhidas, texto no ecrã e entradas de conversão são processados no dispositivo e não nos são enviados.",
    sections: [
      { title: "1. Âmbito e responsável", paragraphs: ["Esta política aplica-se à app iOS InstRate e às suas páginas de suporte, operadas por ShenZhen LuDeQingYun Information Technology Co., Ltd. Não abrange serviços de terceiros abertos por ligações externas."] },
      { title: "2. Tratamento de informações", paragraphs: ["Moedas, valores, definições de apresentação, idioma e taxas em cache ficam localmente no dispositivo para conversão, uso offline e widget.", "Ao atualizar online são enviados apenas códigos, pares e períodos necessários. Dados de rede comuns, como IP, hora e estado técnico, podem ser processados brevemente para transmissão, segurança e resolução de problemas, nunca para publicidade ou rastreio.", "Se enviar um e-mail ao suporte, recebemos o endereço, a mensagem e dados do dispositivo ou capturas que decidir fornecer, apenas para responder e resolver o problema."] },
      { title: "3. Permissões e processamento local", bullets: ["Câmara: apenas para o leitor de preços; imagens e resultados são processados no dispositivo.", "Fotos: apenas imagens escolhidas no seletor do sistema são processadas; a app não percorre toda a biblioteca nem envia fotos.", "Localização: apenas após ativar sugestões de moeda local; serviços Apple determinam o país ou região. Não recebemos nem guardamos a localização exata.", "Atalhos e texto no ecrã: o texto enviado deliberadamente é analisado e convertido localmente com taxas guardadas."] },
      { title: "4. Compras, partilha e terceiros", paragraphs: ["A Apple trata compras e restauros. O StoreKit fornece apenas o estado do produto e direito; não recebemos dados completos do cartão nem a palavra-passe da Conta Apple.", "Não vendemos dados pessoais, não usamos SDKs publicitários ou analíticos de terceiros e não fazemos rastreio entre apps. A Apple e a infraestrutura de rede tratam dados limitados apenas quando necessários às suas funções."] },
      { title: "5. Conservação, segurança e eliminação", bullets: ["Preferências e cache locais ficam até serem alterados, apagados ou a app ser desinstalada.", "Imagens, fotos e texto reconhecido são processados temporariamente no dispositivo e não guardados nos nossos servidores.", "Mensagens de suporte ficam até à resolução e por um período comercial razoável, salvo obrigação legal.", "Registos técnicos ou de segurança ficam apenas pelo período limitado necessário à manutenção, prevenção de abusos e diagnóstico, sendo depois eliminados ou desidentificados."] },
      { title: "6. Opções e direitos", paragraphs: ["Pode recusar ou retirar permissões nas Definições do iOS, desativar sugestões de localização, desinstalar a app para remover dados locais e pedir acesso, correção ou eliminação dos dados fornecidos ao suporte."] },
      { title: "7. Crianças e alterações", paragraphs: ["O InstRate destina-se ao público geral, não a crianças, e não recolhe conscientemente dados de crianças. Se as práticas mudarem, atualizaremos esta página e a data e daremos aviso quando adequado."] },
      { title: "8. Contacto", paragraphs: ["Para questões ou pedidos de acesso, correção, eliminação ou retirada de consentimento, use o e-mail de privacidade abaixo."] },
    ], operatorLabel: "Responsável", emailLabel: "E-mail de privacidade",
  }, nav: { support: "Suporte", privacy: "Privacidade" },
};

const ru = {
  label: "Русский", htmlLang: "ru", dir: "ltr", appName: "InstRate: Currency Converter", company: companyEnglish,
  support: {
    pageName: "Поддержка", eyebrow: "InstRate · Официальная поддержка", title: "Нужна помощь?\nМы рядом.", intro: "Найдите ответ в частых вопросах или свяжитесь с нами. Обычно мы отвечаем в течение двух рабочих дней.", emailAction: "Написать в поддержку", faqAction: "Частые вопросы", emailLabel: "Почта поддержки", contactNote: "Укажите модель устройства, версию системы и приложите снимки проблемы.", faqEyebrow: "Частые вопросы", faqTitle: "Быстрый ответ",
    faqs: [["Как обновляются курсы?", "При подключении приложение получает актуальные курсы, а без сети использует последние сохранённые данные. Фактический курс определяет банк или платёжный сервис."], ["Сканер цен не распознаёт сумму", "Разрешите доступ к камере, обеспечьте хорошее освещение, держите устройство неподвижно и поместите всю цену в рамку."], ["Как пользоваться автораспознаванием?", "Выберите базовую и целевую валюты и добавьте указанную Команду iOS. Она распознает суммы на экране и вернёт результат конвертации."], ["Как восстановить бессрочную покупку?", "Войдите с Apple Account, использованной для покупки, откройте Разблокировать Pro и нажмите Восстановить покупки. Повторного списания не будет."]],
    contactEyebrow: "Связаться", contactTitle: "Остались вопросы?", contactText: "Отправьте вопрос, предложение или запрос функции. Мы читаем каждое сообщение.",
  },
  privacy: {
    pageName: "Политика конфиденциальности", eyebrow: "InstRate · Конфиденциальность", title: "Политика конфиденциальности", summary: "Здесь описано, как InstRate обрабатывает информацию при конвертации валют, сканировании цен, автораспознавании и связанных функциях.", effective: "Дата вступления в силу: 10 августа 2026 г.", contents: "Содержание", coreTitle: "Наше обязательство", coreText: "InstRate не требует учётной записи, не содержит сторонней рекламы и не отслеживает вас между приложениями. Камера, выбранные фото, текст экрана и ввод конвертации обрабатываются на устройстве и не загружаются к нам.",
    sections: [
      { title: "1. Область действия и оператор", paragraphs: ["Политика относится к iOS-приложению InstRate и страницам поддержки, которыми управляет ShenZhen LuDeQingYun Information Technology Co., Ltd. Она не распространяется на сторонние сервисы по внешним ссылкам."] },
      { title: "2. Обработка информации", paragraphs: ["Выбранные валюты, суммы, настройки отображения, язык и кэш курсов хранятся локально для конвертации, офлайн-режима и виджета.", "При обновлении отправляются только нужные коды валют, пары и интервалы. Стандартные сетевые данные, включая IP, время и техническое состояние, могут кратко обрабатываться для передачи, безопасности и диагностики, но не для рекламы или отслеживания.", "При обращении в поддержку мы получаем адрес, текст и добровольно предоставленные сведения об устройстве или снимки только для ответа и решения проблемы."] },
      { title: "3. Разрешения и локальная обработка", bullets: ["Камера: только для сканера цен; изображения и результаты обрабатываются на устройстве.", "Фото: обрабатываются только выбранные через системное окно изображения; приложение не просматривает всю медиатеку и не загружает фото.", "Геопозиция: только после включения подсказок местной валюты; системные службы Apple определяют страну или регион. Точное местоположение мы не получаем и не сохраняем.", "Команды и экранный текст: переданный вами текст анализируется и конвертируется локально с сохранёнными курсами."] },
      { title: "4. Покупки, передача и третьи лица", paragraphs: ["Покупки и восстановление обрабатывает Apple. StoreKit передаёт только статус продукта и права; полные данные карты и пароль Apple Account мы не получаем.", "Мы не продаём персональные данные, не используем сторонние рекламные или аналитические SDK и межпрограммное отслеживание. Apple и сетевая инфраструктура обрабатывают ограниченные данные лишь для своих функций."] },
      { title: "5. Хранение, безопасность и удаление", bullets: ["Локальные настройки и кэш остаются до изменения, очистки или удаления приложения.", "Кадры камеры, фото и распознанный текст временно обрабатываются на устройстве и не хранятся на наших серверах.", "Переписка поддержки хранится до решения вопроса и разумного срока делового учёта, если закон не требует иного.", "Технические журналы хранятся ограниченное время для обслуживания, защиты от злоупотреблений и диагностики, затем удаляются или обезличиваются."] },
      { title: "6. Ваш выбор и права", paragraphs: ["Вы можете запретить или отозвать разрешения в iOS, отключить подсказки по местоположению, удалить приложение для удаления локальных данных и запросить доступ, исправление или удаление сведений, переданных поддержке."] },
      { title: "7. Дети и изменения", paragraphs: ["InstRate предназначен для широкой аудитории, не ориентирован на детей и сознательно не собирает их данные. При изменениях мы обновим страницу и дату и при необходимости разместим уведомление."] },
      { title: "8. Контакты", paragraphs: ["По вопросам политики или запросам доступа, исправления, удаления или отзыва согласия напишите на адрес конфиденциальности ниже."] },
    ], operatorLabel: "Оператор", emailLabel: "Почта по вопросам конфиденциальности",
  }, nav: { support: "Поддержка", privacy: "Конфиденциальность" },
};

const ar = {
  label: "العربية", htmlLang: "ar", dir: "rtl", appName: "InstRate: Currency Converter", company: companyEnglish,
  support: {
    pageName: "الدعم الفني", eyebrow: "InstRate · الدعم الرسمي", title: "هل تحتاج إلى مساعدة؟\nنحن هنا.", intro: "اعثر على إجابات للأسئلة الشائعة أو تواصل معنا مباشرة. نرد عادةً خلال يومي عمل.", emailAction: "مراسلة الدعم", faqAction: "عرض الأسئلة الشائعة", emailLabel: "بريد الدعم", contactNote: "يرجى ذكر طراز الجهاز وإصدار النظام وإرفاق لقطات للمشكلة.", faqEyebrow: "الأسئلة الشائعة", faqTitle: "اعثر على إجابة سريعة",
    faqs: [["كيف يتم تحديث أسعار الصرف؟", "عند الاتصال يجلب التطبيق الأسعار الحالية، وفي وضع عدم الاتصال يستخدم آخر بيانات محفوظة. يحدد البنك أو مزود الدفع سعر المعاملة الفعلي."], ["ماسح الأسعار لا يتعرّف على السعر", "اسمح بالوصول إلى الكاميرا، واستخدم إضاءة جيدة، وثبّت الجهاز وضع السعر كاملًا داخل الإطار."], ["كيف أستخدم التعرّف التلقائي؟", "اختر العملة الأساسية والمستهدفة ثم أضف اختصار iOS الموضح. سيتعرّف على المبالغ على الشاشة ويعرض التحويلات."], ["كيف أستعيد الشراء الدائم؟", "سجّل الدخول بحساب Apple المستخدم للشراء، وافتح إلغاء قفل Pro ثم اضغط استعادة المشتريات. لن يتم تحصيل رسوم مرة أخرى."]],
    contactEyebrow: "تواصل معنا", contactTitle: "هل لديك سؤال آخر؟", contactText: "أرسل سؤالًا أو اقتراحًا أو طلب ميزة. نقرأ كل رسالة.",
  },
  privacy: {
    pageName: "سياسة الخصوصية", eyebrow: "InstRate · الخصوصية", title: "سياسة الخصوصية", summary: "توضح هذه السياسة كيفية تعامل InstRate مع المعلومات عند تقديم تحويل العملات وماسح الأسعار والتعرّف التلقائي والميزات المرتبطة.", effective: "تاريخ السريان: 10 أغسطس 2026", contents: "المحتويات", coreTitle: "التزامنا الأساسي", coreText: "لا يتطلب InstRate حسابًا، ولا يحتوي على إعلانات خارجية، ولا يتعقبك بين التطبيقات. تتم معالجة صور الكاميرا والصور المختارة ونص الشاشة ومدخلات التحويل على جهازك ولا تُرفع إلينا.",
    sections: [
      { title: "1. النطاق والجهة المشغلة", paragraphs: ["تنطبق السياسة على تطبيق InstRate لنظام iOS وصفحات الدعم التي تديرها ShenZhen LuDeQingYun Information Technology Co., Ltd، ولا تشمل خدمات الجهات الخارجية المفتوحة عبر روابط خارجية."] },
      { title: "2. كيفية معالجة المعلومات", paragraphs: ["تُحفظ العملات والمبالغ وإعدادات العرض واللغة والأسعار المخزنة محليًا للتحويل والعمل دون اتصال وأداة الشاشة.", "عند التحديث عبر الإنترنت تُرسل فقط رموز العملات والأزواج والفترات المطلوبة. قد تُعالج مؤقتًا بيانات الشبكة المعتادة مثل عنوان IP ووقت الطلب والحالة التقنية للنقل والأمان وحل الأعطال، ولا تستخدم للإعلانات أو التتبع.", "إذا راسلت الدعم نستلم عنوانك ورسالتك وأي معلومات جهاز أو لقطات تختار تقديمها للرد وحل المشكلة فقط."] },
      { title: "3. أذونات الجهاز والمعالجة المحلية", bullets: ["الكاميرا: تستخدم فقط في ماسح الأسعار، وتُعالج الصور والنتائج على الجهاز.", "الصور: تُعالج فقط الصور التي تختارها عبر منتقي النظام؛ لا يتصفح التطبيق مكتبتك كاملة ولا يرفع الصور.", "الموقع: يستخدم فقط بعد تفعيل اقتراح العملة المحلية؛ تحدد خدمات Apple البلد أو المنطقة، ولا نستلم أو نخزن الموقع الدقيق.", "الاختصارات ونص الشاشة: يُحلل النص الذي تمرره عمدًا ويُحوّل محليًا باستخدام الأسعار المحفوظة."] },
      { title: "4. المشتريات والمشاركة والجهات الخارجية", paragraphs: ["تعالج Apple عمليات الشراء والاستعادة. يزوّد StoreKit التطبيق بحالة المنتج والاستحقاق فقط؛ ولا نستلم تفاصيل البطاقة الكاملة أو كلمة مرور حساب Apple.", "لا نبيع المعلومات الشخصية، ولا نستخدم حزم إعلانات أو تحليلات خارجية، ولا نتتبع بين التطبيقات. تعالج Apple والبنية الشبكية معلومات محدودة فقط عند الحاجة إلى وظائفها."] },
      { title: "5. الاحتفاظ والأمان والحذف", bullets: ["تبقى التفضيلات والذاكرة المؤقتة المحلية حتى تغييرها أو مسحها أو إزالة التطبيق.", "تُعالج صور الكاميرا والصور والنص مؤقتًا على الجهاز ولا تُحفظ على خوادمنا.", "تُحفظ مراسلات الدعم حتى حل المشكلة ولمدة سجلات عمل معقولة ما لم يفرض القانون مدة أطول.", "تُحفظ سجلات التشغيل أو الأمان مدة محدودة للصيانة ومنع الإساءة وحل الأعطال، ثم تُحذف أو تُزال هويتها."] },
      { title: "6. خياراتك وحقوقك", paragraphs: ["يمكنك رفض الأذونات أو سحبها من إعدادات iOS، وتعطيل اقتراحات الموقع، وحذف التطبيق لإزالة البيانات المحلية، وطلب الوصول إلى المعلومات المقدمة للدعم أو تصحيحها أو حذفها."] },
      { title: "7. الأطفال وتغييرات السياسة", paragraphs: ["InstRate موجه للجمهور العام وليس للأطفال، ولا نجمع عمدًا معلومات الأطفال. إذا تغيرت ممارساتنا فسنحدّث هذه الصفحة وتاريخ السريان ونقدم إشعارًا مناسبًا عند الحاجة."] },
      { title: "8. تواصل معنا", paragraphs: ["للأسئلة أو طلبات الوصول أو التصحيح أو الحذف أو سحب الموافقة، استخدم بريد الخصوصية أدناه."] },
    ], operatorLabel: "الجهة المشغلة", emailLabel: "بريد الخصوصية",
  }, nav: { support: "الدعم", privacy: "الخصوصية" },
};

const th = {
  label: "ไทย", htmlLang: "th", dir: "ltr", appName: "InstRate: Currency Converter", company: companyEnglish,
  support: {
    pageName: "ฝ่ายสนับสนุน", eyebrow: "InstRate · ฝ่ายสนับสนุนอย่างเป็นทางการ", title: "ต้องการความช่วยเหลือ?\nเราพร้อมช่วยคุณ", intro: "ดูคำตอบสำหรับคำถามที่พบบ่อยหรือติดต่อเราโดยตรง โดยปกติเราตอบภายในสองวันทำการ", emailAction: "อีเมลหาฝ่ายสนับสนุน", faqAction: "ดูคำถามที่พบบ่อย", emailLabel: "อีเมลฝ่ายสนับสนุน", contactNote: "โปรดระบุรุ่นอุปกรณ์ เวอร์ชันระบบ และแนบภาพหน้าจอของปัญหา", faqEyebrow: "คำถามที่พบบ่อย", faqTitle: "ค้นหาคำตอบอย่างรวดเร็ว",
    faqs: [["อัตราแลกเปลี่ยนอัปเดตอย่างไร?", "เมื่อออนไลน์ แอปจะดึงอัตราปัจจุบัน และเมื่อออฟไลน์จะใช้ข้อมูลล่าสุดที่บันทึกไว้ อัตราจริงกำหนดโดยธนาคารหรือผู้ให้บริการชำระเงิน"], ["เครื่องสแกนราคาอ่านราคาไม่ได้", "อนุญาตการเข้าถึงกล้อง ใช้แสงที่เพียงพอ ถืออุปกรณ์ให้นิ่ง และให้ราคาอยู่ในกรอบครบถ้วน"], ["ใช้การรู้จำอัตโนมัติอย่างไร?", "เลือกสกุลเงินต้นทางและปลายทาง แล้วเพิ่มคำสั่งลัด iOS ตามคำแนะนำ ระบบจะอ่านจำนวนเงินบนหน้าจอและแสดงผลแปลง"], ["กู้คืนการซื้อแบบถาวรอย่างไร?", "ลงชื่อเข้าใช้ด้วยบัญชี Apple ที่ใช้ซื้อ เปิดปลดล็อก Pro แล้วแตะกู้คืนการซื้อ จะไม่มีการเรียกเก็บซ้ำ"]],
    contactEyebrow: "ติดต่อเรา", contactTitle: "ยังมีคำถาม?", contactText: "ส่งคำถาม ข้อเสนอแนะ หรือคำขอฟีเจอร์มาได้ เราอ่านทุกข้อความ",
  },
  privacy: {
    pageName: "นโยบายความเป็นส่วนตัว", eyebrow: "InstRate · ความเป็นส่วนตัว", title: "นโยบายความเป็นส่วนตัว", summary: "นโยบายนี้อธิบายวิธีที่ InstRate จัดการข้อมูลเมื่อให้บริการแปลงสกุลเงิน สแกนราคา รู้จำอัตโนมัติ และฟีเจอร์ที่เกี่ยวข้อง", effective: "มีผลตั้งแต่: 10 สิงหาคม 2026", contents: "สารบัญ", coreTitle: "คำมั่นหลักของเรา", coreText: "InstRate ไม่ต้องสร้างบัญชี ไม่มีโฆษณาจากบุคคลที่สาม และไม่ติดตามข้ามแอป ภาพจากกล้อง รูปที่เลือก ข้อความบนหน้าจอ และข้อมูลแปลงจะประมวลผลบนอุปกรณ์และไม่อัปโหลดให้เรา",
    sections: [
      { title: "1. ขอบเขตและผู้ให้บริการ", paragraphs: ["นโยบายนี้ใช้กับแอป InstRate บน iOS และหน้าฝ่ายสนับสนุนที่ดำเนินการโดย ShenZhen LuDeQingYun Information Technology Co., Ltd ไม่ครอบคลุมบริการภายนอกที่เปิดผ่านลิงก์"] },
      { title: "2. วิธีจัดการข้อมูล", paragraphs: ["สกุลเงิน จำนวนเงิน การตั้งค่าการแสดงผล ภาษา และอัตราที่แคชไว้จะเก็บในอุปกรณ์เพื่อการแปลง การใช้ออฟไลน์ และวิดเจ็ต", "เมื่ออัปเดตออนไลน์ แอปส่งเฉพาะรหัสสกุลเงิน คู่เงิน และช่วงเวลาที่จำเป็น ข้อมูลเครือข่ายทั่วไป เช่น IP เวลา และสถานะทางเทคนิค อาจประมวลผลชั่วคราวเพื่อการส่งข้อมูล ความปลอดภัย และแก้ปัญหา ไม่ใช้เพื่อโฆษณาหรือติดตาม", "หากส่งอีเมลถึงฝ่ายสนับสนุน เราจะได้รับที่อยู่ ข้อความ และข้อมูลอุปกรณ์หรือภาพที่คุณเลือกส่ง เพื่อการตอบและแก้ปัญหาเท่านั้น"] },
      { title: "3. สิทธิ์อุปกรณ์และการประมวลผลในเครื่อง", bullets: ["กล้อง: ใช้เฉพาะเครื่องสแกนราคา ภาพและผลลัพธ์ประมวลผลบนอุปกรณ์", "รูปภาพ: ประมวลผลเฉพาะรูปที่คุณเลือกผ่านตัวเลือกระบบ แอปไม่เรียกดูคลังทั้งหมดและไม่อัปโหลดรูป", "ตำแหน่ง: ใช้เมื่อเปิดคำแนะนำสกุลเงินท้องถิ่นเท่านั้น บริการระบบ Apple ระบุประเทศหรือภูมิภาค เราไม่รับหรือเก็บตำแหน่งที่แม่นยำ", "คำสั่งลัดและข้อความบนหน้าจอ: ข้อความที่คุณส่งโดยตั้งใจจะวิเคราะห์และแปลงบนอุปกรณ์ด้วยอัตราที่บันทึกไว้"] },
      { title: "4. การซื้อ การแบ่งปัน และบุคคลที่สาม", paragraphs: ["Apple ประมวลผลการซื้อและกู้คืน StoreKit ให้เพียงสถานะสินค้าและสิทธิ์ เราไม่ได้รับรายละเอียดบัตรทั้งหมดหรือรหัสผ่านบัญชี Apple", "เราไม่ขายข้อมูลส่วนบุคคล ไม่ใช้ SDK โฆษณาหรือวิเคราะห์จากภายนอก และไม่ติดตามข้ามแอป Apple และโครงสร้างเครือข่ายประมวลผลข้อมูลจำกัดเฉพาะที่จำเป็นต่อฟังก์ชัน"] },
      { title: "5. การเก็บรักษา ความปลอดภัย และการลบ", bullets: ["ค่ากำหนดและแคชในเครื่องจะอยู่จนกว่าคุณจะเปลี่ยน ล้าง หรือลบแอป", "ภาพจากกล้อง รูป และข้อความที่รู้จำจะประมวลผลชั่วคราวบนอุปกรณ์และไม่เก็บบนเซิร์ฟเวอร์", "การติดต่อฝ่ายสนับสนุนเก็บจนแก้ปัญหาเสร็จและตามระยะบันทึกธุรกิจที่เหมาะสม เว้นแต่กฎหมายกำหนด", "บันทึกการทำงานหรือความปลอดภัยเก็บช่วงจำกัดเพื่อบำรุงรักษา ป้องกันการใช้ผิด และแก้ปัญหา แล้วลบหรือทำให้ไม่ระบุตัวตน"] },
      { title: "6. ทางเลือกและสิทธิ์ของคุณ", paragraphs: ["คุณปฏิเสธหรือถอนสิทธิ์ในตั้งค่า iOS ปิดคำแนะนำตำแหน่ง ลบแอปเพื่อลบข้อมูลในเครื่อง และขอเข้าถึง แก้ไข หรือลบข้อมูลที่ให้ฝ่ายสนับสนุนได้"] },
      { title: "7. เด็กและการเปลี่ยนแปลง", paragraphs: ["InstRate มีไว้สำหรับผู้ใช้ทั่วไป ไม่ได้มุ่งเป้าเด็ก และเราไม่ตั้งใจเก็บข้อมูลเด็ก หากแนวทางเปลี่ยน เราจะอัปเดตหน้าและวันที่นี้ และแจ้งเมื่อเหมาะสม"] },
      { title: "8. ติดต่อเรา", paragraphs: ["หากมีคำถามหรือคำขอเข้าถึง แก้ไข ลบ หรือถอนความยินยอม โปรดใช้อีเมลความเป็นส่วนตัวด้านล่าง"] },
    ], operatorLabel: "ผู้ให้บริการ", emailLabel: "อีเมลความเป็นส่วนตัว",
  }, nav: { support: "ฝ่ายสนับสนุน", privacy: "ความเป็นส่วนตัว" },
};

const id = {
  label: "Bahasa Indonesia", htmlLang: "id", dir: "ltr", appName: "InstRate: Currency Converter", company: companyEnglish,
  support: {
    pageName: "Dukungan", eyebrow: "InstRate · Dukungan resmi", title: "Perlu bantuan?\nKami siap membantu.", intro: "Temukan jawaban atas pertanyaan umum atau hubungi kami langsung. Biasanya kami membalas dalam dua hari kerja.", emailAction: "Kirim email dukungan", faqAction: "Lihat tanya jawab", emailLabel: "Email dukungan", contactNote: "Sertakan model perangkat, versi sistem, dan tangkapan layar masalah.", faqEyebrow: "Pertanyaan umum", faqTitle: "Temukan jawaban dengan cepat",
    faqs: [["Bagaimana kurs diperbarui?", "Saat online, aplikasi mengambil kurs terkini; saat offline, aplikasi memakai data terakhir yang tersimpan. Kurs transaksi sebenarnya ditentukan bank atau penyedia pembayaran."], ["Pemindai Harga tidak mengenali angka", "Izinkan akses kamera, gunakan pencahayaan baik, pegang perangkat dengan stabil, dan tempatkan seluruh harga di dalam bingkai."], ["Bagaimana memakai Pengenalan Otomatis?", "Pilih mata uang dasar dan target, lalu tambahkan Pintasan iOS sesuai petunjuk. Pintasan akan mengenali angka di layar dan memberikan hasil konversi."], ["Bagaimana memulihkan pembelian seumur hidup?", "Masuk dengan Akun Apple yang digunakan saat membeli, buka Buka Pro lalu ketuk Pulihkan Pembelian. Anda tidak akan dikenai biaya lagi."]],
    contactEyebrow: "Hubungi kami", contactTitle: "Masih ada pertanyaan?", contactText: "Kirim pertanyaan, saran, atau permintaan fitur. Kami membaca setiap pesan.",
  },
  privacy: {
    pageName: "Kebijakan Privasi", eyebrow: "InstRate · Privasi", title: "Kebijakan Privasi", summary: "Kebijakan ini menjelaskan cara InstRate menangani informasi saat menyediakan konversi, Pemindai Harga, Pengenalan Otomatis, dan fitur terkait.", effective: "Berlaku mulai: 10 Agustus 2026", contents: "Daftar isi", coreTitle: "Komitmen utama kami", coreText: "InstRate tidak memerlukan akun, tidak memuat iklan pihak ketiga, dan tidak melacak Anda lintas aplikasi. Gambar kamera, foto pilihan, teks layar, dan input konversi diproses di perangkat dan tidak diunggah kepada kami.",
    sections: [
      { title: "1. Cakupan dan pengelola", paragraphs: ["Kebijakan ini berlaku untuk aplikasi iOS InstRate dan halaman dukungannya yang dikelola ShenZhen LuDeQingYun Information Technology Co., Ltd. Kebijakan tidak mencakup layanan pihak ketiga yang dibuka melalui tautan eksternal."] },
      { title: "2. Cara kami menangani informasi", paragraphs: ["Mata uang, jumlah, pengaturan tampilan, bahasa, dan kurs cache disimpan secara lokal untuk konversi, penggunaan offline, dan widget.", "Saat diperbarui online, hanya kode mata uang, pasangan, dan rentang yang diperlukan yang dikirim. Data jaringan standar seperti IP, waktu, dan status teknis mungkin diproses sementara untuk pengiriman, keamanan, dan pemecahan masalah, bukan iklan atau pelacakan.", "Jika Anda mengirim email dukungan, kami menerima alamat, pesan, serta detail perangkat atau tangkapan layar yang Anda pilih hanya untuk menjawab dan menangani masalah."] },
      { title: "3. Izin perangkat dan pemrosesan lokal", bullets: ["Kamera: hanya untuk Pemindai Harga; gambar dan hasil diproses di perangkat.", "Foto: hanya gambar yang Anda pilih melalui pemilih sistem yang diproses; aplikasi tidak menelusuri seluruh pustaka dan tidak mengunggah foto.", "Lokasi: hanya setelah saran mata uang lokal diaktifkan; layanan sistem Apple menentukan negara atau wilayah. Kami tidak menerima atau menyimpan lokasi tepat.", "Pintasan dan teks layar: teks yang Anda berikan secara sengaja dianalisis dan dikonversi secara lokal dengan kurs tersimpan."] },
      { title: "4. Pembelian, pembagian, dan pihak ketiga", paragraphs: ["Apple memproses pembelian dan pemulihan. StoreKit hanya memberikan status produk dan hak akses; kami tidak menerima detail kartu lengkap atau kata sandi Akun Apple.", "Kami tidak menjual informasi pribadi, tidak memakai SDK iklan atau analitik pihak ketiga, dan tidak melacak lintas aplikasi. Apple dan infrastruktur jaringan hanya memproses informasi terbatas yang diperlukan untuk fungsinya."] },
      { title: "5. Penyimpanan, keamanan, dan penghapusan", bullets: ["Preferensi dan cache lokal tetap hingga Anda mengubah, menghapus, atau mencopot aplikasi.", "Gambar kamera, foto, dan teks dikenali diproses sementara di perangkat dan tidak disimpan di server kami.", "Korespondensi dukungan disimpan sampai masalah selesai dan selama periode catatan bisnis yang wajar, kecuali diwajibkan hukum.", "Log operasional atau keamanan disimpan hanya selama periode terbatas untuk pemeliharaan, pencegahan penyalahgunaan, dan pemecahan masalah, lalu dihapus atau dinonidentifikasi."] },
      { title: "6. Pilihan dan hak Anda", paragraphs: ["Anda dapat menolak atau mencabut izin di Pengaturan iOS, mematikan saran lokasi, mencopot aplikasi untuk menghapus data lokal, dan meminta akses, koreksi, atau penghapusan informasi yang diberikan kepada dukungan."] },
      { title: "7. Anak-anak dan perubahan", paragraphs: ["InstRate ditujukan bagi pengguna umum, bukan anak-anak, dan kami tidak dengan sengaja mengumpulkan data anak. Jika praktik berubah, kami akan memperbarui halaman dan tanggal ini serta memberikan pemberitahuan bila perlu."] },
      { title: "8. Hubungi kami", paragraphs: ["Untuk pertanyaan atau permintaan akses, koreksi, penghapusan, atau pencabutan persetujuan, gunakan email privasi di bawah."] },
    ], operatorLabel: "Pengelola", emailLabel: "Email privasi",
  }, nav: { support: "Dukungan", privacy: "Privasi" },
};

const hi = {
  label: "हिन्दी", htmlLang: "hi", dir: "ltr", appName: "InstRate: Currency Converter", company: companyEnglish,
  support: {
    pageName: "सहायता", eyebrow: "InstRate · आधिकारिक सहायता", title: "मदद चाहिए?\nहम यहाँ हैं।", intro: "सामान्य प्रश्नों के उत्तर देखें या सीधे हमसे संपर्क करें। हम आम तौर पर दो कार्यदिवसों में उत्तर देते हैं।", emailAction: "सहायता को ईमेल करें", faqAction: "सामान्य प्रश्न देखें", emailLabel: "सहायता ईमेल", contactNote: "कृपया डिवाइस मॉडल, सिस्टम संस्करण और समस्या के स्क्रीनशॉट शामिल करें।", faqEyebrow: "सामान्य प्रश्न", faqTitle: "जल्दी उत्तर पाएँ",
    faqs: [["विनिमय दरें कैसे अपडेट होती हैं?", "ऑनलाइन होने पर ऐप नई दरें लाता है और ऑफलाइन होने पर अंतिम सहेजा डेटा उपयोग करता है। वास्तविक लेन-देन दर बैंक या भुगतान प्रदाता तय करता है।"], ["प्राइस स्कैनर कीमत नहीं पहचान रहा", "कैमरा अनुमति दें, पर्याप्त रोशनी रखें, डिवाइस स्थिर रखें और पूरी कीमत को फ़्रेम में रखें।"], ["ऑटो रिकग्निशन कैसे उपयोग करें?", "मूल और लक्ष्य मुद्रा चुनें, फिर बताए गए iOS शॉर्टकट को जोड़ें। यह स्क्रीन पर राशि पहचानकर रूपांतरण दिखाएगा।"], ["लाइफ़टाइम खरीद कैसे बहाल करें?", "खरीद वाले Apple Account से साइन इन करें, Unlock Pro खोलें और Restore Purchases दबाएँ। दोबारा शुल्क नहीं लगेगा।"]],
    contactEyebrow: "संपर्क करें", contactTitle: "अभी भी प्रश्न है?", contactText: "प्रश्न, सुझाव या फ़ीचर अनुरोध भेजें। हम हर संदेश पढ़ते हैं।",
  },
  privacy: {
    pageName: "गोपनीयता नीति", eyebrow: "InstRate · गोपनीयता", title: "गोपनीयता नीति", summary: "यह नीति बताती है कि InstRate मुद्रा रूपांतरण, प्राइस स्कैनर, ऑटो रिकग्निशन और संबंधित सुविधाएँ देते समय जानकारी कैसे संभालता है।", effective: "प्रभावी तिथि: 10 अगस्त 2026", contents: "विषय-सूची", coreTitle: "हमारी मुख्य प्रतिबद्धता", coreText: "InstRate के लिए खाता आवश्यक नहीं है, इसमें तृतीय-पक्ष विज्ञापन नहीं हैं और यह ऐप्स के बीच आपको ट्रैक नहीं करता। कैमरा चित्र, चुनी तस्वीरें, स्क्रीन टेक्स्ट और रूपांतरण इनपुट डिवाइस पर संसाधित होते हैं और हमें अपलोड नहीं किए जाते।",
    sections: [
      { title: "1. दायरा और संचालक", paragraphs: ["यह नीति ShenZhen LuDeQingYun Information Technology Co., Ltd द्वारा संचालित InstRate iOS ऐप और सहायता पृष्ठों पर लागू होती है। बाहरी लिंक से खुली तृतीय-पक्ष सेवाओं पर लागू नहीं होती।"] },
      { title: "2. जानकारी का उपयोग", paragraphs: ["चुनी मुद्राएँ, राशियाँ, डिस्प्ले सेटिंग, भाषा और कैश दरें रूपांतरण, ऑफलाइन उपयोग और विजेट के लिए डिवाइस पर स्थानीय रूप से रखी जाती हैं।", "ऑनलाइन अपडेट में केवल आवश्यक मुद्रा कोड, जोड़े और अवधि भेजी जाती हैं। IP, अनुरोध समय और तकनीकी स्थिति जैसी सामान्य नेटवर्क जानकारी ट्रांसमिशन, सुरक्षा और समस्या निवारण के लिए थोड़े समय संसाधित हो सकती है; विज्ञापन या ट्रैकिंग के लिए नहीं।", "सहायता ईमेल भेजने पर हम केवल उत्तर और समस्या समाधान के लिए आपका पता, संदेश और स्वेच्छा से दिए डिवाइस विवरण या स्क्रीनशॉट प्राप्त करते हैं।"] },
      { title: "3. डिवाइस अनुमतियाँ और स्थानीय प्रोसेसिंग", bullets: ["कैमरा: केवल प्राइस स्कैनर के लिए; चित्र और परिणाम डिवाइस पर संसाधित होते हैं।", "फ़ोटो: केवल सिस्टम पिकर से चुनी तस्वीरें संसाधित होती हैं; ऐप पूरी लाइब्रेरी नहीं देखता और फ़ोटो अपलोड नहीं करता।", "स्थान: स्थानीय मुद्रा सुझाव चालू होने पर ही Apple सिस्टम सेवाएँ देश या क्षेत्र पहचानती हैं। हम सटीक स्थान प्राप्त या संग्रहीत नहीं करते।", "शॉर्टकट और स्क्रीन टेक्स्ट: आपके द्वारा दिया टेक्स्ट डिवाइस पर विश्लेषित होकर सहेजी दरों से बदला जाता है।"] },
      { title: "4. खरीद, साझाकरण और तीसरे पक्ष", paragraphs: ["खरीद और बहाली Apple संसाधित करता है। StoreKit केवल उत्पाद और अधिकार की स्थिति देता है; हमें पूरा कार्ड विवरण या Apple Account पासवर्ड नहीं मिलता।", "हम व्यक्तिगत जानकारी बेचते नहीं, तृतीय-पक्ष विज्ञापन या एनालिटिक्स SDK उपयोग नहीं करते और ऐप्स के बीच ट्रैक नहीं करते। Apple और नेटवर्क ढाँचा केवल अपनी सुविधा के लिए आवश्यक सीमित जानकारी संसाधित करते हैं।"] },
      { title: "5. संरक्षण, सुरक्षा और हटाना", bullets: ["स्थानीय प्राथमिकताएँ और कैश आपके बदलने, मिटाने या ऐप हटाने तक रहते हैं।", "कैमरा चित्र, फ़ोटो और पहचाना टेक्स्ट अस्थायी रूप से डिवाइस पर संसाधित होते हैं और सर्वर पर नहीं रखे जाते।", "सहायता संदेश समस्या समाधान और उचित व्यावसायिक रिकॉर्ड अवधि तक रखे जाते हैं, जब तक कानून अधिक समय न माँगे।", "ऑपरेशनल या सुरक्षा लॉग रखरखाव, दुरुपयोग रोकने और समस्या निवारण की सीमित अवधि के बाद मिटा या पहचान-रहित किए जाते हैं।"] },
      { title: "6. आपके विकल्प और अधिकार", paragraphs: ["आप iOS सेटिंग में अनुमति अस्वीकार या वापस ले सकते हैं, स्थान सुझाव बंद कर सकते हैं, ऐप हटाकर स्थानीय डेटा मिटा सकते हैं और सहायता को दी जानकारी की पहुँच, सुधार या हटाने का अनुरोध कर सकते हैं।"] },
      { title: "7. बच्चे और बदलाव", paragraphs: ["InstRate सामान्य उपयोगकर्ताओं के लिए है, बच्चों को लक्षित नहीं करता और जानबूझकर बच्चों की जानकारी नहीं लेता। प्रक्रियाएँ बदलने पर हम इस पृष्ठ और तिथि को अपडेट करेंगे और जहाँ उचित हो सूचना देंगे।"] },
      { title: "8. संपर्क", paragraphs: ["नीति के प्रश्न या पहुँच, सुधार, हटाने अथवा सहमति वापस लेने के अनुरोध के लिए नीचे दिए गोपनीयता ईमेल पर संपर्क करें।"] },
    ], operatorLabel: "संचालक", emailLabel: "गोपनीयता ईमेल",
  }, nav: { support: "सहायता", privacy: "गोपनीयता" },
};

const bn = {
  label: "বাংলা", htmlLang: "bn", dir: "ltr", appName: "InstRate: Currency Converter", company: companyEnglish,
  support: {
    pageName: "সহায়তা", eyebrow: "InstRate · অফিসিয়াল সহায়তা", title: "সহায়তা দরকার?\nআমরা আছি।", intro: "সাধারণ প্রশ্নের উত্তর দেখুন বা সরাসরি যোগাযোগ করুন। সাধারণত দুই কর্মদিবসের মধ্যে উত্তর দিই।", emailAction: "সহায়তায় ইমেইল", faqAction: "সাধারণ প্রশ্ন দেখুন", emailLabel: "সহায়তা ইমেইল", contactNote: "ডিভাইস মডেল, সিস্টেম সংস্করণ এবং সমস্যার স্ক্রিনশট দিন।", faqEyebrow: "সাধারণ প্রশ্ন", faqTitle: "দ্রুত উত্তর খুঁজুন",
    faqs: [["বিনিময় হার কীভাবে আপডেট হয়?", "অনলাইনে অ্যাপ বর্তমান হার আনে, অফলাইনে সর্বশেষ সংরক্ষিত তথ্য ব্যবহার করে। প্রকৃত লেনদেন হার ব্যাংক বা পেমেন্ট প্রদানকারী নির্ধারণ করে।"], ["প্রাইস স্ক্যানার দাম চিনতে পারছে না", "ক্যামেরা অনুমতি দিন, ভালো আলো ব্যবহার করুন, ডিভাইস স্থির রাখুন এবং পুরো দাম ফ্রেমে রাখুন।"], ["অটো রিকগনিশন কীভাবে ব্যবহার করব?", "বেস ও লক্ষ্য মুদ্রা বেছে নির্দেশিত iOS শর্টকাট যোগ করুন। এটি স্ক্রিনের পরিমাণ চিনে রূপান্তর দেখাবে।"], ["আজীবন কেনাকাটা কীভাবে পুনরুদ্ধার করব?", "কেনার সময় ব্যবহৃত Apple Account দিয়ে সাইন ইন করুন, Unlock Pro খুলে Restore Purchases চাপুন। আবার চার্জ হবে না।"]],
    contactEyebrow: "যোগাযোগ", contactTitle: "এখনও প্রশ্ন আছে?", contactText: "প্রশ্ন, পরামর্শ বা ফিচার অনুরোধ পাঠান। আমরা প্রতিটি বার্তা পড়ি।",
  },
  privacy: {
    pageName: "গোপনীয়তা নীতি", eyebrow: "InstRate · গোপনীয়তা", title: "গোপনীয়তা নীতি", summary: "এই নীতিতে InstRate মুদ্রা রূপান্তর, প্রাইস স্ক্যানার, অটো রিকগনিশন এবং সংশ্লিষ্ট সুবিধা দেওয়ার সময় তথ্য কীভাবে পরিচালনা করে তা বলা হয়েছে।", effective: "কার্যকর তারিখ: ১০ আগস্ট ২০২৬", contents: "সূচিপত্র", coreTitle: "আমাদের মূল অঙ্গীকার", coreText: "InstRate-এ অ্যাকাউন্ট লাগে না, তৃতীয় পক্ষের বিজ্ঞাপন নেই এবং অ্যাপজুড়ে ট্র্যাকিং করে না। ক্যামেরার ছবি, নির্বাচিত ফটো, স্ক্রিনের লেখা ও রূপান্তর ইনপুট ডিভাইসেই প্রক্রিয়াকৃত হয় এবং আমাদের কাছে আপলোড হয় না।",
    sections: [
      { title: "1. পরিধি ও পরিচালনাকারী", paragraphs: ["এই নীতি ShenZhen LuDeQingYun Information Technology Co., Ltd পরিচালিত InstRate iOS অ্যাপ ও সহায়তা পৃষ্ঠায় প্রযোজ্য। বাহ্যিক লিংকে খোলা তৃতীয় পক্ষের সেবায় প্রযোজ্য নয়।"] },
      { title: "2. তথ্য ব্যবস্থাপনা", paragraphs: ["নির্বাচিত মুদ্রা, পরিমাণ, ডিসপ্লে সেটিং, ভাষা এবং ক্যাশ করা হার রূপান্তর, অফলাইন ব্যবহার ও উইজেটের জন্য ডিভাইসে স্থানীয়ভাবে থাকে।", "অনলাইন আপডেটে শুধু প্রয়োজনীয় মুদ্রা কোড, জোড়া ও সময়সীমা পাঠানো হয়। IP, সময় ও প্রযুক্তিগত অবস্থার মতো সাধারণ নেটওয়ার্ক তথ্য পরিবহন, নিরাপত্তা ও সমস্যা সমাধানের জন্য অল্প সময় প্রক্রিয়াকৃত হতে পারে; বিজ্ঞাপন বা ট্র্যাকিংয়ের জন্য নয়।", "সহায়তায় ইমেইল করলে উত্তর ও সমস্যা সমাধানের জন্য আপনার ঠিকানা, বার্তা এবং স্বেচ্ছায় দেওয়া ডিভাইস তথ্য বা স্ক্রিনশট পাই।"] },
      { title: "3. ডিভাইস অনুমতি ও স্থানীয় প্রক্রিয়াকরণ", bullets: ["ক্যামেরা: শুধু প্রাইস স্ক্যানারে; ছবি ও ফল ডিভাইসে প্রক্রিয়াকৃত হয়।", "ফটো: শুধু সিস্টেম পিকার দিয়ে বেছে নেওয়া ছবি প্রক্রিয়াকৃত হয়; অ্যাপ পুরো লাইব্রেরি দেখে না বা ছবি আপলোড করে না।", "অবস্থান: স্থানীয় মুদ্রা পরামর্শ চালু করলেই Apple সিস্টেম সেবা দেশ বা অঞ্চল নির্ধারণ করে। আমরা সঠিক অবস্থান পাই বা সংরক্ষণ করি না।", "শর্টকাট ও স্ক্রিন লেখা: আপনার দেওয়া লেখা ডিভাইসে বিশ্লেষিত ও সংরক্ষিত হার দিয়ে রূপান্তর হয়।"] },
      { title: "4. কেনাকাটা, শেয়ার ও তৃতীয় পক্ষ", paragraphs: ["কেনাকাটা ও পুনরুদ্ধার Apple প্রক্রিয়া করে। StoreKit শুধু পণ্য ও অধিকার অবস্থা দেয়; আমরা সম্পূর্ণ কার্ড তথ্য বা Apple Account পাসওয়ার্ড পাই না।", "আমরা ব্যক্তিগত তথ্য বিক্রি করি না, তৃতীয় পক্ষের বিজ্ঞাপন বা বিশ্লেষণ SDK ব্যবহার করি না এবং অ্যাপজুড়ে ট্র্যাক করি না। Apple ও নেটওয়ার্ক অবকাঠামো কেবল নিজস্ব সুবিধার জন্য প্রয়োজনীয় সীমিত তথ্য প্রক্রিয়া করে।"] },
      { title: "5. সংরক্ষণ, নিরাপত্তা ও মুছে ফেলা", bullets: ["স্থানীয় পছন্দ ও ক্যাশ পরিবর্তন, মুছে ফেলা বা অ্যাপ আনইনস্টল না করা পর্যন্ত থাকে।", "ক্যামেরার ছবি, ফটো ও চেনা লেখা সাময়িকভাবে ডিভাইসে প্রক্রিয়াকৃত হয়, সার্ভারে রাখা হয় না।", "সহায়তা যোগাযোগ সমস্যা সমাধান ও যুক্তিসঙ্গত ব্যবসায়িক রেকর্ড সময় পর্যন্ত থাকে, আইন বেশি সময় চাইলে ব্যতিক্রম।", "পরিচালনা বা নিরাপত্তা লগ রক্ষণাবেক্ষণ, অপব্যবহার রোধ ও সমস্যা সমাধানের সীমিত সময় পরে মুছে বা পরিচয়হীন করা হয়।"] },
      { title: "6. আপনার পছন্দ ও অধিকার", paragraphs: ["iOS সেটিংসে অনুমতি প্রত্যাখ্যান বা প্রত্যাহার, অবস্থান পরামর্শ বন্ধ, অ্যাপ মুছে স্থানীয় তথ্য সরানো এবং সহায়তায় দেওয়া তথ্য দেখা, সংশোধন বা মুছে ফেলার অনুরোধ করতে পারেন।"] },
      { title: "7. শিশু ও নীতির পরিবর্তন", paragraphs: ["InstRate সাধারণ ব্যবহারকারীদের জন্য, শিশুদের লক্ষ্য করে না এবং সচেতনভাবে শিশুদের তথ্য সংগ্রহ করে না। পদ্ধতি বদলালে এই পৃষ্ঠা ও তারিখ আপডেট করব এবং প্রয়োজনে নোটিশ দেব।"] },
      { title: "8. যোগাযোগ", paragraphs: ["প্রশ্ন বা তথ্য দেখা, সংশোধন, মুছে ফেলা বা সম্মতি প্রত্যাহারের অনুরোধে নিচের গোপনীয়তা ইমেইলে যোগাযোগ করুন।"] },
    ], operatorLabel: "পরিচালনাকারী", emailLabel: "গোপনীয়তা ইমেইল",
  }, nav: { support: "সহায়তা", privacy: "গোপনীয়তা" },
};

export const locales = {
  "zh-Hans": zhHans,
  "zh-Hant": zhHant,
  en,
  ja,
  ko,
  de,
  fr,
  es,
  it,
  pt,
  ru,
  ar,
  th,
  id,
  hi,
  bn,
};

export function resolveLocale(language) {
  if (!language) return "en";
  const value = language.toLowerCase();
  if (value.startsWith("zh")) {
    return /hant|tw|hk|mo/.test(value) ? "zh-Hant" : "zh-Hans";
  }
  const base = value.split(/[-_]/)[0];
  return Object.prototype.hasOwnProperty.call(locales, base) ? base : "en";
}
