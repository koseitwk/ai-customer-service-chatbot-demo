/**
 * ============================================================================
 * Shaun Automation — AI Customer Service | Trilingual Retail Demo (EN / JA / ZH)
 * Zero-dependency static site — runs offline with no API keys or backend.
 *
 * [How to customize for a client]
 * Edit Section 1 (STORE_CONFIG) and Section 2 (FAQ_DATA), save, and refresh
 * index.html. Welcome messages, greetings, and contact guidance automatically
 * read from STORE_CONFIG so no hardcoded shop names remain elsewhere.
 * ============================================================================
 */

/* ============================================================================
 * 1. Store Configuration (single source of truth for all branding & details)
 * ========================================================================== */
const STORE_CONFIG = {
  en: {
    htmlLang: "en",
    pageTitle: "Shaun Automation — AI Customer Service | TOKYO SELECT Demo",
    brandEyebrow: "Shaun Automation · AI Customer Service",
    storeName: "TOKYO SELECT — Asakusa",
    storeTagline: "Curated Tokyo Lifestyle & Souvenir Boutique (Demo)",
    botName: "Concierge AI",
    botStatus: "Instant Reply",
    botSub: "Hours · Tax-Free · Payments · Returns · Restroom · Access",
    demoPhone: "03-XXXX-XXXX (Fictional Demo Number)",
    tags: [
      { text: "Tax-Free Eligible", style: "accent" },
      { text: "EN / JA / ZH", style: "emerald" },
      { text: "Asakusa Demo Store", style: "accent" }
    ],
    infoCards: [
      { label: "Business Hours", value: "Daily 10:00 – 21:00 (Fictional Demo Schedule)" },
      { label: "Location", value: "Asakusa Area, Taito-ku, Tokyo (Fictional Demo Address)" },
      { label: "Tax-Free Policy", value: "Refund-after-departure system (since Nov 2026); original passport required" },
      { label: "Accepted Payments", value: "Visa / Mastercard / JCB / AMEX / UnionPay, Alipay, WeChat Pay, IC cards, JPY cash" }
    ],
    demoBadge: "DEMO",
    demoTitle: "Offline-Ready Portfolio Demo",
    demoDesc:
      "All store details, address, phone (03-XXXX-XXXX), and Wi-Fi credentials shown here are fictional demo data. Store info and FAQs live in app.js for rapid client customization and optional LLM integration."
  },
  ja: {
    htmlLang: "ja",
    pageTitle: "Shaun Automation — AIカスタマーサービス | TOKYO SELECT デモ",
    brandEyebrow: "Shaun Automation · AIカスタマーサービス",
    storeName: "TOKYO SELECT（東京・浅草 デモ店舗）",
    storeTagline: "東京ライフスタイル＆お土産セレクトショップ（架空デモ）",
    botName: "AIコンシェルジュ",
    botStatus: "即時応答",
    botSub: "営業時間・免税・決済・返品・お手洗い・アクセスを即時案内",
    demoPhone: "03-XXXX-XXXX（デモ用架空番号）",
    tags: [
      { text: "免税対応店", style: "accent" },
      { text: "日 / 英 / 中 対応", style: "emerald" },
      { text: "浅草エリア（デモ）", style: "accent" }
    ],
    infoCards: [
      { label: "営業時間", value: "毎日 10:00 – 21:00（デモ用架空スケジュール）" },
      { label: "所在地", value: "東京都台東区浅草エリア（デモ用架空住所）" },
      { label: "免税制度", value: "2026年11月以降の出国後リファンド方式に対応（パスポート原本が必要）" },
      { label: "お支払い", value: "各種クレカ・銀聯・Alipay・WeChat Pay・交通系IC・日本円現金" }
    ],
    demoBadge: "DEMO",
    demoTitle: "オフライン動作ポートフォリオデモ",
    demoDesc:
      "掲載の店舗名・住所・電話番号（03-XXXX-XXXX）・Wi-Fi情報はすべて架空のデモデータです。app.js の設定を書き換えるだけで実店舗向けに導入でき、生成AI連携への拡張も可能です。"
  },
  zh: {
    htmlLang: "zh-CN",
    pageTitle: "Shaun Automation — AI 智能客服 | TOKYO SELECT 演示",
    brandEyebrow: "Shaun Automation · AI 智能客服",
    storeName: "TOKYO SELECT（东京浅草 演示门店）",
    storeTagline: "东京精选生活方式与伴手礼店（虚构演示）",
    botName: "AI 导购助手",
    botStatus: "即时响应",
    botSub: "营业时间 · 免税 · 支付 · 退换货 · 洗手间 · 交通即时解答",
    demoPhone: "03-XXXX-XXXX（演示用虚构号码）",
    tags: [
      { text: "支持免税办理", style: "accent" },
      { text: "英 / 日 / 中 三语", style: "emerald" },
      { text: "浅草商圈（演示）", style: "accent" }
    ],
    infoCards: [
      { label: "营业时间", value: "每日 10:00 – 21:00（演示用虚构时间）" },
      { label: "门店位置", value: "东京都台东区浅草商圈（演示用虚构地址）" },
      { label: "免税制度", value: "适用 2026 年 11 月起出境后退税制（需出示本人护照原件）" },
      { label: "支持支付", value: "支付宝、微信支付、银联、Visa/Master/JCB/AMEX、交通卡、日元现金" }
    ],
    demoBadge: "演示",
    demoTitle: "零依赖离线作品集演示",
    demoDesc:
      "本页面展示的店名、地址、电话（03-XXXX-XXXX）与 Wi-Fi 信息均为虚构演示数据。所有资料集中在 app.js 中维护，可快速替换为真实商户内容，并支持升级接入 AI 大模型。"
  }
};

/* ============================================================================
 * 2. Multilingual FAQ Knowledge Base (9 core retail topics)
 *    Keyword weights:
 *      - strongKeywords: high-intent topic terms (+30 + length bonus)
 *      - normalKeywords: secondary topic terms (+10)
 *      - weakKeywords:   generic words like "time" / "where" (+1 only)
 * ========================================================================== */
const FAQ_DATA = [
  {
    id: "hours",
    strongKeywords: [
      "business hours", "opening hours", "open hours", "closing time", "what time do you open",
      "what time do you close", "open", "close", "closing", "opening", "holiday", "holidays",
      "营业时间", "营业", "开门", "关门", "打烊", "公休", "休息日", "节假日", "几点关", "几点开",
      "営業時間", "営業", "開店", "閉店", "定休", "休み", "何時まで営業", "何時から"
    ],
    normalKeywords: ["weekend", "morning", "evening", "周末", "早上", "晚上", "土日", "祝日"],
    weakKeywords: ["hours", "time", "when", "时间", "几点", "時間", "何時", "いつ"],
    en: {
      label: "Business Hours",
      question: "What are your business hours?",
      answer: {
        title: "Business Hours",
        body: "We are open daily from 10:00 to 21:00, including weekends and Japanese national holidays (fictional demo schedule).",
        bullets: [
          "Tax-free counter registration closes at 20:30 to allow checkout processing.",
          "New Year's Day (Jan 1) special hours: 11:00 – 19:00.",
          "Quietest browsing times: 10:30 – 14:00 on weekdays."
        ],
        tip: "If you plan to complete tax-free paperwork or gift wrapping, we recommend arriving by 20:00."
      }
    },
    ja: {
      label: "営業時間",
      question: "営業時間を教えてください。",
      answer: {
        title: "営業時間のご案内",
        body: "毎日 10:00 ～ 21:00 で営業しております。土日祝日も休まず営業しています（デモ用の架空スケジュールです）。",
        bullets: [
          "免税手続きの最終受付は 20:30 です（お会計手続きのお時間を含みます）。",
          "元日（1月1日）のみ短縮営業：11:00 ～ 19:00",
          "比較的ゆったりご覧いただける時間帯：平日 10:30 ～ 14:00"
        ],
        tip: "免税手続きやギフト包装をご希望の場合は、20:00 頃までのご来店がおすすめです。"
      }
    },
    zh: {
      label: "营业时间",
      question: "请问店铺的营业时间是几点到几点？",
      answer: {
        title: "营业时间说明",
        body: "本店每日营业时间为 10:00 – 21:00，周末及日本法定节假日正常营业（演示用虚构时间）。",
        bullets: [
          "免税手续柜台最晚受理时间为 20:30（请预留结账登记时间）。",
          "元旦特别营业（1月1日）：11:00 – 19:00。",
          "错峰建议：工作日 10:30 – 14:00 客流相对平稳。"
        ],
        tip: "如需办理免税登记或礼品包装，建议最晚 20:00 前到店选购。"
      }
    }
  },
  {
    id: "taxfree",
    strongKeywords: [
      "tax-free", "tax free", "taxfree", "duty-free", "duty free", "tax refund", "vat",
      "customs", "passport", "consumption tax",
      "免税", "退税", "消费税", "护照", "海关", "免税办理", "免税柜台",
      "免税手続き", "免税対応", "タックスフリー", "消費税", "パスポート", "税関", "リファンド"
    ],
    normalKeywords: ["airport", "departure", "机场", "出境", "空港", "出国"],
    weakKeywords: ["tax", "税"],
    en: {
      label: "Tax-Free",
      question: "How does tax-free shopping work?",
      answer: {
        title: "Tax-Free Shopping (Refund-After-Departure System)",
        body: "Under Japan's tax-free system (effective November 1, 2026), eligible short-term visitors pay the tax-included price in store and receive the tax refund after customs confirmation at departure.",
        bullets: [
          "In store: Pay the tax-included price at checkout and present your original passport (photos or copies cannot be accepted).",
          "At departure: Complete customs confirmation within 90 days of purchase before checking your luggage.",
          "Refund: Consumption tax is refunded after customs confirms your items at departure.",
          "Consumables: Food, cosmetics, and medicine used or consumed inside Japan are not eligible for a refund."
        ],
        tip: "Eligibility rules and refund methods may depend on your purchase—please ask our staff for details."
      }
    },
    ja: {
      label: "免税手続き",
      question: "免税手続きの流れを教えてください。",
      answer: {
        title: "免税手続きのご案内（出国後リファンド方式）",
        body: "2026年11月1日以降の日本の免税制度に基づき、店頭では税込価格でお支払いいただき、出国時の税関確認後に消費税が還付されます。",
        bullets: [
          "店頭にて：ご本人様のパスポート原本をご提示のうえ、税込価格でお会計ください（写真・コピーは不可）。",
          "ご出国時：購入日から90日以内に、手荷物を預ける前に税関で持ち出し確認を受けてください。",
          "還付について：税関での確認完了後、消費税相当額が返金されます。",
          "消耗品について：食品・化粧品・医薬品など、日本国内で使用・消費されたものは免税対象外となります。"
        ],
        tip: "対象条件や還付方法の詳細は、店頭スタッフまでお気軽にお尋ねください。"
      }
    },
    zh: {
      label: "免税办理",
      question: "免税怎么办理？需要带什么？",
      answer: {
        title: "免税办理流程（出境后退税制）",
        body: "根据日本自 2026 年 11 月 1 日起实施的免税制度，合资格短期访日游客需先在店内按含税价结账，离境时经海关确认后再退还消费税。",
        bullets: [
          "店内结账：请出示购买者本人护照原件（不接受照片或复印件），先按含税价支付并完成免税登记。",
          "离境确认：请于购买日起 90 天内出境，并在托运行李前前往海关完成商品携带出境确认。",
          "退税方式：经海关确认无误后，系统将按相应方式退还消费税。",
          "消耗品提示：食品、化妆品、药品等若在日本境内拆封使用或消耗，则不可享受退税。"
        ],
        tip: "具体适用条件与退税领取方式可能因商品类别而异，详情请咨询店内工作人员。"
      }
    }
  },
  {
    id: "payment",
    strongKeywords: [
      "payment", "payments", "pay", "alipay", "wechat", "wechat pay", "unionpay",
      "credit card", "debit card", "visa", "mastercard", "jcb", "amex", "paypay",
      "apple pay", "suica", "pasmo", "icoca", "cash", "ic card",
      "支付", "付款", "结账", "支付宝", "微信", "银联", "刷卡", "信用卡", "现金", "西瓜卡", "扫码",
      "支払い", "お支払い", "決済", "カード", "クレカ", "クレジットカード", "現金", "電子マネー", "交通系", "ペイ"
    ],
    normalKeywords: ["card", "qr", "yen", "jpy", "日元", "人民币", "円"],
    weakKeywords: [],
    en: {
      label: "Payment Methods",
      question: "Which payment methods do you accept?",
      answer: {
        title: "Accepted Payment Methods",
        body: "We support major international credit cards, mobile wallets, Japanese transit IC cards, and Japanese yen cash:",
        bullets: [
          "Credit & Debit Cards: Visa, Mastercard, JCB, American Express, UnionPay.",
          "Mobile & QR Pay: Apple Pay, PayPay, Alipay, WeChat Pay.",
          "Transit IC & Cash: Suica, PASMO, ICOCA, and JPY cash."
        ],
        tip: "Contactless tap-to-pay is available at all checkout counters."
      }
    },
    ja: {
      label: "お支払い方法",
      question: "利用できるお支払い方法を教えてください。",
      answer: {
        title: "ご利用可能なお支払い方法",
        body: "各種クレジットカード、QR・スマホ決済、交通系ICカード、日本円現金に対応しております。",
        bullets: [
          "クレジットカード：Visa、Mastercard、JCB、AMEX、銀聯（UnionPay）",
          "スマホ・QR決済：Apple Pay、PayPay、Alipay、WeChat Pay",
          "その他：交通系ICカード（Suica・PASMO・ICOCA）、日本円現金"
        ],
        tip: "全レジでタッチ決済（コンタクトレス決済）に対応しております。"
      }
    },
    zh: {
      label: "支付方式",
      question: "支持支付宝、微信或银行卡付款吗？",
      answer: {
        title: "支持的支付方式",
        body: "本店支持主流国际银行卡、移动扫码支付、日本交通卡及日元现金：",
        bullets: [
          "移动支付：支付宝（Alipay）、微信支付（WeChat Pay）、PayPay、Apple Pay。",
          "银行卡：银联（UnionPay）、Visa、Mastercard、JCB、American Express。",
          "其他方式：日本交通卡（Suica / PASMO / ICOCA）及日元现金。"
        ],
        tip: "全店收银台均支持非接触式感应刷卡与手机快捷支付。"
      }
    }
  },
  {
    id: "returns",
    strongKeywords: [
      "return", "returns", "refund", "exchange", "broken", "damaged", "defective",
      "faulty", "wrong item", "cancel",
      "退货", "换货", "退换", "退款", "可以退", "能退", "退掉", "退", "坏了", "破损",
      "有问题", "质量问题", "买错", "瑕疵",
      "返品", "交換", "返金", "壊れ", "不良品", "破損", "キャンセル", "間違え", "問題がある"
    ],
    normalKeywords: ["receipt", "unopened", "小票", "凭证", "レシート", "未開封"],
    weakKeywords: ["item", "product", "商品"],
    en: {
      label: "Returns",
      question: "Can I return or exchange an item?",
      answer: {
        title: "Returns & Exchanges",
        body: "Unopened items in original condition may be returned or exchanged in store within 7 days of purchase with the original receipt.",
        bullets: [
          "Standard purchases: Bring the unopened item, original receipt, and the original payment card/method used.",
          "Tax-free purchases: Please also bring your original passport and receipt so our staff can update or cancel your tax-free purchase record.",
          "Non-returnable items: Opened food, personal-care items, or final-sale goods cannot be returned unless defective."
        ],
        tip: "If an item is damaged or defective, please let our staff know right away and we will prioritize a replacement or refund."
      }
    },
    ja: {
      label: "返品・交換",
      question: "商品の返品や交換はできますか？",
      answer: {
        title: "返品・交換について",
        body: "未開封・未使用の商品に限り、ご購入日から7日以内であればレシート原本をお持ちの上、店頭にて承ります。",
        bullets: [
          "通常購入：商品本体、レシート原本、お支払い時のカード等をご持参ください。",
          "免税購入：免税購入記録の修正・取消が必要なため、パスポート原本とレシートを必ずお持ちください。",
          "対象外：食品やパーソナルケア用品などの開封済み商品・セール品は、不良品を除き返品不可となります。"
        ],
        tip: "万が一、商品に破損や不具合があった場合は、速やかにスタッフまでお申し付けください。"
      }
    },
    zh: {
      label: "退换货政策",
      question: "商品可以退货或换货吗？",
      answer: {
        title: "退换货政策说明",
        body: "商品未拆封且外观完好时，可在购买日起 7 天内凭购物小票原件到店办理退换。",
        bullets: [
          "普通商品：请携带未拆封商品、购物小票原件及原支付方式（如原银行卡）至收银台办理。",
          "免税商品：办理退货时请一并出示护照原件与小票，以便店员同步更正或取消免税购买记录。",
          "不可退换：食品、个护类商品一经拆封或使用，除商品本身质量问题外恕不退换。"
        ],
        tip: "如商品存在破损、缺件或质量问题，请第一时间联系店员，我们将优先为您更换或退款。"
      }
    }
  },
  {
    id: "wifi",
    strongKeywords: [
      "wifi", "wi-fi", "ssid", "internet", "hotspot", "free wifi",
      "无线网", "无线", "上网", "连网", "热点", "网络",
      "ワイファイ", "ネット", "無料wifi", "無料ワイファイ", "接続"
    ],
    normalKeywords: ["password", "密码", "パスワード", "signal", "信号"],
    weakKeywords: [],
    en: {
      label: "Free Wi-Fi",
      question: "Do you have free Wi-Fi in the store?",
      answer: {
        title: "In-Store Free Wi-Fi (Demo)",
        body: "Complimentary high-speed Wi-Fi is available throughout the store with no registration required:",
        bullets: [
          "Network (SSID): TOKYO_SELECT_FreeWiFi (fictional demo SSID)",
          "Password: tokyoselect (fictional demo password)",
          "QR Connect: Scan the Wi-Fi card near the entrance or checkout counter."
        ],
        tip: "Handy for checking maps, translating product labels, or messaging travel companions."
      }
    },
    ja: {
      label: "無料Wi-Fi",
      question: "店内で無料Wi-Fiは使えますか？",
      answer: {
        title: "店内無料Wi-Fiのご案内（デモ）",
        body: "全フロアで登録不要の無料高速Wi-Fiをご利用いただけます。",
        bullets: [
          "ネットワーク名（SSID）：TOKYO_SELECT_FreeWiFi（デモ用架空SSID）",
          "パスワード：tokyoselect（デモ用架空パスワード）",
          "QR接続：入口およびレジ横の案内カードからQRコードを読み取るだけで接続できます。"
        ],
        tip: "地図の確認や翻訳アプリのご利用にぜひご活用ください。"
      }
    },
    zh: {
      label: "免费 Wi-Fi",
      question: "店里有免费 Wi-Fi 吗？密码是什么？",
      answer: {
        title: "店内免费 Wi-Fi 信息（演示）",
        body: "全店覆盖免费高速 Wi-Fi，无需手机号验证即可连接使用：",
        bullets: [
          "网络名称（SSID）：TOKYO_SELECT_FreeWiFi（演示用虚构名称）",
          "连接密码：tokyoselect（演示用虚构密码）",
          "扫码直连：入口处与收银台均提供 Wi-Fi 二维码，手机一扫即可连接。"
        ],
        tip: "方便您在店内查询地图、翻译商品信息或联系同行亲友。"
      }
    }
  },
  {
    id: "luggage",
    strongKeywords: [
      "luggage", "baggage", "suitcase", "suitcases", "storage", "locker", "lockers",
      "bag drop", "carry-on", "store my bag", "leave my bag",
      "行李", "行李箱", "寄存", "存包", "寄放", "箱子", "拉杆箱", "大包", "放行李",
      "手荷物", "預かり", "預け", "スーツケース", "キャリー", "ロッカー", "荷物"
    ],
    normalKeywords: ["bag", "bags", "cloak", "取件", "引き取り"],
    weakKeywords: ["time", "when", "时间", "几点", "時間", "何時"],
    en: {
      label: "Luggage Storage",
      question: "Can I leave my suitcase while shopping?",
      answer: {
        title: "Complimentary Temporary Luggage Storage",
        body: "Customers shopping in store may leave suitcases and large bags at the 1F Service Desk free of charge.",
        bullets: [
          "Accepted sizes: Carry-on bags and suitcases up to 28 inches.",
          "Claim tag: You will receive a numbered claim tag for pickup.",
          "Pickup deadline: Same-day service only; final pickup is at 20:45 (no overnight storage)."
        ],
        tip: "Please keep your passport, wallet, and phone with you—your original passport is also required for tax-free checkout."
      }
    },
    ja: {
      label: "手荷物預かり",
      question: "スーツケースなどの手荷物は預けられますか？",
      answer: {
        title: "無料・一時手荷物預かりサービス",
        body: "店内でのお買い物中、1階サービスカウンターにて無料でお荷物をお預かりいたします。",
        bullets: [
          "対応サイズ：大型スーツケース（28インチ程度まで）やショッピングバッグに対応。",
          "お引き取り：お渡しする番号札と引き換えにご返却いたします。",
          "ご利用時間：当日限り・最終お引き取り 20:45 まで（日をまたぐお預かりは不可）。"
        ],
        tip: "パスポート・現金・スマートフォン等の貴重品は必ずお手元にお持ちください。"
      }
    },
    zh: {
      label: "行李寄存",
      question: "可以免费寄存行李箱吗？最晚几点取？",
      answer: {
        title: "免费临时行李寄存服务",
        body: "顾客在店内购物期间，可在 1 楼服务台享受免费临时行李寄存服务。",
        bullets: [
          "可寄存尺寸：支持 28 寸及以下行李箱与随身购物袋。",
          "取件方式：寄存时发放号码牌，凭牌到服务台领取。",
          "取件时间：仅限当日使用，最晚取件时间为 20:45（暂不提供隔夜寄存）。"
        ],
        tip: "护照、钱包和手机等贵重物品请务必随身携带，办理免税登记时也需出示护照原件。"
      }
    }
  },
  {
    id: "recommend",
    strongKeywords: [
      "recommend", "recommendations", "popular", "best seller", "bestseller", "bestsellers",
      "souvenir", "souvenirs", "gift", "gifts", "must buy", "top picks",
      "推荐", "必买", "热销", "人气", "好物", "伴手礼", "特产", "礼物", "手信", "买什么",
      "おすすめ", "人気", "お土産", "ランキング", "売れ筋", "ギフト", "定番"
    ],
    normalKeywords: ["tea", "matcha", "craft", "stationery", "抹茶", "文具", "和菓子"],
    weakKeywords: ["product", "products", "item", "items", "buy", "商品"],
    en: {
      label: "Popular Picks",
      question: "What are your most popular gifts and souvenirs?",
      answer: {
        title: "Popular Tokyo Gifts & Souvenirs",
        body: "Our curated best-seller table highlights three visitor-favorite categories (fictional demo catalog):",
        bullets: [
          "Tokyo Treats: Uji matcha langue-de-chat gift tins, roasted hojicha tea sets, and seasonal wagashi boxes.",
          "Japanese Craft & Living: Mino-ware ceramic mugs, lightweight UV-blocking folding umbrellas, and tenugui cotton towels.",
          "Design Stationery: Fountain-pen-friendly notebooks, washi masking tape sets, and brass travel clips."
        ],
        tip: "Complimentary gift bags are available—tell our staff your budget and we can suggest a curated bundle."
      }
    },
    ja: {
      label: "おすすめ商品",
      question: "人気の定番商品やおすすめのお土産はありますか？",
      answer: {
        title: "人気の定番おすすめ商品（デモ）",
        body: "店内の人気ランキングコーナーから、特に好評の3カテゴリーをご紹介します：",
        bullets: [
          "東京スイーツ・お茶：宇治抹茶ラングドシャ缶、焙煎ほうじ茶ギフト、季節の和菓子詰合せ",
          "日本のクラフト・雑貨：美濃焼マグカップ、超軽量晴雨兼用折り畳み傘、染め手ぬぐい",
          "デザイン文具：万年筆対応ノート、和紙マスキングテープセット、真鍮クリップ"
        ],
        tip: "ご予算や贈る相手に合わせて詰め合わせをご提案します。ギフト袋も無料でご用意しています。"
      }
    },
    zh: {
      label: "人气推荐",
      question: "店里有哪些受欢迎的人气伴手礼推荐？",
      answer: {
        title: "人气热销伴手礼推荐（演示）",
        body: "店内精选热销榜单最受游客欢迎的三大品类如下：",
        bullets: [
          "东京茶点礼盒：宇治抹茶夹心饼干礼盒、炭焙焙茶套装、季节限定和果子。",
          "日系工艺与生活：美浓烧陶瓷马克杯、超轻晴雨两用折叠伞、传统工艺手帕。",
          "设计文具好物：顺滑钢笔专用笔记本、和纸胶带套装、黄铜旅行书签夹。"
        ],
        tip: "告知店员您的送礼对象与预算即可协助搭配，本店提供免费日式礼品袋包装。"
      }
    }
  },
  {
    id: "access",
    strongKeywords: [
      "address", "location", "directions", "how to get", "subway", "station", "train",
      "map", "access", "nearest station", "get there",
      "地址", "交通", "怎么去", "怎么走", "路线", "地铁", "车站", "地图", "位置", "附近",
      "アクセス", "住所", "行き方", "最寄り", "駅", "地図", "道順"
    ],
    normalKeywords: ["asakusa", "walk", "exit", "浅草", "出口", "步行", "徒歩"],
    weakKeywords: ["where", "在哪", "哪里", "どこ", "場所"],
    en: {
      label: "Location & Access",
      question: "Where are you located and how do I get there?",
      answer: {
        title: "Store Location & Access (Demo)",
        body: "We are located in the central Asakusa shopping district, a short walk from Asakusa Station (fictional demo address):",
        bullets: [
          "Demo Address: Asakusa Area, Taito-ku, Tokyo (fictional demo store).",
          "Tokyo Metro Ginza Line: About 2 minutes on foot from Asakusa Station.",
          "Toei Asakusa Line: About 3 minutes on foot from Asakusa Station."
        ],
        tip: "In a live client deployment, this section embeds exact street directions and a direct Google Maps link."
      }
    },
    ja: {
      label: "アクセス・場所",
      question: "お店の場所と最寄り駅からの行き方を教えてください。",
      answer: {
        title: "店舗アクセス・道案内（デモ）",
        body: "浅草エリアの中心に位置し、浅草駅から徒歩すぐの分かりやすい立地です（デモ用の架空住所です）：",
        bullets: [
          "住所：東京都台東区浅草エリア（デモ用架空住所）",
          "東京メトロ銀座線：「浅草駅」より徒歩約2分",
          "都営浅草線：「浅草駅」より徒歩約3分"
        ],
        tip: "実店舗導入時は、番地・目印・Googleマップへの直リンクに差し替えてご案内できます。"
      }
    },
    zh: {
      label: "地址与交通",
      question: "店铺地址在哪里？坐地铁怎么去？",
      answer: {
        title: "门店地址与交通指南（演示）",
        body: "本店位于东京浅草核心商圈，距离地铁浅草站步行仅数分钟（演示用虚构地址）：",
        bullets: [
          "演示地址：东京都台东区浅草商圈（虚构演示地址）。",
          "东京地铁银座线：自「浅草站」步行约 2 分钟。",
          "都营浅草线：自「浅草站」步行约 3 分钟。"
        ],
        tip: "正式交付给真实商户时，可替换为精确门牌号、地标指引与 Google 地图直达链接。"
      }
    }
  },
  {
    id: "restroom",
    strongKeywords: [
      "restroom", "restrooms", "toilet", "toilets", "bathroom", "bathrooms",
      "washroom", "washrooms", "wc", "lavatory",
      "洗手间", "厕所", "卫生间", "如厕", "上厕所", "化妆间",
      "トイレ", "お手洗い", "化粧室"
    ],
    normalKeywords: ["baby", "diaper", "wheelchair", "母婴", "无障碍", "おむつ", "多目的"],
    weakKeywords: ["where", "在哪", "哪里", "どこ", "場所"],
    en: {
      label: "Restroom",
      question: "Where is the restroom?",
      answer: {
        title: "Restroom & Accessibility Facilities",
        body: "Customer restrooms are located on the 2nd floor near the elevator.",
        bullets: [
          "Location: 2F, straight past the stairs on the right-hand side (free for shoppers).",
          "Accessibility: Includes a wheelchair-accessible multipurpose restroom with a baby-changing table.",
          "Signage: Follow the multilingual pictograms from either the 1F or 2F floor."
        ],
        tip: "If you need elevator assistance, please feel free to ask any staff member on 1F."
      }
    },
    ja: {
      label: "お手洗い",
      question: "お手洗いはどこにありますか？",
      answer: {
        title: "お手洗い・多目的トイレのご案内",
        body: "お客様用のお手洗いは2階エレベーター横にございます。",
        bullets: [
          "場所：2階フロア奥、階段・エレベーター横（ご来店のお客様は無料でご利用いただけます）。",
          "設備：車椅子対応の多目的トイレおよびおむつ替えシートを完備しています。",
          "案内表示：各フロアに多言語ピクトグラムの案内表示がございます。"
        ],
        tip: "エレベーターのご案内が必要な際は、1階スタッフまでお気軽にお声がけください。"
      }
    },
    zh: {
      label: "洗手间",
      question: "请问洗手间在哪里？",
      answer: {
        title: "洗手间与无障碍设施位置",
        body: "顾客洗手间位于 2 楼电梯旁，到店顾客均可免费使用。",
        bullets: [
          "具体位置：2 楼深处楼梯与电梯右侧。",
          "无障碍设施：设有多功能无障碍洗手间及婴儿护理台。",
          "导视指引：1 楼与 2 楼均设有清晰的多语言图标指引牌。"
        ],
        tip: "如需使用电梯或协助指引，请随时告知 1 楼工作人员。"
      }
    }
  }
];

/* ============================================================================
 * 3. Small Talk & Human Handoff (reads store & phone dynamically from STORE_CONFIG)
 * ========================================================================== */
const SMALL_TALK = [
  {
    id: "greeting",
    keywords: [
      "hello", "hi", "hey", "good morning", "good afternoon", "good evening",
      "你好", "您好", "嗨", "哈喽", "在吗", "有人吗",
      "こんにちは", "こんばんは", "おはよう", "はじめまして"
    ],
    build(lang) {
      const store = STORE_CONFIG[lang];
      const count = FAQ_DATA.length;
      if (lang === "ja") {
        return {
          title: "いらっしゃいませ！",
          body: `${store.storeName}の${store.botName}です。下の${count}つのよくある質問をタップするか、営業時間・免税・決済・返品・お手洗いなどをキーワードでご入力ください。`
        };
      }
      if (lang === "zh") {
        return {
          title: "您好，欢迎光临！",
          body: `我是${store.storeName}的${store.botName}。您可以直接点击下方 ${count} 个常见问题，或输入关键词查询营业时间、免税、支付、退换货、洗手间与交通信息。`
        };
      }
      return {
        title: "Hello and welcome!",
        body: `I'm ${store.botName} for ${store.storeName}. Tap any of the ${count} quick questions below or type a question about hours, tax-free shopping, payments, returns, or restrooms.`
      };
    }
  },
  {
    id: "thanks",
    keywords: [
      "thank you", "thanks", "thx", "appreciate", "got it",
      "谢谢", "感谢", "多谢", "辛苦", "明白", "好的",
      "ありがとう", "助かりました", "サンキュー"
    ],
    build(lang) {
      if (lang === "ja") {
        return {
          title: "どういたしまして！",
          body: "お役に立てて嬉しいです。他にも気になることがございましたら、いつでもお尋ねください。"
        };
      }
      if (lang === "zh") {
        return {
          title: "不客气，祝您旅途愉快！",
          body: "很高兴能帮到您。如果还有任何问题，随时可以继续向我提问！"
        };
      }
      return {
        title: "You're very welcome!",
        body: "Glad I could help. Feel free to ask anytime if you have more questions during your visit."
      };
    }
  },
  {
    id: "staff",
    keywords: [
      "human", "agent", "staff", "contact", "phone", "call", "speak to someone",
      "人工", "店员", "客服电话", "电话", "联系", "中文店员",
      "スタッフ", "店員", "電話", "お問い合わせ", "人間"
    ],
    build(lang) {
      const store = STORE_CONFIG[lang];
      if (lang === "ja") {
        return {
          title: "店頭スタッフ・お問い合わせ（デモ）",
          body: "店頭には多言語対応スタッフが常駐しており、その場で直接ご相談いただけます。",
          bullets: [
            `デモ連絡先：${store.demoPhone}（受付 10:00 – 20:30）`,
            "フロア案内：1階サービスカウンター・レジにて対応いたします。"
          ],
          tip: "本ページはオフラインデモです。実導入時はLINE公式アカウントや有人チャットへの引き継ぎも連携可能です。"
        };
      }
      if (lang === "zh") {
        return {
          title: "店内人工协助与联系方式（演示）",
          body: "门店每日均安排有多语言店员驻店，到店后可直接沟通咨询。",
          bullets: [
            `演示电话：${store.demoPhone}（受理时间 10:00 – 20:30）`,
            "现场服务：1 楼服务台与收银台均可提供多语言协助。"
          ],
          tip: "当前为离线演示版本，正式商用时可直接对接 LINE、企业微信或人工客服工单系统。"
        };
      }
      return {
        title: "In-Store Staff & Contact (Demo)",
        body: "Multilingual staff are available on-site daily if you prefer speaking with a team member.",
        bullets: [
          `Demo Phone: ${store.demoPhone} (10:00 – 20:30)`,
          "In-Store Desk: Visit the 1F Service Desk for direct assistance."
        ],
        tip: "This is an offline demo. Production deployments can escalate directly to LINE, email, or live human chat."
      };
    }
  }
];

/* ============================================================================
 * 4. UI Strings for All 3 Languages (EN / JA / ZH)
 * ========================================================================== */
const SUPPORTED_LANGS = ["en", "ja", "zh"];
const LANG_STORAGE_KEY = "shaun_demo_lang";

const LANG_LABELS = {
  en: "English",
  ja: "日本語",
  zh: "中文"
};

const UI_TEXT = {
  en: {
    welcomeTitle: (store) => `Welcome to ${store.storeName}`,
    welcomeBody: (store, count) =>
      `Hello! I'm ${store.botName}. Tap any of the ${count} quick topics below or type a question in English, Japanese, or Chinese for an instant reply.`,
    quickFaqLabel: "Quick Questions",
    collapse: "Hide",
    expand: "Show",
    inputPlaceholder: "Ask in EN / JA / ZH (e.g., tax-free, returns, restroom, hours)…",
    send: "Send",
    composerHint: "Understands English, Japanese, and Chinese keywords. Switch languages anytime in the top bar.",
    resetTitle: "Restart conversation",
    ariaStoreInfo: "Store information",
    ariaOpenInfo: "Open store information",
    ariaCloseInfo: "Close store information",
    ariaQuickFaq: "Quick questions",
    ariaChatLog: "Conversation history",
    ariaInputLabel: "Ask a question",
    compareBtn: (targetLabel, isOpen) => (isOpen ? `Hide ${targetLabel}` : `View in ${targetLabel}`),
    sourceLabel: (topic) => `Verified Store Guide · ${topic}`,
    helpfulYes: "Helpful",
    helpfulThanks: "Thanks for the feedback",
    talkToStaff: "Talk to staff",
    fallbackTitle: "I couldn't find an exact match",
    fallbackBody:
      "I'm running in offline keyword mode and didn't quite catch that. Try a shorter keyword (like “tax-free”, “returns”, “luggage”, or “restroom”), or pick a topic below:",
    userSender: "You"
  },
  ja: {
    welcomeTitle: (store) => `${store.storeName}へようこそ`,
    welcomeBody: (store, count) =>
      `いらっしゃいませ！${store.botName}です。下の${count}つのよくある質問をタップするか、日本語・英語・中国語でキーワードを入力してください。`,
    quickFaqLabel: "よくある質問（タップで回答）",
    collapse: "閉じる",
    expand: "開く",
    inputPlaceholder: "キーワードを入力（例：免税、返品、お手洗い、営業時間…）",
    send: "送信",
    composerHint: "日本語・英語・中国語のキーワードに対応。右上の切替で画面と履歴を即座に3言語切替できます。",
    resetTitle: "会話をリセット",
    ariaStoreInfo: "店舗情報",
    ariaOpenInfo: "店舗情報を開く",
    ariaCloseInfo: "店舗情報を閉じる",
    ariaQuickFaq: "よくある質問",
    ariaChatLog: "チャット履歴",
    ariaInputLabel: "キーワードで質問を入力",
    compareBtn: (targetLabel, isOpen) => (isOpen ? `${targetLabel}を閉じる` : `${targetLabel}で見る`),
    sourceLabel: (topic) => `公式店舗ガイド · ${topic}`,
    helpfulYes: "役に立った",
    helpfulThanks: "ご回答ありがとうございます",
    talkToStaff: "スタッフに相談",
    fallbackTitle: "該当する案内が見つかりませんでした",
    fallbackBody:
      "申し訳ございません。オフラインのキーワード検索のためうまく読み取れませんでした。「免税」「返品」「荷物」「お手洗い」などの短いキーワード、または下のボタンからお選びください。",
    userSender: "お客様"
  },
  zh: {
    welcomeTitle: (store) => `欢迎来到 ${store.storeName}`,
    welcomeBody: (store, count) =>
      `您好！我是${store.botName}。点击下方 ${count} 个常见问题，或直接输入中 / 日 / 英文关键词，我将立即为您解答。`,
    quickFaqLabel: "常见问题（点击即答）",
    collapse: "收起",
    expand: "展开",
    inputPlaceholder: "输入中/日/英文提问，如：免税、退货、洗手间、几点关门…",
    send: "发送",
    composerHint: "支持英文、日语与中文关键词自动识别，切换右上角语言可实时翻译全部对话。",
    resetTitle: "重新开始对话",
    ariaStoreInfo: "店铺信息",
    ariaOpenInfo: "查看店铺信息",
    ariaCloseInfo: "关闭店铺信息",
    ariaQuickFaq: "常见问题",
    ariaChatLog: "聊天记录",
    ariaInputLabel: "输入关键词提问",
    compareBtn: (targetLabel, isOpen) => (isOpen ? `收起${targetLabel}对照` : `查看${targetLabel}对照`),
    sourceLabel: (topic) => `门店官方指南 · ${topic}`,
    helpfulYes: "有帮助",
    helpfulThanks: "感谢您的反馈",
    talkToStaff: "联系人工店员",
    fallbackTitle: "暂未找到完全匹配的预设回答",
    fallbackBody:
      "抱歉，当前为离线关键词匹配模式，暂时没能理解您的问题。建议输入简短关键词（如“免税”、“退货”、“行李”、“洗手间”），或直接点击下方热门主题：",
    userSender: "您"
  }
};

/* ============================================================================
 * 5. Weighted Trilingual Matching Engine & Application Logic
 * ========================================================================== */
(function initApp() {
  // Common Traditional -> Simplified Chinese normalization map
  const TC_TO_SC = {
    貨: "货", 稅: "税", 錢: "钱", 廁: "厕", 營: "营", 業: "业",
    時: "时", 間: "间", 買: "买", 壞: "坏", 換: "换", 儲: "储",
    網: "网", 絡: "络", 護: "护", 電: "电", 話: "话", 薦: "荐",
    禮: "礼", 關: "关", 開: "开", 門: "门", 點: "点", 館: "馆",
    車: "车", 鐵: "铁", 銀: "银", 聯: "联", 付: "付", 郵: "邮",
    問: "问", 題: "题", 幫: "帮", 謝: "谢", 衛: "卫", 櫃: "柜",
    檯: "台", 臺: "台", 碼: "码", 密: "密", 鐵: "铁", 飛: "飞",
    機: "机", 場: "场", 離: "离", 境: "境", 藥: "药", 妝: "妆",
    購: "购", 憑: "凭", 證: "证", 損: "损", 錯: "错", 裡: "里"
  };

  function getInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = (params.get("lang") || "").toLowerCase();
      if (SUPPORTED_LANGS.includes(fromUrl)) {
        try {
          window.localStorage.setItem(LANG_STORAGE_KEY, fromUrl);
        } catch (_) {}
        return fromUrl;
      }
    } catch (_) {}

    try {
      const saved = (window.localStorage.getItem(LANG_STORAGE_KEY) || "").toLowerCase();
      if (SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch (_) {}

    // English is the default on first load
    return "en";
  }

  const state = {
    lang: getInitialLang(),
    faqCollapsed: false,
    isTyping: false,
    messages: [],
    replyQueue: []
  };

  const els = {
    appShell: document.querySelector(".app-shell"),
    storePanel: document.getElementById("storePanel"),
    panelBackdrop: document.getElementById("panelBackdrop"),
    openInfoBtn: document.getElementById("openInfoBtn"),
    closeInfoBtn: document.getElementById("closeInfoBtn"),
    brandEyebrow: document.getElementById("brandEyebrow"),
    storeName: document.getElementById("storeName"),
    storeTagline: document.getElementById("storeTagline"),
    storeTags: document.getElementById("storeTags"),
    storeInfoList: document.getElementById("storeInfoList"),
    demoBadge: document.getElementById("demoBadge"),
    demoTitle: document.getElementById("demoTitle"),
    demoDesc: document.getElementById("demoDesc"),
    botName: document.getElementById("botName"),
    botStatus: document.getElementById("botStatus"),
    botSub: document.getElementById("botSub"),
    langEnBtn: document.getElementById("langEnBtn"),
    langJaBtn: document.getElementById("langJaBtn"),
    langZhBtn: document.getElementById("langZhBtn"),
    resetChatBtn: document.getElementById("resetChatBtn"),
    chatMessages: document.getElementById("chatMessages"),
    quickFaqBar: document.getElementById("quickFaqBar"),
    quickFaqLabel: document.getElementById("quickFaqLabel"),
    toggleFaqBtn: document.getElementById("toggleFaqBtn"),
    quickFaqList: document.getElementById("quickFaqList"),
    chatForm: document.getElementById("chatForm"),
    chatInputLabel: document.getElementById("chatInputLabel"),
    chatInput: document.getElementById("chatInput"),
    sendBtn: document.getElementById("sendBtn"),
    sendBtnText: document.getElementById("sendBtnText"),
    composerHint: document.getElementById("composerHint")
  };

  let msgIdCounter = 1;
  let typingTimer = null;
  let langAnimTimer = null;

  function getTimeString() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    return `${h}:${m}`;
  }

  /**
   * Normalize text while keeping word spaces for ASCII boundary checks:
   * - NFKC converts full-width Latin & half-width katakana (e.g., ｽｰﾂｹｰｽ -> スーツケース)
   * - Maps common Traditional Chinese chars to Simplified Chinese
   * - Lowercases & normalizes punctuation to spaces
   */
  function normalizeForSearch(raw) {
    const nfkc = String(raw || "")
      .normalize("NFKC")
      .toLowerCase()
      .replace(/./g, (ch) => TC_TO_SC[ch] || ch);
    const spaced = nfkc
      .replace(/[?!？！。、,.，：:；;（）()【】「」『』"'`~〜・/\\|_]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const compact = spaced.replace(/[\s\-]+/g, "");
    return { spaced, compact };
  }

  function isAsciiTerm(term) {
    return /^[a-z0-9\s\-]+$/.test(term);
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  /** Match ASCII keywords on word boundaries so "hi" never matches "China" or "ship" */
  function matchesKeyword(normQuery, rawKeyword) {
    const normKw = normalizeForSearch(rawKeyword);
    if (!normKw.compact) return false;

    if (isAsciiTerm(normKw.spaced)) {
      const pattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(normKw.spaced)}(?:$|[^a-z0-9])`);
      if (pattern.test(normQuery.spaced)) return true;
      // Also allow compact match for multi-word/hyphenated terms like "taxfree" vs "tax-free"
      if (normKw.spaced.includes("-") || normKw.spaced.includes(" ")) {
        const compactPattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(normKw.compact)}(?:$|[^a-z0-9])`);
        return compactPattern.test(normQuery.spaced.replace(/-/g, ""));
      }
      return false;
    }

    // CJK keyword: substring match against compact normalized query
    return normQuery.compact.includes(normKw.compact);
  }

  /**
   * Weighted intent matcher:
   *   - Exact label/question match: +200
   *   - Strong intent keyword:      +30 + length * 2
   *   - Normal keyword:             +10 + length
   *   - Weak/generic keyword:       +1 (only wins when no strong/normal topic matches)
   */
  function findBestMatch(rawQuery) {
    const normQuery = normalizeForSearch(rawQuery);
    if (!normQuery.compact) return null;

    let bestFaq = null;
    let bestScore = 0;

    for (const faq of FAQ_DATA) {
      let score = 0;
      let strongHits = 0;

      for (const l of SUPPORTED_LANGS) {
        const nLabel = normalizeForSearch(faq[l].label).compact;
        const nQuestion = normalizeForSearch(faq[l].question).compact;
        if (normQuery.compact === nLabel || normQuery.compact === nQuestion) {
          score += 200;
        }
      }

      for (const kw of faq.strongKeywords || []) {
        if (matchesKeyword(normQuery, kw)) {
          score += 30 + Math.min(kw.length, 10) * 2;
          strongHits += 1;
        }
      }

      for (const kw of faq.normalKeywords || []) {
        if (matchesKeyword(normQuery, kw)) {
          score += 10 + Math.min(kw.length, 6);
        }
      }

      for (const kw of faq.weakKeywords || []) {
        if (matchesKeyword(normQuery, kw)) {
          score += 1;
        }
      }

      if (strongHits > 1) {
        score += strongHits * 5;
      }

      if (score > bestScore) {
        bestScore = score;
        bestFaq = faq;
      }
    }

    // Check small talk; strong FAQ hits always beat small talk
    let matchedTalk = null;
    for (const talk of SMALL_TALK) {
      for (const kw of talk.keywords) {
        if (matchesKeyword(normQuery, kw)) {
          matchedTalk = talk;
          break;
        }
      }
      if (matchedTalk) break;
    }

    if (bestFaq && bestScore >= 10) {
      return { type: "faq", item: bestFaq };
    }
    if (matchedTalk) {
      return { type: "smalltalk", item: matchedTalk };
    }
    if (bestFaq && bestScore > 0) {
      return { type: "faq", item: bestFaq };
    }
    return null;
  }

  /** Build structured answer DOM fragment */
  function buildAnswerContent(answerObj) {
    const frag = document.createDocumentFragment();

    if (answerObj.title) {
      const titleEl = document.createElement("div");
      titleEl.className = "msg-title";
      titleEl.textContent = answerObj.title;
      frag.appendChild(titleEl);
    }

    if (answerObj.body) {
      const bodyEl = document.createElement("p");
      bodyEl.className = "msg-text";
      bodyEl.textContent = answerObj.body;
      frag.appendChild(bodyEl);
    }

    if (Array.isArray(answerObj.bullets) && answerObj.bullets.length > 0) {
      const ul = document.createElement("ul");
      ul.className = "msg-bullets";
      for (const line of answerObj.bullets) {
        const li = document.createElement("li");
        li.textContent = line;
        ul.appendChild(li);
      }
      frag.appendChild(ul);
    }

    if (answerObj.tip) {
      const tipEl = document.createElement("div");
      tipEl.className = "msg-tip";
      tipEl.textContent = answerObj.tip;
      frag.appendChild(tipEl);
    }

    return frag;
  }

  /** Render static chrome (sidebar, header, quick FAQ chips, composer) */
  function renderChrome() {
    const lang = state.lang;
    const store = STORE_CONFIG[lang];
    const ui = UI_TEXT[lang];

    document.documentElement.lang = store.htmlLang;
    document.title = store.pageTitle;

    els.storePanel.setAttribute("aria-label", ui.ariaStoreInfo);
    els.openInfoBtn.setAttribute("aria-label", ui.ariaOpenInfo);
    els.closeInfoBtn.setAttribute("aria-label", ui.ariaCloseInfo);
    els.quickFaqBar.setAttribute("aria-label", ui.ariaQuickFaq);
    els.chatMessages.setAttribute("aria-label", ui.ariaChatLog);
    if (els.chatInputLabel) {
      els.chatInputLabel.textContent = ui.ariaInputLabel;
    }

    els.brandEyebrow.textContent = store.brandEyebrow;
    els.storeName.textContent = store.storeName;
    els.storeTagline.textContent = store.storeTagline;
    els.demoBadge.textContent = store.demoBadge;
    els.demoTitle.textContent = store.demoTitle;
    els.demoDesc.textContent = store.demoDesc;

    els.storeTags.innerHTML = "";
    for (const tag of store.tags) {
      const span = document.createElement("span");
      span.className = tag.style === "emerald" ? "store-tag is-emerald" : "store-tag";
      span.textContent = tag.text;
      els.storeTags.appendChild(span);
    }

    els.storeInfoList.innerHTML = "";
    for (const card of store.infoCards) {
      const box = document.createElement("div");
      box.className = "store-info-item";

      const labelEl = document.createElement("div");
      labelEl.className = "store-info-label";
      labelEl.textContent = card.label;

      const valEl = document.createElement("div");
      valEl.className = "store-info-value";
      valEl.textContent = card.value;

      box.appendChild(labelEl);
      box.appendChild(valEl);
      els.storeInfoList.appendChild(box);
    }

    els.botName.textContent = store.botName;
    els.botStatus.textContent = store.botStatus;
    els.botSub.textContent = store.botSub;

    els.langEnBtn.classList.toggle("is-active", lang === "en");
    els.langEnBtn.setAttribute("aria-pressed", String(lang === "en"));
    els.langJaBtn.classList.toggle("is-active", lang === "ja");
    els.langJaBtn.setAttribute("aria-pressed", String(lang === "ja"));
    els.langZhBtn.classList.toggle("is-active", lang === "zh");
    els.langZhBtn.setAttribute("aria-pressed", String(lang === "zh"));

    els.resetChatBtn.title = ui.resetTitle;
    els.resetChatBtn.setAttribute("aria-label", ui.resetTitle);

    els.quickFaqLabel.textContent = ui.quickFaqLabel;
    els.toggleFaqBtn.textContent = state.faqCollapsed ? ui.expand : ui.collapse;
    els.toggleFaqBtn.setAttribute("aria-expanded", String(!state.faqCollapsed));
    els.quickFaqBar.classList.toggle("is-collapsed", state.faqCollapsed);

    els.quickFaqList.innerHTML = "";
    for (const faq of FAQ_DATA) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "faq-chip";
      btn.dataset.faqId = faq.id;

      const dot = document.createElement("span");
      dot.className = "faq-chip-dot";
      dot.setAttribute("aria-hidden", "true");

      const text = document.createElement("span");
      text.textContent = faq[lang].label;

      btn.appendChild(dot);
      btn.appendChild(text);
      btn.addEventListener("click", () => handleFaqClick(faq.id));
      els.quickFaqList.appendChild(btn);
    }

    els.chatInput.placeholder = ui.inputPlaceholder;
    els.sendBtn.setAttribute("aria-label", ui.send);
    els.sendBtnText.textContent = ui.send;
    els.composerHint.textContent = ui.composerHint;
  }

  /** Build a single message DOM element (allows incremental append without history flicker) */
  function createMessageNode(msg, animate) {
    const lang = state.lang;
    const store = STORE_CONFIG[lang];
    const ui = UI_TEXT[lang];

    const row = document.createElement("div");
    row.className = `msg-row ${msg.role === "user" ? "is-user" : "is-bot"}${animate ? " is-entering" : ""}`;
    row.dataset.msgId = String(msg.id);

    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";

    if (msg.role === "user") {
      if (msg.kind === "faq_user") {
        const faq = FAQ_DATA.find((f) => f.id === msg.faqId);
        bubble.textContent = faq ? faq[lang].question : msg.text;
      } else {
        bubble.textContent = msg.text;
      }
    } else if (msg.kind === "welcome") {
      bubble.appendChild(
        buildAnswerContent({
          title: ui.welcomeTitle(store),
          body: ui.welcomeBody(store, FAQ_DATA.length)
        })
      );
    } else if (msg.kind === "faq_bot") {
      const faq = FAQ_DATA.find((f) => f.id === msg.faqId);
      if (faq) {
        const sourceTag = document.createElement("div");
        sourceTag.className = "msg-source-tag";
        const dot = document.createElement("span");
        dot.className = "msg-source-dot";
        dot.setAttribute("aria-hidden", "true");
        const txt = document.createElement("span");
        txt.textContent = ui.sourceLabel(faq[lang].label);
        sourceTag.appendChild(dot);
        sourceTag.appendChild(txt);
        bubble.appendChild(sourceTag);

        bubble.appendChild(buildAnswerContent(faq[lang].answer));
        appendAltLangControls(bubble, msg, (targetLang) => faq[targetLang].answer, ui, true);
      }
    } else if (msg.kind === "smalltalk_bot") {
      const talk = SMALL_TALK.find((t) => t.id === msg.talkId);
      if (talk) {
        bubble.appendChild(buildAnswerContent(talk.build(lang)));
        appendAltLangControls(bubble, msg, (targetLang) => talk.build(targetLang), ui, false);
      }
    } else if (msg.kind === "fallback") {
      bubble.appendChild(
        buildAnswerContent({
          title: ui.fallbackTitle,
          body: ui.fallbackBody
        })
      );
      const sugWrap = document.createElement("div");
      sugWrap.className = "inline-suggestions";
      for (const faqId of ["taxfree", "returns", "luggage", "restroom"]) {
        const faq = FAQ_DATA.find((f) => f.id === faqId);
        if (!faq) continue;
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "inline-chip";
        chip.textContent = faq[lang].label;
        chip.addEventListener("click", () => handleFaqClick(faq.id));
        sugWrap.appendChild(chip);
      }
      const staffChip = document.createElement("button");
      staffChip.type = "button";
      staffChip.className = "handoff-btn";
      staffChip.textContent = ui.talkToStaff;
      staffChip.addEventListener("click", handleStaffHandoff);
      sugWrap.appendChild(staffChip);
      bubble.appendChild(sugWrap);
    }

    const meta = document.createElement("div");
    meta.className = "msg-meta";
    meta.textContent = `${msg.role === "user" ? ui.userSender : store.botName} · ${msg.time}`;

    row.appendChild(bubble);
    row.appendChild(meta);
    return row;
  }

  /** Inline side-by-side comparison toggles + helpfulness feedback (Intercom Fin pattern) */
  function appendAltLangControls(bubble, msg, getAnswerForLang, ui, includeFeedback) {
    const otherLangs = SUPPORTED_LANGS.filter((l) => l !== state.lang);
    const actions = document.createElement("div");
    actions.className = "msg-actions";

    for (const targetLang of otherLangs) {
      const isOpen = msg.altLang === targetLang;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `translate-btn${isOpen ? " is-active" : ""}`;
      btn.setAttribute("aria-pressed", String(isOpen));
      btn.textContent = ui.compareBtn(LANG_LABELS[targetLang], isOpen);
      btn.addEventListener("click", () => {
        msg.altLang = msg.altLang === targetLang ? null : targetLang;
        updateMessageNodeInPlace(msg, targetLang);
      });
      actions.appendChild(btn);
    }

    if (includeFeedback) {
      const fbGroup = document.createElement("div");
      fbGroup.className = "msg-feedback-group";

      const fbBtn = document.createElement("button");
      fbBtn.type = "button";
      const isLiked = msg.feedback === "up";
      fbBtn.className = `feedback-btn${isLiked ? " is-selected" : ""}`;
      fbBtn.setAttribute("aria-pressed", String(isLiked));
      fbBtn.textContent = isLiked ? `✓ ${ui.helpfulThanks}` : `👍 ${ui.helpfulYes}`;
      fbBtn.addEventListener("click", () => {
        msg.feedback = msg.feedback === "up" ? null : "up";
        updateMessageNodeInPlace(msg, null);
      });
      fbGroup.appendChild(fbBtn);
      actions.appendChild(fbGroup);
    }

    bubble.appendChild(actions);

    if (msg.altLang && msg.altLang !== state.lang) {
      const altBox = document.createElement("div");
      altBox.className = "alt-lang-box";
      altBox.setAttribute("lang", STORE_CONFIG[msg.altLang].htmlLang);

      const tag = document.createElement("span");
      tag.className = "alt-lang-tag";
      tag.textContent = LANG_LABELS[msg.altLang];
      altBox.appendChild(tag);
      altBox.appendChild(buildAnswerContent(getAnswerForLang(msg.altLang)));
      bubble.appendChild(altBox);
    }
  }

  function handleStaffHandoff() {
    const ui = UI_TEXT[state.lang];
    appendMessage({
      id: msgIdCounter++,
      role: "user",
      kind: "free_user",
      text: ui.talkToStaff,
      time: getTimeString()
    });
    enqueueBotReply({
      kind: "smalltalk_bot",
      talkId: "staff"
    });
  }

  /** Replace a single message node in place (preserves focus & avoids history flicker) */
  function updateMessageNodeInPlace(msg, restoreFocusLang) {
    const existing = els.chatMessages.querySelector(`.msg-row[data-msg-id="${msg.id}"]`);
    if (!existing) return;
    const replacement = createMessageNode(msg, false);
    existing.replaceWith(replacement);

    if (restoreFocusLang) {
      const btns = replacement.querySelectorAll(".translate-btn");
      const otherLangs = SUPPORTED_LANGS.filter((l) => l !== state.lang);
      const idx = otherLangs.indexOf(restoreFocusLang);
      if (idx >= 0 && btns[idx]) {
        btns[idx].focus({ preventScroll: true });
      }
    }
  }

  function createTypingNode() {
    const typingRow = document.createElement("div");
    typingRow.className = "msg-row is-bot is-entering";
    typingRow.id = "typingIndicatorRow";
    typingRow.innerHTML = `
      <div class="msg-bubble">
        <div class="typing-dots" aria-label="typing">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;
    return typingRow;
  }

  function removeTypingNode() {
    const existing = document.getElementById("typingIndicatorRow");
    if (existing) existing.remove();
  }

  function scrollNewMessageIntoView(node) {
    if (!node) return;
    // Keep the top of a tall bot reply visible on compact screens
    const container = els.chatMessages;
    const msgHeight = node.offsetHeight;
    if (msgHeight > container.clientHeight * 0.72) {
      container.scrollTop = Math.max(0, node.offsetTop - 12);
    } else {
      container.scrollTop = container.scrollHeight;
    }
  }

  /** Append one new message cleanly without re-rendering prior history */
  function appendMessage(msg) {
    state.messages.push(msg);
    removeTypingNode();
    const node = createMessageNode(msg, true);
    els.chatMessages.appendChild(node);
    if (state.isTyping) {
      els.chatMessages.appendChild(createTypingNode());
    }
    scrollNewMessageIntoView(node);
  }

  /** Full re-render ONLY when switching language or resetting chat (no flicker animation) */
  function renderAllMessages(scrollToBottom) {
    const prevScrollTop = els.chatMessages.scrollTop;
    els.chatMessages.innerHTML = "";
    for (const msg of state.messages) {
      els.chatMessages.appendChild(createMessageNode(msg, false));
    }
    if (state.isTyping) {
      els.chatMessages.appendChild(createTypingNode());
    }
    if (scrollToBottom) {
      els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
    } else {
      els.chatMessages.scrollTop = prevScrollTop;
    }
  }

  /** FIFO reply queue so rapid double-clicks never drop an answer */
  function enqueueBotReply(payload) {
    state.replyQueue.push(payload);
    if (!state.isTyping) {
      processReplyQueue();
    }
  }

  function processReplyQueue() {
    if (state.replyQueue.length === 0) {
      state.isTyping = false;
      removeTypingNode();
      return;
    }

    state.isTyping = true;
    removeTypingNode();
    const typingNode = createTypingNode();
    els.chatMessages.appendChild(typingNode);
    els.chatMessages.scrollTop = els.chatMessages.scrollHeight;

    const nextPayload = state.replyQueue.shift();
    typingTimer = setTimeout(() => {
      typingTimer = null;
      state.isTyping = false;
      appendMessage({
        id: msgIdCounter++,
        role: "bot",
        time: getTimeString(),
        altLang: null,
        ...nextPayload
      });

      if (state.replyQueue.length > 0) {
        processReplyQueue();
      }
    }, 240);
  }

  function handleFaqClick(faqId) {
    const faq = FAQ_DATA.find((f) => f.id === faqId);
    if (!faq) return;

    appendMessage({
      id: msgIdCounter++,
      role: "user",
      kind: "faq_user",
      faqId: faq.id,
      text: faq[state.lang].question,
      time: getTimeString()
    });

    enqueueBotReply({
      kind: "faq_bot",
      faqId: faq.id
    });
  }

  function handleUserSubmit(event) {
    event.preventDefault();
    const raw = els.chatInput.value.trim();
    if (!raw) return;

    els.chatInput.value = "";
    appendMessage({
      id: msgIdCounter++,
      role: "user",
      kind: "free_user",
      text: raw,
      time: getTimeString()
    });

    const matched = findBestMatch(raw);
    if (matched && matched.type === "faq") {
      enqueueBotReply({ kind: "faq_bot", faqId: matched.item.id });
    } else if (matched && matched.type === "smalltalk") {
      enqueueBotReply({ kind: "smalltalk_bot", talkId: matched.item.id });
    } else {
      enqueueBotReply({ kind: "fallback" });
    }
  }

  function setLanguage(nextLang) {
    if (!SUPPORTED_LANGS.includes(nextLang) || state.lang === nextLang) return;
    state.lang = nextLang;

    // Clear alt-language drawer if it matches the newly selected primary language
    for (const msg of state.messages) {
      if (msg.altLang === nextLang) {
        msg.altLang = null;
      }
    }

    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch (_) {}

    if (els.appShell) {
      els.appShell.classList.remove("is-lang-switching");
      void els.appShell.offsetWidth;
      els.appShell.classList.add("is-lang-switching");
      if (langAnimTimer) clearTimeout(langAnimTimer);
      langAnimTimer = setTimeout(() => {
        els.appShell.classList.remove("is-lang-switching");
      }, 220);
    }

    renderChrome();
    renderAllMessages(false);
  }

  function resetConversation() {
    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }
    state.replyQueue = [];
    state.isTyping = false;
    state.messages = [
      {
        id: msgIdCounter++,
        role: "bot",
        kind: "welcome",
        time: getTimeString()
      }
    ];
    renderAllMessages(true);
  }

  function isMobileViewport() {
    return window.matchMedia("(max-width: 860px)").matches;
  }

  function setStoreDrawer(open) {
    const shouldOpen = Boolean(open) && isMobileViewport();
    els.storePanel.classList.toggle("is-open", shouldOpen);
    els.panelBackdrop.hidden = !shouldOpen;
    els.openInfoBtn.setAttribute("aria-expanded", String(shouldOpen));
    syncDrawerAccessibility(shouldOpen);

    if (shouldOpen) {
      els.closeInfoBtn.focus();
    } else if (document.activeElement === els.closeInfoBtn) {
      els.openInfoBtn.focus();
    }
  }

  function syncDrawerAccessibility(isOpen) {
    if (isMobileViewport()) {
      const hidden = !isOpen;
      els.storePanel.setAttribute("aria-hidden", String(hidden));
      if ("inert" in els.storePanel) {
        els.storePanel.inert = hidden;
      }
    } else {
      els.storePanel.removeAttribute("aria-hidden");
      if ("inert" in els.storePanel) {
        els.storePanel.inert = false;
      }
      els.storePanel.classList.remove("is-open");
      els.panelBackdrop.hidden = true;
      els.openInfoBtn.setAttribute("aria-expanded", "false");
    }
  }

  // Event bindings
  els.langEnBtn.addEventListener("click", () => setLanguage("en"));
  els.langJaBtn.addEventListener("click", () => setLanguage("ja"));
  els.langZhBtn.addEventListener("click", () => setLanguage("zh"));
  els.resetChatBtn.addEventListener("click", resetConversation);
  els.chatForm.addEventListener("submit", handleUserSubmit);

  els.toggleFaqBtn.addEventListener("click", () => {
    state.faqCollapsed = !state.faqCollapsed;
    renderChrome();
  });

  els.openInfoBtn.addEventListener("click", () => setStoreDrawer(true));
  els.closeInfoBtn.addEventListener("click", () => setStoreDrawer(false));
  els.panelBackdrop.addEventListener("click", () => setStoreDrawer(false));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && els.storePanel.classList.contains("is-open")) {
      setStoreDrawer(false);
    }
  });

  window.addEventListener("resize", () => {
    syncDrawerAccessibility(els.storePanel.classList.contains("is-open"));
  });

  // Expose matching helper for automated verification without polluting UI
  window.__CHATBOT_DEMO__ = {
    findBestMatch,
    getState: () => ({
      lang: state.lang,
      messageCount: state.messages.length,
      queueLength: state.replyQueue.length
    })
  };

  // Initial boot
  renderChrome();
  syncDrawerAccessibility(false);
  resetConversation();
})();
