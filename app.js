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
    brandName: "Shaun Automation",
    brandTagline: "AI Customer Service",
    storeName: "TOKYO SELECT — Asakusa",
    storeTagline: "Tokyo lifestyle goods and souvenirs",
    botName: "Concierge AI",
    botStatus: "Instant replies",
    botSub: "Hours · Tax-Free · Payments · Returns · Restroom · Access",
    demoPhone: "03-XXXX-XXXX (demo number)",
    tags: [
      { text: "Fictional demo store", style: "accent" },
      { text: "EN / JA / ZH", style: "emerald" }
    ],
    infoCards: [
      { label: "Hours", value: "Daily 10:00–21:00" },
      { label: "Location", value: "Asakusa, Taito-ku, Tokyo" },
      { label: "Tax-Free", value: "Pay the tax-included price; tax is refunded after customs confirmation when you leave Japan. Passport required." },
      { label: "Payments", value: "Cards, Alipay, WeChat Pay, PayPay, transit IC cards, yen cash" }
    ],
    demoBadge: "DEMO",
    demoTitle: "About this demo",
    demoDesc:
      "This store is fictional: hours, address, phone, Wi-Fi and products are sample data. Replies come from a prepared FAQ that works offline. Your own FAQ, or a live AI model, can be connected."
  },
  ja: {
    htmlLang: "ja",
    pageTitle: "Shaun Automation — AIカスタマーサービス | TOKYO SELECT デモ",
    brandName: "Shaun Automation",
    brandTagline: "AIカスタマーサービス",
    storeName: "TOKYO SELECT 浅草店",
    storeTagline: "東京の生活雑貨とお土産の店",
    botName: "AIコンシェルジュ",
    botStatus: "すぐに回答",
    botSub: "営業時間・免税・お支払い・返品・お手洗い・アクセス",
    demoPhone: "03-XXXX-XXXX（デモ用番号）",
    tags: [
      { text: "架空のデモ店舗", style: "accent" },
      { text: "日・英・中 対応", style: "emerald" }
    ],
    infoCards: [
      { label: "営業時間", value: "毎日 10:00～21:00" },
      { label: "所在地", value: "東京都台東区浅草" },
      { label: "免税", value: "税込価格でお支払い後、出国時の税関確認を経て消費税相当額を返金。パスポートが必要です。" },
      { label: "お支払い", value: "クレジットカード、Alipay、WeChat Pay、PayPay、交通系IC、現金（日本円）" }
    ],
    demoBadge: "デモ",
    demoTitle: "このデモについて",
    demoDesc:
      "掲載店舗は架空です。営業時間・住所・電話番号・Wi-Fi・商品はすべてサンプルです。回答は登録済みのFAQから表示され、オフラインでも動作します。実際の店舗のFAQや生成AIとの連携にも対応できます。"
  },
  zh: {
    htmlLang: "zh-CN",
    pageTitle: "Shaun Automation — AI 智能客服 | TOKYO SELECT 演示",
    brandName: "Shaun Automation",
    brandTagline: "AI 智能客服",
    storeName: "TOKYO SELECT 浅草店",
    storeTagline: "东京生活杂货与伴手礼",
    botName: "AI 导购助手",
    botStatus: "即时回复",
    botSub: "营业时间 · 免税 · 支付 · 退换货 · 洗手间 · 交通",
    demoPhone: "03-XXXX-XXXX（演示号码）",
    tags: [
      { text: "虚构演示门店", style: "accent" },
      { text: "中 / 日 / 英 三语", style: "emerald" }
    ],
    infoCards: [
      { label: "营业时间", value: "每天 10:00–21:00" },
      { label: "地址", value: "东京都台东区浅草" },
      { label: "免税", value: "先按含税价付款，离境时经海关确认后退还消费税。需出示护照。" },
      { label: "支付方式", value: "银行卡、支付宝、微信支付、PayPay、交通卡、日元现金" }
    ],
    demoBadge: "演示",
    demoTitle: "关于本演示",
    demoDesc:
      "本店为虚构门店，营业时间、地址、电话、Wi-Fi 和商品均为示例数据。回答来自预先整理的常见问题，离线也能使用；可替换为您自己的问答，也可接入 AI 大模型。"
  }
};

/* ============================================================================
 * 2. Multilingual FAQ Knowledge Base (9 core retail topics)
 *    Keyword fields (see findBestMatch in Section 5):
 *      - actionKeywords:  what the customer wants to DO; outranks topic nouns
 *                         ("return a souvenir" is about returns, not souvenirs)
 *      - strongKeywords:  high-intent topic terms
 *      - nonTaxKeywords:  strong, but ignored when the question mentions tax
 *                         ("refund" vs "tax refund")
 *      - normalKeywords:  secondary topic terms
 *      - weakKeywords:    generic words like "time" / "where" (tie-breakers only)
 *      - maskPhrases:     phrases to ignore for this topic ("sim card" is not payment)
 *    Bullets accept a plain string or { lead, text }. Set ordered: true for steps.
 * ========================================================================== */
const FAQ_DATA = [
  {
    id: "hours",
    strongKeywords: [
      "business hours", "opening hours", "open hours", "closing time", "what time do you open",
      "what time do you close", "open", "opens", "close", "closes", "closed", "closing", "opening", "holiday", "holidays",
      "new year", "new years",
      "营业时间", "营业", "开门", "关门", "关店", "开店", "打烊", "公休", "休息日", "节假日", "几点关", "几点开", "今天开", "元旦",
      "営業時間", "営業", "開店", "閉店", "定休", "休み", "何時まで営業", "何時から", "開いて", "開き", "閉まり", "閉まる",
      "やってます", "やっています", "年末年始", "元日", "正月"
    ],
    normalKeywords: [
      "weekend", "weekends", "morning", "evening", "sunday", "sundays", "monday", "mondays", "saturday", "saturdays",
      "周末", "周日", "周六", "星期天", "星期日", "早上", "晚上", "土日", "祝日", "日曜", "土曜", "月曜"
    ],
    weakKeywords: ["hours", "time", "when", "时间", "几点", "時間", "何時", "いつ"],
    maskPhrases: ["close to", "good morning", "good evening"],
    en: {
      label: "Business Hours",
      question: "What are your business hours?",
      answer: {
        title: "Business Hours",
        body: "We're open every day from 10:00 to 21:00, including weekends and Japanese public holidays.",
        bullets: [
          { lead: "Tax-free purchases", text: "Please come to the register by 20:30." },
          { lead: "New Year's Day (January 1)", text: "11:00–19:00." },
          { lead: "Quietest time", text: "Weekdays, 10:30–14:00." }
        ],
        tip: "Need tax-free paperwork or gift wrapping? Arriving by 20:00 gives you plenty of time."
      }
    },
    ja: {
      label: "営業時間",
      question: "営業時間を教えてください。",
      answer: {
        title: "営業時間のご案内",
        body: "毎日10:00～21:00に営業しております。土日・祝日も休まず営業いたします。",
        bullets: [
          { lead: "免税でのお買い物", text: "20:30までにレジへお越しください。" },
          { lead: "元日（1月1日）", text: "11:00～19:00の短縮営業です。" },
          { lead: "比較的空いている時間帯", text: "平日の10:30～14:00頃です。" }
        ],
        tip: "免税のお手続きやギフト包装をご希望の場合は、20:00頃までのご来店がおすすめです。"
      }
    },
    zh: {
      label: "营业时间",
      question: "请问店铺的营业时间是几点到几点？",
      answer: {
        title: "营业时间",
        body: "每天 10:00–21:00 营业，周末和日本法定节假日照常营业。",
        bullets: [
          { lead: "免税购物", text: "请在 20:30 前到收银台办理。" },
          { lead: "元旦（1 月 1 日）", text: "营业时间缩短为 11:00–19:00。" },
          { lead: "人较少的时段", text: "工作日 10:30–14:00。" }
        ],
        tip: "如需办理免税或礼品包装，建议 20:00 前到店。"
      }
    }
  },
  {
    // Facts checked 2026-12-29 against the Japan Tourism Agency traveler page:
    // https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00028.html
    id: "taxfree",
    actionKeywords: ["tax refund", "tax refunds", "退税", "退消费税", "税金は戻", "免税手続き", "办免税", "办理免税", "免税办理"],
    strongKeywords: [
      "tax-free", "tax free", "taxfree", "duty-free", "duty free", "vat",
      "customs", "passport", "consumption tax",
      "免税", "消费税", "护照", "海关", "先付后退",
      "めんぜい", "タックスフリー", "消費税", "パスポート", "税関", "リファンド"
    ],
    normalKeywords: ["airport", "departure", "机场", "出境", "离境", "空港", "出国"],
    weakKeywords: ["tax", "税"],
    en: {
      label: "Tax-Free",
      question: "How does tax-free shopping work?",
      answer: {
        title: "Tax-Free Shopping: Pay First, Refund After Customs",
        body: "You pay the tax-included price in store. The consumption tax is refunded after customs confirms, as you leave Japan, that you are taking your purchases with you.",
        ordered: true,
        bullets: [
          { lead: "In store", text: "Show your passport and register how you'd like to receive the refund. The same-day total must be ¥5,000 or more before tax." },
          { lead: "At the airport or seaport", text: "Within 90 days of purchase, scan your passport at a tax-free kiosk before you check in your luggage. Keep every item with you, as customs may ask to see them." },
          { lead: "After customs confirmation", text: "Your refund is sent through the method you registered. Nothing is deducted at the register." }
        ],
        tip: "Don't use food, drinks, cosmetics or medicine before you leave Japan. If any of them has been used, or any item is missing, nothing on that receipt can be refunded. These rules apply to purchases from November 1, 2026."
      }
    },
    ja: {
      label: "免税手続き",
      question: "免税手続きの流れを教えてください。",
      answer: {
        title: "免税でのお買い物（リファンド方式）",
        body: "店頭では税込価格でお支払いいただきます。ご出国時に税関で商品の持ち出しが確認された後、消費税相当額が返金されます。",
        ordered: true,
        bullets: [
          { lead: "ご購入時", text: "パスポートをご提示のうえ、返金方法をご登録ください。同じ日のお買い上げ合計が税抜5,000円以上で対象となります。" },
          { lead: "ご出国時", text: "ご購入日から90日以内に、空港・港の免税手続用端末でパスポートを読み取り、税関の確認を受けてください。お手荷物を預ける前に、購入品をすべてお持ちの状態でお手続きください。" },
          { lead: "税関の確認後", text: "ご登録の方法で返金されます。レジでの値引きはございません。" }
        ],
        tip: "食品・飲料・化粧品・医薬品は、ご出国まで使用しないでください。一部でも使用した場合や、購入品が1点でも手元にない場合は、そのレシート全体が返金の対象外となります。2026年11月1日以降のご購入分に適用される制度です。"
      }
    },
    zh: {
      label: "免税办理",
      question: "免税怎么办理？需要带什么？",
      answer: {
        title: "免税购物（先付后退方式）",
        body: "在店内先按含税价付款；离境时，经海关确认您将商品带出日本后，再退还相当于消费税的金额。",
        ordered: true,
        bullets: [
          { lead: "购买时", text: "请出示护照，并登记退款方式。当天在本店购物满 5,000 日元（不含税）即可办理。" },
          { lead: "离境时", text: "自购买之日起 90 天内，在机场或港口的免税手续用终端扫描护照，完成海关确认。请在托运行李之前办理，并随身带齐所有商品。" },
          { lead: "海关确认后", text: "退款会退到您登记的收款方式，收银台不会当场减免。" }
        ],
        tip: "食品、饮料、化妆品和药品，离境前请不要使用。只要用过其中一件，或有任何一件商品不在身边，整张小票都无法退款。此规定适用于 2026 年 11 月 1 日起购买的商品。"
      }
    }
  },
  {
    id: "payment",
    strongKeywords: [
      "payment", "payments", "pay", "paying", "alipay", "wechat", "wechat pay", "unionpay",
      "credit card", "credit cards", "debit card", "debit cards", "visa", "mastercard", "jcb", "amex", "paypay",
      "apple pay", "contactless", "suica", "pasmo", "icoca", "cash", "ic card", "ic cards",
      "支付", "付款", "付钱", "结账", "支付宝", "微信", "银联", "刷卡", "信用卡", "银行卡", "现金", "西瓜卡", "扫码",
      "支払い", "支払い方法", "お支払い", "決済", "払え", "払い", "カード", "クレカ", "クレジットカード", "現金", "電子マネー", "交通系", "ペイ"
    ],
    normalKeywords: ["card", "cards", "qr", "yen", "jpy", "yuan", "rmb", "日元", "人民币", "円"],
    weakKeywords: [],
    maskPhrases: ["sim card", "sim cards", "simカード", "sim卡", "ポイントカード", "ギフトカード", "under 1000 yen", "yen or less"],
    en: {
      label: "Payment Methods",
      question: "Which payment methods do you accept?",
      answer: {
        title: "Payment Methods",
        body: "We accept major cards, mobile wallets, Japanese transit IC cards and cash.",
        bullets: [
          { lead: "Cards", text: "Visa, Mastercard, JCB, American Express, UnionPay." },
          { lead: "Mobile", text: "Apple Pay, PayPay, Alipay, WeChat Pay." },
          { lead: "Transit IC and cash", text: "Suica, PASMO, ICOCA and Japanese yen." }
        ],
        tip: "Contactless payment is available at every register."
      }
    },
    ja: {
      label: "お支払い方法",
      question: "利用できるお支払い方法を教えてください。",
      answer: {
        title: "お支払い方法",
        body: "各種カード、スマートフォン決済、交通系ICカード、現金をご利用いただけます。",
        bullets: [
          { lead: "カード", text: "Visa、Mastercard、JCB、American Express、銀聯（UnionPay）" },
          { lead: "スマートフォン決済", text: "Apple Pay、PayPay、Alipay、WeChat Pay" },
          { lead: "交通系IC・現金", text: "Suica、PASMO、ICOCA、日本円" }
        ],
        tip: "すべてのレジでタッチ決済をご利用いただけます。"
      }
    },
    zh: {
      label: "支付方式",
      question: "支持支付宝、微信或银行卡付款吗？",
      answer: {
        title: "支付方式",
        body: "可以使用移动支付、银行卡、日本交通卡和现金。",
        bullets: [
          { lead: "移动支付", text: "支付宝、微信支付、PayPay、Apple Pay。" },
          { lead: "银行卡", text: "银联、Visa、Mastercard、JCB、美国运通。" },
          { lead: "交通卡和现金", text: "Suica、PASMO、ICOCA，以及日元现金。" }
        ],
        tip: "所有收银台都支持感应支付。"
      }
    }
  },
  {
    id: "returns",
    actionKeywords: [
      "return", "returns", "returned", "returning", "exchange", "exchanges", "exchanged", "money back", "send back", "send it back", "send this back", "take it back",
      "退货", "换货", "退换", "可以退", "能退", "可以换", "能换", "想退", "想换", "要退", "要换", "退掉", "调换",
      "返品", "交換", "へんぴん", "取り替え"
    ],
    strongKeywords: [
      "broken", "damaged", "defective", "faulty", "wrong item", "wrong size", "cancel", "replacement", "doesn t work", "not working",
      "退", "坏了", "破损", "有问题", "质量问题", "买错", "瑕疵",
      "壊れ", "不良品", "破損", "キャンセル", "間違え", "問題がある"
    ],
    nonTaxKeywords: ["refund", "refunds", "refunded", "refundable", "退款", "返金"],
    normalKeywords: ["receipt", "unopened", "小票", "凭证", "レシート", "未開封"],
    weakKeywords: [],
    maskPhrases: [
      "退税", "退消费税", "退还消费税", "tax refund", "return to", "return ticket",
      "换钱", "换外币", "换汇", "换乘", "兑换", "exchange money", "exchange rate", "currency exchange", "money exchange", "exchange currency",
      "外貨", "両替"
    ],
    en: {
      label: "Returns",
      question: "Can I return or exchange an item?",
      answer: {
        title: "Returns & Exchanges",
        body: "Yes. Bring unopened, unused items back within 7 days of purchase with the original receipt.",
        bullets: [
          { lead: "What to bring", text: "The item, the receipt and the card or payment method you used." },
          { lead: "Tax-free purchases", text: "Also bring your passport so we can correct your purchase record." },
          { lead: "Can't be returned", text: "Opened food, opened personal-care items and final-sale goods, unless they are defective." }
        ],
        tip: "Damaged or defective item? Tell our staff and we'll arrange a replacement or refund."
      }
    },
    ja: {
      label: "返品・交換",
      question: "商品の返品や交換はできますか？",
      answer: {
        title: "返品・交換について",
        body: "はい。未開封・未使用の商品に限り、ご購入日から7日以内にレシートをお持ちいただければ、店頭で承ります。",
        bullets: [
          { lead: "お持ちいただくもの", text: "商品、レシート、お支払いに使用したカードなど。" },
          { lead: "免税でご購入の場合", text: "購入記録を訂正するため、パスポートもお持ちください。" },
          { lead: "お受けできないもの", text: "開封済みの食品・パーソナルケア用品、セール品（不良品を除く）。" }
        ],
        tip: "破損や不具合があった場合は、スタッフまでお申し付けください。交換または返金にて対応いたします。"
      }
    },
    zh: {
      label: "退换货",
      question: "商品可以退货或换货吗？",
      answer: {
        title: "退换货说明",
        body: "可以。商品未拆封、未使用，自购买之日起 7 天内凭购物小票到店办理。",
        bullets: [
          { lead: "需要携带", text: "商品、购物小票，以及付款时使用的银行卡等。" },
          { lead: "免税购买的商品", text: "请同时带上护照，以便更正购买记录。" },
          { lead: "不能退换", text: "已拆封的食品和个人护理用品、特价商品（质量问题除外）。" }
        ],
        tip: "商品破损或有质量问题，请告诉店员，我们会为您更换或退款。"
      }
    }
  },
  {
    id: "wifi",
    strongKeywords: [
      "wifi", "wi-fi", "wi fi", "ssid", "internet", "hotspot", "free wifi",
      "无线网", "无线", "上网", "连网", "热点", "网络", "网路",
      "ワイファイ", "わいふぁい", "ネット", "インターネット", "無料wifi", "無料ワイファイ"
    ],
    normalKeywords: ["password", "network", "密码", "パスワード", "signal", "信号", "接続"],
    weakKeywords: [],
    en: {
      label: "Free Wi-Fi",
      question: "Do you have free Wi-Fi in the store?",
      answer: {
        title: "Free In-Store Wi-Fi",
        body: "Yes. Free Wi-Fi is available throughout the store, with no sign-up.",
        bullets: [
          { lead: "Network", text: "TOKYO_SELECT_FreeWiFi (sample)" },
          { lead: "Password", text: "tokyoselect (sample)" },
          { lead: "QR code", text: "Scan the Wi-Fi card at the entrance or register." }
        ],
        tip: "Handy for maps, translation apps and messaging your travel companions."
      }
    },
    ja: {
      label: "無料Wi-Fi",
      question: "店内で無料Wi-Fiは使えますか？",
      answer: {
        title: "店内無料Wi-Fi",
        body: "はい。全フロアで無料Wi-Fiをご利用いただけます。登録は不要です。",
        bullets: [
          { lead: "ネットワーク名", text: "TOKYO_SELECT_FreeWiFi（サンプル）" },
          { lead: "パスワード", text: "tokyoselect（サンプル）" },
          { lead: "QRコード", text: "入口またはレジ横のWi-Fiカードを読み取ってください。" }
        ],
        tip: "地図や翻訳アプリのご利用、お連れ様とのご連絡にお役立てください。"
      }
    },
    zh: {
      label: "免费 Wi-Fi",
      question: "店里有免费 Wi-Fi 吗？密码是什么？",
      answer: {
        title: "店内免费 Wi-Fi",
        body: "有。全店都可以使用免费 Wi-Fi，无需注册。",
        bullets: [
          { lead: "网络名称", text: "TOKYO_SELECT_FreeWiFi（示例）" },
          { lead: "密码", text: "tokyoselect（示例）" },
          { lead: "二维码", text: "扫描入口处或收银台旁的 Wi-Fi 卡片即可连接。" }
        ],
        tip: "方便您查地图、用翻译软件，或联系同行的朋友。"
      }
    }
  },
  {
    id: "luggage",
    strongKeywords: [
      "luggage", "baggage", "suitcase", "suitcases", "storage", "locker", "lockers",
      "bag drop", "carry-on", "store my bag", "store my bags", "leave my bag", "leave my bags",
      "行李", "行李箱", "寄存", "存包", "寄放", "箱子", "储物柜", "拉杆箱", "大包", "放行李",
      "手荷物", "預かり", "預け", "スーツケース", "キャリー", "ロッカー", "荷物"
    ],
    normalKeywords: ["bag", "bags", "cloak", "取件", "引き取り"],
    weakKeywords: ["time", "when", "时间", "几点", "時間", "何時"],
    maskPhrases: ["shopping bag", "shopping bags", "paper bag", "paper bags", "plastic bag", "plastic bags", "gift bag", "gift bags"],
    en: {
      label: "Luggage Storage",
      question: "Can I leave my suitcase while shopping?",
      answer: {
        title: "Luggage Storage",
        body: "Yes. While you shop, we'll keep your bags at the 1F Service Desk free of charge.",
        bullets: [
          { lead: "Size", text: "Suitcases up to 28 inches, carry-ons and shopping bags." },
          { lead: "Pickup", text: "Show the numbered tag you receive at drop-off." },
          { lead: "Last pickup", text: "20:45 the same day. We can't keep bags overnight." }
        ],
        tip: "Keep your passport, wallet and phone with you. You'll need your passport for tax-free shopping."
      }
    },
    ja: {
      label: "手荷物預かり",
      question: "スーツケースなどの手荷物は預けられますか？",
      answer: {
        title: "手荷物のお預かり",
        body: "はい。お買い物中は、1階サービスカウンターで無料でお預かりいたします。",
        bullets: [
          { lead: "サイズ", text: "28インチまでのスーツケース、機内持ち込みバッグ、お買い物袋。" },
          { lead: "お引き取り", text: "お預かりの際にお渡しする番号札をご提示ください。" },
          { lead: "最終お引き取り", text: "当日20:45まで。翌日以降のお預かりはできません。" }
        ],
        tip: "パスポート、お財布、スマートフォンはお手元にお持ちください。免税でのお買い物にはパスポートが必要です。"
      }
    },
    zh: {
      label: "行李寄存",
      question: "可以免费寄存行李箱吗？最晚几点取？",
      answer: {
        title: "行李寄存",
        body: "可以。购物期间，您可以把行李免费寄存在 1 楼服务台。",
        bullets: [
          { lead: "尺寸", text: "28 寸及以下的行李箱、登机箱和购物袋。" },
          { lead: "取行李", text: "请出示寄存时领取的号码牌。" },
          { lead: "最晚取件", text: "当天 20:45，不能隔夜寄存。" }
        ],
        tip: "护照、钱包和手机请随身携带，免税购物时需要出示护照。"
      }
    }
  },
  {
    id: "recommend",
    strongKeywords: [
      "recommend", "recommendation", "recommendations", "popular", "best seller", "best sellers", "bestseller", "bestsellers",
      "souvenir", "souvenirs", "gift", "gifts", "must buy", "top picks", "what should i buy", "what to buy",
      "推荐", "必买", "热销", "人气", "好物", "伴手礼", "特产", "礼物", "手信", "买什么", "买点什么",
      "おすすめ", "オススメ", "お勧め", "人気", "お土産", "おみやげ", "ランキング", "売れ筋", "ギフト", "定番"
    ],
    normalKeywords: ["tea", "matcha", "craft", "stationery", "抹茶", "文具", "和菓子"],
    weakKeywords: ["product", "products", "item", "items", "buy", "商品"],
    maskPhrases: ["ギフトカード"],
    en: {
      label: "Popular Picks",
      question: "What are your most popular gifts and souvenirs?",
      answer: {
        title: "Popular Gifts & Souvenirs",
        body: "Three categories visitors choose most often:",
        bullets: [
          { lead: "Sweets and tea", text: "Uji matcha langue de chat, roasted hojicha sets, seasonal wagashi." },
          { lead: "Craft and living", text: "Mino-ware mugs, light sun-and-rain folding umbrellas, tenugui cotton cloths." },
          { lead: "Stationery", text: "Fountain-pen-friendly notebooks, washi tape sets, brass clips." }
        ],
        tip: "Tell our staff your budget and who it's for, and they'll suggest a set. Gift bags are free."
      }
    },
    ja: {
      label: "おすすめ商品",
      question: "人気の定番商品やおすすめのお土産はありますか？",
      answer: {
        title: "人気のギフト・お土産",
        body: "特に人気の3つのカテゴリーをご紹介します。",
        bullets: [
          { lead: "お菓子・お茶", text: "宇治抹茶のラングドシャ、ほうじ茶セット、季節の和菓子" },
          { lead: "工芸品・生活雑貨", text: "美濃焼のマグカップ、軽量の晴雨兼用折りたたみ傘、手ぬぐい" },
          { lead: "文具", text: "万年筆に適したノート、和紙テープセット、真鍮クリップ" }
        ],
        tip: "ご予算や贈る相手をスタッフにお伝えいただければ、詰め合わせをご提案します。ギフト袋は無料です。"
      }
    },
    zh: {
      label: "人气推荐",
      question: "店里有哪些受欢迎的人气伴手礼推荐？",
      answer: {
        title: "人气礼物与伴手礼",
        body: "最受游客欢迎的三类商品：",
        bullets: [
          { lead: "点心与茶", text: "宇治抹茶猫舌饼干、焙茶礼盒、当季和果子。" },
          { lead: "工艺与生活杂货", text: "美浓烧马克杯、轻便晴雨两用折叠伞、日式手拭巾。" },
          { lead: "文具", text: "适合钢笔书写的笔记本、和纸胶带套装、黄铜夹。" }
        ],
        tip: "告诉店员预算和送礼对象，我们可以帮您搭配。礼品袋免费提供。"
      }
    }
  },
  {
    id: "access",
    strongKeywords: [
      "address", "location", "located", "directions", "how to get", "how do i get to", "how can i get to", "subway", "station", "train",
      "map", "access", "nearest station", "get there", "how far",
      "where is the store", "where is the shop", "where is your store", "where is your shop", "where are you",
      "地址", "交通", "怎么去", "怎么走", "怎么到", "路线", "地铁", "车站", "地图", "位置", "多远", "店在哪",
      "アクセス", "住所", "行き方", "最寄り駅", "駅", "地図", "道順", "お店はどこ", "店舗はどこ"
    ],
    normalKeywords: ["asakusa", "walk", "exit", "nearby", "浅草", "附近", "出口", "步行", "徒歩", "最寄り"],
    weakKeywords: ["where", "在哪", "哪里", "どこ", "場所"],
    en: {
      label: "Location & Access",
      question: "Where are you located and how do I get there?",
      answer: {
        title: "Location & Access",
        body: "We're in central Asakusa, a few minutes' walk from Asakusa Station.",
        bullets: [
          { lead: "Address", text: "Asakusa, Taito-ku, Tokyo (fictional store, so no street number)." },
          { lead: "Tokyo Metro Ginza Line", text: "About 2 minutes on foot from Asakusa Station." },
          { lead: "Toei Asakusa Line", text: "About 3 minutes on foot from Asakusa Station." }
        ],
        tip: "For a real store, this answer shows the exact address and a map link."
      }
    },
    ja: {
      label: "アクセス",
      question: "お店の場所と最寄り駅からの行き方を教えてください。",
      answer: {
        title: "店舗へのアクセス",
        body: "浅草の中心部、浅草駅から徒歩数分の場所にございます。",
        bullets: [
          { lead: "住所", text: "東京都台東区浅草（架空の店舗のため番地はありません）" },
          { lead: "東京メトロ銀座線", text: "浅草駅から徒歩約2分" },
          { lead: "都営浅草線", text: "浅草駅から徒歩約3分" }
        ],
        tip: "実際の店舗でご利用の際は、正確な住所と地図のリンクを表示します。"
      }
    },
    zh: {
      label: "地址与交通",
      question: "店铺地址在哪里？坐地铁怎么去？",
      answer: {
        title: "地址与交通",
        body: "本店位于浅草中心地段，从浅草站步行几分钟即到。",
        bullets: [
          { lead: "地址", text: "东京都台东区浅草（虚构门店，因此没有门牌号）。" },
          { lead: "东京地铁银座线", text: "从浅草站步行约 2 分钟。" },
          { lead: "都营浅草线", text: "从浅草站步行约 3 分钟。" }
        ],
        tip: "用于真实门店时，这里会显示准确地址和地图链接。"
      }
    }
  },
  {
    id: "restroom",
    strongKeywords: [
      "restroom", "restrooms", "toilet", "toilets", "bathroom", "bathrooms",
      "washroom", "washrooms", "wc", "lavatory", "ladies room", "mens room", "men s room",
      "洗手间", "厕所", "卫生间", "如厕", "上厕所", "化妆间",
      "トイレ", "といれ", "お手洗い", "おてあらい", "化粧室"
    ],
    normalKeywords: ["baby", "diaper", "wheelchair", "母婴", "无障碍", "おむつ", "多目的", "車椅子"],
    weakKeywords: ["where", "在哪", "哪里", "どこ", "場所"],
    en: {
      label: "Restroom",
      question: "Where is the restroom?",
      answer: {
        title: "Restroom",
        body: "The customer restroom is on the 2nd floor, next to the elevator.",
        bullets: [
          { lead: "Accessible restroom", text: "Wheelchair accessible, with a baby-changing table." },
          { lead: "Finding it", text: "Follow the pictogram signs on 1F and 2F." }
        ],
        tip: "Need help getting there? Any staff member on 1F can show you the way."
      }
    },
    ja: {
      label: "お手洗い",
      question: "お手洗いはどこにありますか？",
      answer: {
        title: "お手洗いのご案内",
        body: "お客様用のお手洗いは、2階のエレベーター横にございます。",
        bullets: [
          { lead: "バリアフリートイレ", text: "車椅子でご利用いただけます。おむつ替え台もございます。" },
          { lead: "場所の目印", text: "1階・2階のピクトグラム表示をご覧ください。" }
        ],
        tip: "場所が分かりにくい場合は、1階のスタッフがご案内いたします。"
      }
    },
    zh: {
      label: "洗手间",
      question: "请问洗手间在哪里？",
      answer: {
        title: "洗手间位置",
        body: "顾客洗手间在 2 楼，电梯旁边。",
        bullets: [
          { lead: "无障碍洗手间", text: "可供轮椅使用，并设有婴儿护理台。" },
          { lead: "怎么找", text: "跟着 1 楼和 2 楼的图标指示牌走即可。" }
        ],
        tip: "找不到的话，1 楼的店员可以为您带路。"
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
      if (lang === "ja") {
        return {
          title: "いらっしゃいませ",
          body: `${store.storeName}の${store.botName}です。営業時間、免税、お支払い、返品など、お気軽にご質問ください。`
        };
      }
      if (lang === "zh") {
        return {
          title: "您好，欢迎光临",
          body: `我是${store.storeName}的${store.botName}。营业时间、免税、支付、退换货等问题，都可以直接问我。`
        };
      }
      return {
        title: "Hello, and welcome",
        body: `I'm ${store.botName} at ${store.storeName}. Ask me about hours, tax-free shopping, payments, returns and more.`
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
          title: "お役に立てて何よりです",
          body: "ほかにも気になることがございましたら、いつでもご質問ください。"
        };
      }
      if (lang === "zh") {
        return {
          title: "不客气",
          body: "很高兴能帮到您。还有其他问题，随时可以问我。"
        };
      }
      return {
        title: "You're welcome",
        body: "Happy to help. If anything else comes up, just ask."
      };
    }
  },
  {
    id: "staff",
    keywords: [
      "human", "agent", "staff", "contact", "phone", "call", "speak to someone", "real person",
      "in english", "in chinese", "speak english", "speaks english", "speak chinese", "speaks chinese", "speak japanese", "english speaking", "chinese speaking",
      "人工", "真人", "店员", "客服电话", "电话", "联系", "说中文", "会中文", "讲中文", "说英语",
      "スタッフ", "店員", "電話", "お問い合わせ", "人間", "中国語", "英語", "日本語が話せ", "日本語ができ"
    ],
    build(lang) {
      const store = STORE_CONFIG[lang];
      if (lang === "ja") {
        return {
          title: "スタッフへのご相談",
          body: "英語・中国語に対応できるスタッフが店頭におります。",
          bullets: [
            { lead: "店頭", text: "1階サービスカウンターへお越しください。" },
            { lead: "お電話", text: `${store.demoPhone}、10:00～20:30` }
          ],
          tip: "このデモから実際のスタッフにはつながりません。導入時は、LINEや有人チャットへの引き継ぎを設定できます。"
        };
      }
      if (lang === "zh") {
        return {
          title: "联系店员",
          body: "店内有会中文和英文的店员，可以当面咨询。",
          bullets: [
            { lead: "到店", text: "请到 1 楼服务台。" },
            { lead: "电话", text: `${store.demoPhone}，10:00–20:30` }
          ],
          tip: "本演示不会接通真人。正式使用时，可以设置转接到 LINE、微信或人工客服。"
        };
      }
      return {
        title: "Talk to Our Staff",
        body: "Staff who speak English and Chinese are on site every day.",
        bullets: [
          { lead: "In store", text: "Visit the 1F Service Desk." },
          { lead: "By phone", text: `${store.demoPhone}, 10:00–20:30.` }
        ],
        tip: "This demo doesn't connect to a real person. A live version can hand over to LINE, email or human chat."
      };
    }
  }
];

/* ============================================================================
 * 4. UI Strings for All 3 Languages (EN / JA / ZH)
 * ========================================================================== */
const SUPPORTED_LANGS = ["en", "ja", "zh"];
const LANG_STORAGE_KEY = "shaun_demo_lang";

// Native names, used to tag a translation shown inside a reply
const LANG_LABELS = {
  en: "English",
  ja: "日本語",
  zh: "中文"
};

// Rotating trilingual welcome greetings (typewriter in hero pill)
const HERO_GREETINGS = [
  { lang: "en", text: "Welcome", tag: "EN" },
  { lang: "ja", text: "いらっしゃいませ", tag: "日本語" },
  { lang: "zh", text: "欢迎光临", tag: "中文" }
];

// Maps left-panel accordion infoCards (by index) to their corresponding FAQ topic
const INFO_CARD_FAQ_IDS = ["hours", "access", "taxfree", "payment"];

const UI_TEXT = {
  en: {
    welcomeTitle: () => "How can we help?",
    welcomeBody: (store) =>
      `Welcome to ${store.storeName}. Ask in English, Japanese or Chinese, or choose a topic below.`,
    welcomeNote: "Demo store. All shop details are fictional.",
    samplesLabel: "Try asking",
    // Same order in every language: tax-free, returns, luggage
    samples: ["How do I get my tax refund?", "Can I return a gift I bought here?", "Where can I leave my suitcase?"],
    stats: {
      ariaLabel: "Demo at a glance",
      languages: "Languages",
      topics: "FAQ topics",
      instantValue: "Instant",
      instantLabel: "FAQ replies"
    },
    accordionAsk: "Ask in chat",
    quickFaqLabel: "Quick questions",
    collapse: "Hide",
    expand: "Show",
    inputPlaceholder: "Ask a question…",
    send: "Send",
    composerHint: "Type in English, Japanese or Chinese. Switching language translates the whole conversation.",
    resetTitle: "Restart conversation",
    ariaStoreInfo: "Store information",
    ariaOpenInfo: "Open store information",
    ariaCloseInfo: "Close store information",
    ariaQuickFaq: "Quick questions",
    ariaChatLog: "Conversation history",
    ariaInputLabel: "Ask a question",
    ariaLangSwitch: "Language",
    ariaTyping: "Typing a reply",
    langNames: { ja: "Japanese", zh: "Chinese" },
    compareBtn: (langName, isOpen) => (isOpen ? `Hide ${langName}` : `View in ${langName}`),
    sourceLabel: (topic) => `Store FAQ · ${topic}`,
    helpfulYes: "Helpful",
    helpfulThanks: "Marked helpful",
    talkToStaff: "Talk to staff",
    fallbackTitle: "I don't have an answer for that yet",
    fallbackBody:
      "Try a keyword such as “tax-free” or “returns”, choose a topic, or talk to our staff.",
    userSender: "You"
  },
  ja: {
    welcomeTitle: () => "ご用件をお聞かせください",
    welcomeBody: (store) =>
      `${store.storeName}へようこそ。日本語・英語・中国語でご質問いただくか、下の項目からお選びください。`,
    welcomeNote: "デモ用の架空店舗です。店舗情報はすべてサンプルです。",
    samplesLabel: "質問の例",
    samples: ["税金はいつ戻りますか？", "ここで買ったギフトは返品できますか？", "スーツケースはどこに預けられますか？"],
    stats: {
      ariaLabel: "デモの概要",
      languages: "対応言語",
      topics: "FAQ項目",
      instantValue: "即時",
      instantLabel: "FAQ回答"
    },
    accordionAsk: "チャットで詳しく見る",
    quickFaqLabel: "よくある質問",
    collapse: "閉じる",
    expand: "開く",
    inputPlaceholder: "ご質問を入力…",
    send: "送信",
    composerHint: "日本語・英語・中国語で入力できます。言語を切り替えると、会話全体が翻訳されます。",
    resetTitle: "会話を最初からやり直す",
    ariaStoreInfo: "店舗情報",
    ariaOpenInfo: "店舗情報を開く",
    ariaCloseInfo: "店舗情報を閉じる",
    ariaQuickFaq: "よくある質問",
    ariaChatLog: "会話の履歴",
    ariaInputLabel: "ご質問を入力",
    ariaLangSwitch: "言語",
    ariaTyping: "回答を入力中",
    langNames: { en: "英語", zh: "中国語" },
    compareBtn: (langName, isOpen) => (isOpen ? `${langName}を閉じる` : `${langName}で見る`),
    sourceLabel: (topic) => `店舗FAQ · ${topic}`,
    helpfulYes: "役に立った",
    helpfulThanks: "評価しました",
    talkToStaff: "スタッフに相談",
    fallbackTitle: "該当するご案内が見つかりませんでした",
    fallbackBody:
      "「免税」「返品」などの言葉でお試しいただくか、下の項目からお選びください。スタッフにもご相談いただけます。",
    userSender: "お客様"
  },
  zh: {
    welcomeTitle: () => "您好，想了解什么？",
    welcomeBody: (store) =>
      `欢迎来到 ${store.storeName}。可以用中文、日文或英文提问，也可以从下方选择主题。`,
    welcomeNote: "这是虚构的演示门店，店铺信息均为示例。",
    samplesLabel: "可以这样问",
    samples: ["可以退税吗？", "在这里买的礼物能退吗？", "行李箱可以寄存在哪里？"],
    stats: {
      ariaLabel: "演示概览",
      languages: "种语言",
      topics: "个主题",
      instantValue: "即时",
      instantLabel: "FAQ 回复"
    },
    accordionAsk: "在对话中查看详情",
    quickFaqLabel: "常见问题",
    collapse: "收起",
    expand: "展开",
    inputPlaceholder: "输入您的问题…",
    send: "发送",
    composerHint: "可以用中文、日文或英文输入。切换语言后，整段对话会一起翻译。",
    resetTitle: "重新开始对话",
    ariaStoreInfo: "店铺信息",
    ariaOpenInfo: "打开店铺信息",
    ariaCloseInfo: "关闭店铺信息",
    ariaQuickFaq: "常见问题",
    ariaChatLog: "聊天记录",
    ariaInputLabel: "输入您的问题",
    ariaLangSwitch: "语言",
    ariaTyping: "正在输入回复",
    langNames: { en: "英文", ja: "日文" },
    compareBtn: (langName, isOpen) => (isOpen ? `收起${langName}` : `查看${langName}`),
    sourceLabel: (topic) => `门店 FAQ · ${topic}`,
    helpfulYes: "有帮助",
    helpfulThanks: "已标记",
    talkToStaff: "联系店员",
    fallbackTitle: "这个问题暂时没有答案",
    fallbackBody:
      "可以换个关键词试试，例如“免税”“退货”，也可以选择下方主题，或联系店员。",
    userSender: "您"
  }
};

/* ============================================================================
 * 5. Weighted Trilingual Matching Engine & Application Logic
 * ========================================================================== */
(function initApp() {
  // Common Traditional -> Simplified Chinese pairs. Applied to both the question and
  // the keywords, so Japanese kanji that share a form still match themselves.
  const TC_TO_SC = Object.fromEntries(
    (
      "貨货 稅税 錢钱 廁厕 營营 業业 時时 間间 買买 壞坏 換换 儲储 網网 絡络 護护 電电 話话 薦荐 禮礼 關关 開开 門门 點点 館馆 " +
      "車车 鐵铁 銀银 聯联 郵邮 問问 題题 幫帮 謝谢 衛卫 櫃柜 檯台 臺台 碼码 飛飞 機机 場场 離离 藥药 妝妆 購购 憑凭 證证 損损 錯错 " +
      "裡里 裏里 幾几 結结 帳账 費费 寶宝 麼么 嗎吗 無无 線线 掃扫 鋪铺 號号 熱热 銷销 產产 選选 週周 連连 處处 樓楼 請请 說说 講讲 會会 " +
      "員员 繫系 運运 個个 還还 這这 內内 國国 語语 氣气 誤误 質质 條条 價价"
    )
      .split(" ")
      .map((pair) => [pair[0], pair[1]])
  );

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

  const motionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  const prefersReducedMotion = () => Boolean(motionQuery && motionQuery.matches);

  const state = {
    lang: getInitialLang(),
    faqCollapsed: false,
    isTyping: false,
    activeFaqId: null,
    openAccordions: new Set([0]), // First info card open by default for immediate glanceability
    statsAnimated: false,
    messages: [],
    replyQueue: []
  };

  const els = {
    appShell: document.querySelector(".app-shell"),
    storePanel: document.getElementById("storePanel"),
    chatPanel: document.querySelector(".chat-panel"),
    panelBackdrop: document.getElementById("panelBackdrop"),
    openInfoBtn: document.getElementById("openInfoBtn"),
    closeInfoBtn: document.getElementById("closeInfoBtn"),
    brandName: document.getElementById("brandName"),
    brandTagline: document.getElementById("brandTagline"),
    langSwitch: document.getElementById("langSwitch"),
    langIndicator: document.getElementById("langIndicator"),
    storeName: document.getElementById("storeName"),
    storeTagline: document.getElementById("storeTagline"),
    storeTags: document.getElementById("storeTags"),
    statsEyebrow: document.getElementById("statsEyebrow"),
    storeStats: document.getElementById("storeStats"),
    infoEyebrow: document.getElementById("infoEyebrow"),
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

  // Static inline icons (no external assets, no user input)
  const svg = (paths, cls = "") =>
    `<svg${cls ? ` class="${cls}"` : ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const ICONS = {
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>', "sample-arrow"),
    arrowSm: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    chevron: svg('<path d="M6 9l6 6 6-6"/>', "accordion-chevron"),
    check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    thumb: svg('<path d="M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3zM7 11l4-8a2.5 2.5 0 0 1 2.5 2.5V9h5.2a2 2 0 0 1 2 2.3l-1.1 7a2 2 0 0 1-2 1.7H7"/>'),
    clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    pin: svg('<path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/>'),
    receipt: svg('<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2V3z"/><path d="M9 8h6M9 12h6M9 16h3"/>'),
    card: svg('<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20M6 15h4"/>'),
    returnBox: svg('<path d="M3 10h11a5 5 0 0 1 0 10H7"/><path d="M7 6l-4 4 4 4"/>'),
    luggage: svg('<rect x="6" y="7" width="12" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M9 11v5M15 11v5"/>'),
    wifi: svg('<path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor" stroke="none"/>'),
    gift: svg('<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7M12 8H8.5a2 2 0 1 1 0-4C11 4 12 8 12 8zM12 8h3.5a2 2 0 1 0 0-4C13 4 12 8 12 8z"/>'),
    restroom: svg('<circle cx="9" cy="6" r="2"/><path d="M7 10h4v5l-1 5H8l-1-5z"/><circle cx="16" cy="6" r="2"/><path d="M14 10h4l1 5h-2l-1 5h-2l-1-5h-1z"/>')
  };

  const INFO_CARD_ICONS = [ICONS.clock, ICONS.pin, ICONS.receipt, ICONS.card];
  const SAMPLE_ICONS = [ICONS.receipt, ICONS.returnBox, ICONS.luggage];
  const FAQ_ICONS = {
    hours: ICONS.clock,
    taxfree: ICONS.receipt,
    payment: ICONS.card,
    returns: ICONS.returnBox,
    wifi: ICONS.wifi,
    luggage: ICONS.luggage,
    recommend: ICONS.gift,
    access: ICONS.pin,
    restroom: ICONS.restroom
  };

  // Non-destructive typographic emphasis for key hours, prices, limits, and dates
  // Preserves exact textContent character-for-character while styling key numbers.
  const KEY_TOKEN_RE =
    /(¥5,000|5,000円|5,000\s*日元|10:00(?:\s*to\s*|[–～])21:00|11:00[–～]19:00|10:30[–～]14:00|10:00[–～]20:30|20:30|20:45|20:00|90\s*days|90日|90\s*天|7\s*days|7日|7\s*天|28\s*inches|28インチ|28\s*寸|November\s+1,\s+2026|2026年11月1日|2026\s*年\s*11\s*月\s*1\s*日)/g;

  function appendEmphasizedText(parent, text) {
    const str = String(text || "");
    let last = 0;
    KEY_TOKEN_RE.lastIndex = 0;
    let match;
    while ((match = KEY_TOKEN_RE.exec(str)) !== null) {
      // Never highlight part of a longer number ("15,000円", "17 days", "27日")
      const before = str[match.index - 1] || "";
      const after = str[match.index + match[0].length] || "";
      if (/[\d,.:]/.test(before) || (/\d$/.test(match[0]) && /\d/.test(after))) continue;
      if (match.index > last) {
        parent.appendChild(document.createTextNode(str.slice(last, match.index)));
      }
      const span = document.createElement("span");
      span.className = "key-num";
      span.textContent = match[0];
      parent.appendChild(span);
      last = match.index + match[0].length;
    }
    if (last < str.length) {
      parent.appendChild(document.createTextNode(str.slice(last)));
    }
  }

  let msgIdCounter = 1;
  let typingTimer = null;
  let langAnimTimer = null;
  let typewriterTimer = null;
  let heroGreeting = null; // { pill, text, tag } of the welcome message on screen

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

  /** Precompute the forms a keyword is compared in (runs once at startup) */
  function compileTerm(rawTerm) {
    const norm = normalizeForSearch(rawTerm);
    if (!isAsciiTerm(norm.spaced)) {
      return { key: norm.compact, cjk: true };
    }
    const bounded = (text) => new RegExp(`(^|[^a-z0-9])${escapeRegex(text)}(?=$|[^a-z0-9])`, "g");
    const multiWord = /[\s-]/.test(norm.spaced);
    return {
      key: norm.compact,
      cjk: false,
      // Whole words only, so "hi" never matches "China" or "ship"
      pattern: bounded(norm.spaced),
      // "tax-free", "tax free" and "taxfree" are the same term
      compactPattern: multiWord ? bounded(norm.compact) : null
    };
  }

  const compileTerms = (list) => (list || []).map(compileTerm).filter((term) => term.key);

  function termMatches(query, term) {
    if (term.cjk) return query.compact.includes(term.key);
    if (query.spaced.search(term.pattern) >= 0) return true;
    return Boolean(term.compactPattern) && query.spaced.replace(/-/g, "").search(term.compactPattern) >= 0;
  }

  /** Remove phrases that would mislead one topic, e.g. "退税" (tax refund) for returns */
  function maskQuery(query, masks) {
    let { spaced, compact } = query;
    for (const term of masks) {
      if (term.cjk) {
        compact = compact.split(term.key).join(" ");
        spaced = spaced.split(term.key).join(" ");
      } else {
        spaced = spaced.replace(term.pattern, "$1 ");
      }
    }
    return { spaced, compact };
  }

  /** Matched terms with duplicates and terms nested in a longer match removed */
  function collectHits(query, terms) {
    const keys = [...new Set(terms.filter((term) => termMatches(query, term)).map((term) => term.key))];
    return keys.filter((key) => !keys.some((other) => other !== key && other.includes(key)));
  }

  const FAQ_INDEX = FAQ_DATA.map((faq) => ({
    faq,
    exact: SUPPORTED_LANGS.flatMap((l) => [faq[l].label, faq[l].question]).map((text) => normalizeForSearch(text).compact),
    action: compileTerms(faq.actionKeywords),
    strong: compileTerms(faq.strongKeywords),
    nonTax: compileTerms(faq.nonTaxKeywords),
    normal: compileTerms(faq.normalKeywords),
    weak: compileTerms(faq.weakKeywords),
    masks: compileTerms(faq.maskPhrases)
  }));
  const TALK_INDEX = SMALL_TALK.map((talk) => ({ talk, terms: compileTerms(talk.keywords) }));
  const TAX_TERMS = compileTerms(["tax", "taxes", "tax-free", "vat", "税"]);

  const SCORE = { exact: 200, action: 75, strong: 30, normal: 10, weak: 1 };

  /**
   * Weighted intent matcher (higher wins, earlier topic wins a tie):
   *   exact label/question > action ("return", "退税") > strong topic noun > normal > weak ("where", "几点")
   * A weak-only match is used only when nothing else, including small talk, fits.
   */
  function findBestMatch(rawQuery) {
    const query = normalizeForSearch(rawQuery);
    if (!query.compact) return null;

    const mentionsTax = TAX_TERMS.some((term) => termMatches(query, term));
    let bestFaq = null;
    let bestScore = 0;

    for (const entry of FAQ_INDEX) {
      const masked = entry.masks.length ? maskQuery(query, entry.masks) : query;
      const strongTerms = mentionsTax ? entry.strong : entry.strong.concat(entry.nonTax);
      const strongHits = collectHits(masked, strongTerms);

      let score = entry.exact.includes(query.compact) ? SCORE.exact : 0;
      if (collectHits(masked, entry.action).length) score += SCORE.action;
      for (const key of strongHits) score += SCORE.strong + Math.min(key.length, 10) * 2;
      for (const key of collectHits(masked, entry.normal)) score += SCORE.normal + Math.min(key.length, 6);
      score += collectHits(masked, entry.weak).length * SCORE.weak;

      if (score > bestScore) {
        bestScore = score;
        bestFaq = entry.faq;
      }
    }

    if (bestFaq && bestScore >= SCORE.normal) {
      return { type: "faq", item: bestFaq };
    }
    const talkEntry = TALK_INDEX.find((entry) => entry.terms.some((term) => termMatches(query, term)));
    if (talkEntry) {
      return { type: "smalltalk", item: talkEntry.talk };
    }
    return bestFaq ? { type: "faq", item: bestFaq } : null;
  }

  /** Sliding pill indicator inside the language switcher */
  function positionLangIndicator() {
    const indicator = els.langIndicator;
    const activeBtn = els.langSwitch && els.langSwitch.querySelector(".lang-btn.is-active");
    if (!indicator || !activeBtn) return;
    const { offsetWidth, offsetLeft } = activeBtn;
    indicator.style.width = `${offsetWidth}px`;
    indicator.style.transform = `translateX(${offsetLeft}px)`;
  }

  /** Count-up animation for truthful stat numbers (runs once on boot) */
  function animateStatValue(el, target) {
    if (prefersReducedMotion()) {
      el.textContent = String(target);
      return;
    }
    const duration = 560;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = String(target);
      }
    };
    el.textContent = "0";
    requestAnimationFrame(tick);
  }

  /** Rotating trilingual typewriter in welcome hero */
  function stopTypewriter() {
    if (typewriterTimer) {
      clearTimeout(typewriterTimer);
      typewriterTimer = null;
    }
  }

  function showGreeting(greeting, length) {
    const htmlLang = STORE_CONFIG[greeting.lang].htmlLang;
    heroGreeting.text.lang = htmlLang;
    heroGreeting.text.textContent = greeting.text.slice(0, length);
    heroGreeting.tag.lang = htmlLang;
    heroGreeting.tag.textContent = greeting.tag;
  }

  /** Stop on the full greeting in the current language (chat started, or reduced motion) */
  function settleTypewriter() {
    stopTypewriter();
    if (!heroGreeting) return;
    const greeting = HERO_GREETINGS.find((g) => g.lang === state.lang) || HERO_GREETINGS[0];
    showGreeting(greeting, greeting.text.length);
    heroGreeting.pill.classList.add("is-resting");
  }

  function startTypewriter() {
    stopTypewriter();
    if (!heroGreeting) return;
    if (prefersReducedMotion() || state.messages.length > 1) {
      settleTypewriter();
      return;
    }

    const ordered = [
      ...HERO_GREETINGS.filter((g) => g.lang === state.lang),
      ...HERO_GREETINGS.filter((g) => g.lang !== state.lang)
    ];
    heroGreeting.pill.classList.remove("is-resting");

    let idx = 0;
    let charPos = 0;
    let deleting = false;

    const step = () => {
      const current = ordered[idx];

      if (!deleting) {
        charPos += 1;
        showGreeting(current, charPos);
        if (charPos >= current.text.length) {
          // One round only, under 5 seconds in total (WCAG 2.2.2), then rest on the page language
          const isLast = idx === ordered.length - 1;
          deleting = true;
          typewriterTimer = setTimeout(isLast ? settleTypewriter : step, 700);
          return;
        }
        typewriterTimer = setTimeout(step, 60);
      } else {
        charPos -= 1;
        showGreeting(current, charPos);
        if (charPos <= 0) {
          deleting = false;
          idx = (idx + 1) % ordered.length;
          typewriterTimer = setTimeout(step, 150);
          return;
        }
        typewriterTimer = setTimeout(step, 30);
      }
    };

    // Start smoothly with the current language greeting typing in
    showGreeting(ordered[0], 0);
    typewriterTimer = setTimeout(step, 180);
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
      appendEmphasizedText(bodyEl, answerObj.body);
      frag.appendChild(bodyEl);
    }

    if (Array.isArray(answerObj.bullets) && answerObj.bullets.length > 0) {
      const ul = document.createElement(answerObj.ordered ? "ol" : "ul");
      ul.className = answerObj.ordered ? "msg-bullets is-steps" : "msg-bullets";
      answerObj.bullets.forEach((line, idx) => {
        const li = document.createElement("li");
        li.style.setProperty("--i", String(idx));
        if (typeof line === "string") {
          appendEmphasizedText(li, line);
        } else {
          const lead = document.createElement("strong");
          lead.className = "msg-lead";
          lead.textContent = line.lead;
          const text = document.createElement("span");
          text.className = "msg-lead-text";
          appendEmphasizedText(text, line.text);
          li.append(lead, text);
        }
        ul.appendChild(li);
      });
      frag.appendChild(ul);
    }

    if (answerObj.tip) {
      const tipEl = document.createElement("div");
      tipEl.className = "msg-tip";
      appendEmphasizedText(tipEl, answerObj.tip);
      frag.appendChild(tipEl);
    }

    return frag;
  }

  /** Render truthful stat chips in the left panel */
  function renderStats(ui) {
    if (!els.storeStats) return;
    els.storeStats.setAttribute("aria-label", ui.stats.ariaLabel);
    els.storeStats.innerHTML = "";

    const items = [
      { numeric: SUPPORTED_LANGS.length, label: ui.stats.languages },
      { numeric: FAQ_DATA.length, label: ui.stats.topics },
      { text: ui.stats.instantValue, label: ui.stats.instantLabel, isInstant: true }
    ];

    const shouldAnimate = !state.statsAnimated;
    state.statsAnimated = true;

    for (const item of items) {
      const chip = document.createElement("div");
      chip.className = "stat-chip glow-card";

      const valEl = document.createElement("span");
      valEl.className = `stat-value${item.isInstant ? " is-instant" : ""}`;
      if (typeof item.numeric === "number") {
        if (shouldAnimate) {
          animateStatValue(valEl, item.numeric);
        } else {
          valEl.textContent = String(item.numeric);
        }
      } else {
        valEl.textContent = item.text;
      }

      const labelEl = document.createElement("span");
      labelEl.className = "stat-label";
      labelEl.textContent = item.label;

      chip.append(valEl, labelEl);
      els.storeStats.appendChild(chip);
    }
  }

  /** Render expandable accordion store info cards */
  function renderStoreAccordions(store, ui) {
    els.storeInfoList.innerHTML = "";
    store.infoCards.forEach((card, index) => {
      const isOpen = state.openAccordions.has(index);
      const panelId = `store-acc-panel-${index}`;
      const triggerId = `store-acc-btn-${index}`;
      const faqId = card.faqId || INFO_CARD_FAQ_IDS[index] || null;

      const cardEl = document.createElement("div");
      cardEl.className = `accordion-card glow-card${isOpen ? " is-open" : ""}`;

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.id = triggerId;
      trigger.className = "accordion-trigger";
      trigger.setAttribute("aria-expanded", String(isOpen));
      trigger.setAttribute("aria-controls", panelId);

      const left = document.createElement("span");
      left.className = "accordion-trigger-left";

      const iconWrap = document.createElement("span");
      iconWrap.className = "accordion-icon";
      iconWrap.innerHTML = INFO_CARD_ICONS[index % INFO_CARD_ICONS.length];

      const label = document.createElement("span");
      label.className = "accordion-label";
      label.textContent = card.label;

      left.append(iconWrap, label);
      trigger.appendChild(left);
      trigger.insertAdjacentHTML("beforeend", ICONS.chevron);

      const body = document.createElement("div");
      body.id = panelId;
      body.className = "accordion-body";
      body.setAttribute("role", "region");
      body.setAttribute("aria-labelledby", triggerId);

      const bodyInner = document.createElement("div");
      bodyInner.className = "accordion-body-inner";

      const valEl = document.createElement("p");
      valEl.className = "accordion-value";
      appendEmphasizedText(valEl, card.value);
      bodyInner.appendChild(valEl);

      if (faqId && FAQ_DATA.some((f) => f.id === faqId)) {
        const askBtn = document.createElement("button");
        askBtn.type = "button";
        askBtn.className = "accordion-ask-btn";
        askBtn.tabIndex = isOpen ? 0 : -1;
        askBtn.textContent = ui.accordionAsk;
        askBtn.insertAdjacentHTML("beforeend", ICONS.arrowSm);
        askBtn.addEventListener("click", () => {
          if (isMobileViewport()) {
            setStoreDrawer(false);
          }
          handleFaqClick(faqId);
        });
        bodyInner.appendChild(askBtn);
      }

      body.appendChild(bodyInner);

      trigger.addEventListener("click", () => {
        const nowOpen = !state.openAccordions.has(index);
        if (nowOpen) {
          state.openAccordions.add(index);
        } else {
          state.openAccordions.delete(index);
        }
        cardEl.classList.toggle("is-open", nowOpen);
        trigger.setAttribute("aria-expanded", String(nowOpen));
        const askBtn = bodyInner.querySelector(".accordion-ask-btn");
        if (askBtn) {
          askBtn.tabIndex = nowOpen ? 0 : -1;
        }
      });

      cardEl.append(trigger, body);
      els.storeInfoList.appendChild(cardEl);
    });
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
    els.langSwitch.setAttribute("aria-label", ui.ariaLangSwitch);
    if (els.chatInputLabel) {
      els.chatInputLabel.textContent = ui.ariaInputLabel;
    }

    els.brandName.textContent = store.brandName;
    els.brandTagline.textContent = store.brandTagline;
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

    if (els.statsEyebrow) {
      els.statsEyebrow.textContent = ui.stats.ariaLabel;
    }
    if (els.infoEyebrow) {
      els.infoEyebrow.textContent = ui.ariaStoreInfo;
    }

    renderStats(ui);
    renderStoreAccordions(store, ui);

    els.botName.textContent = store.botName;
    els.botStatus.textContent = store.botStatus;
    els.botSub.textContent = store.botSub;

    els.langEnBtn.classList.toggle("is-active", lang === "en");
    els.langEnBtn.setAttribute("aria-pressed", String(lang === "en"));
    els.langJaBtn.classList.toggle("is-active", lang === "ja");
    els.langJaBtn.setAttribute("aria-pressed", String(lang === "ja"));
    els.langZhBtn.classList.toggle("is-active", lang === "zh");
    els.langZhBtn.setAttribute("aria-pressed", String(lang === "zh"));

    requestAnimationFrame(positionLangIndicator);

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
      btn.className = `faq-chip${state.activeFaqId === faq.id ? " is-active" : ""}`;
      btn.dataset.faqId = faq.id;
      btn.tabIndex = state.faqCollapsed ? -1 : 0;

      if (FAQ_ICONS[faq.id]) {
        const iconSpan = document.createElement("span");
        iconSpan.className = "faq-chip-icon";
        iconSpan.setAttribute("aria-hidden", "true");
        iconSpan.innerHTML = FAQ_ICONS[faq.id];
        btn.appendChild(iconSpan);
      }

      const labelSpan = document.createElement("span");
      labelSpan.textContent = faq[lang].label;
      btn.appendChild(labelSpan);

      btn.addEventListener("click", () => handleFaqClick(faq.id));
      els.quickFaqList.appendChild(btn);
    }

    els.chatInput.placeholder = ui.inputPlaceholder;
    els.sendBtn.setAttribute("aria-label", ui.send);
    els.sendBtnText.textContent = ui.send;
    els.composerHint.textContent = ui.composerHint;
    syncMotionButton();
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
    bubble.className = msg.role === "bot" ? "msg-bubble glow-card" : "msg-bubble";

    if (msg.role === "user") {
      if (msg.kind === "faq_user") {
        const faq = FAQ_DATA.find((f) => f.id === msg.faqId);
        bubble.textContent = faq ? faq[lang].question : msg.text;
      } else if (msg.kind === "sample_user") {
        bubble.textContent = ui.samples[msg.sampleIndex];
      } else if (msg.kind === "staff_user") {
        bubble.textContent = ui.talkToStaff;
      } else {
        bubble.textContent = msg.text;
      }
    } else if (msg.kind === "welcome") {
      return createWelcomeNode(row, store, ui);
    } else if (msg.kind === "faq_bot") {
      const faq = FAQ_DATA.find((f) => f.id === msg.faqId);
      if (faq) {
        const sourceTag = document.createElement("div");
        sourceTag.className = "msg-source-tag";
        sourceTag.textContent = ui.sourceLabel(faq[lang].label);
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

  /** Fixed-size slot: hidden copies of all three texts reserve the widest one, so typing never moves the page */
  function createGreetingSlot(className, pick, ...liveNodes) {
    const slot = document.createElement("span");
    slot.className = `greeting-slot ${className}`;
    for (const greeting of HERO_GREETINGS) {
      const sizer = document.createElement("span");
      sizer.className = "greeting-sizer";
      sizer.lang = STORE_CONFIG[greeting.lang].htmlLang;
      sizer.textContent = pick(greeting);
      slot.appendChild(sizer);
    }
    const line = document.createElement("span");
    line.className = "greeting-line";
    line.append(...liveNodes);
    slot.appendChild(line);
    return slot;
  }

  function syncActiveFaqChip() {
    if (!els.quickFaqList) return;
    for (const chip of els.quickFaqList.querySelectorAll(".faq-chip")) {
      chip.classList.toggle("is-active", chip.dataset.faqId === state.activeFaqId);
    }
  }

  /** Opening hero: rotating trilingual greeting + editorial headline + 3 tactile example cards */
  function createWelcomeNode(row, store, ui) {
    row.classList.add("is-welcome");

    const motif = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    motif.setAttribute("class", "welcome-motif");
    motif.setAttribute("viewBox", "0 0 120 120");
    motif.setAttribute("fill", "none");
    motif.setAttribute("aria-hidden", "true");
    motif.innerHTML =
      '<g fill="currentColor">' +
      '<path d="M60 16C66 22 70 32 69 44C68 51 63 56 60 58C57 56 52 51 51 44C50 32 54 22 60 16Z"/>' +
      '<path d="M60 16C66 22 70 32 69 44C68 51 63 56 60 58C57 56 52 51 51 44C50 32 54 22 60 16Z" transform="rotate(72 60 60)"/>' +
      '<path d="M60 16C66 22 70 32 69 44C68 51 63 56 60 58C57 56 52 51 51 44C50 32 54 22 60 16Z" transform="rotate(144 60 60)"/>' +
      '<path d="M60 16C66 22 70 32 69 44C68 51 63 56 60 58C57 56 52 51 51 44C50 32 54 22 60 16Z" transform="rotate(216 60 60)"/>' +
      '<path d="M60 16C66 22 70 32 69 44C68 51 63 56 60 58C57 56 52 51 51 44C50 32 54 22 60 16Z" transform="rotate(288 60 60)"/>' +
      '<circle cx="60" cy="60" r="4"/>' +
      "</g>";
    row.appendChild(motif);

    const eyebrow = document.createElement("div");
    eyebrow.className = "welcome-eyebrow";

    const pill = document.createElement("span");
    pill.className = "welcome-greeting-pill";
    // Decorative: the headline below already greets, so screen readers skip the typing
    pill.setAttribute("aria-hidden", "true");

    const dot = document.createElement("span");
    dot.className = "welcome-greeting-dot";

    const typeText = document.createElement("span");
    typeText.className = "typewriter-text";

    const caret = document.createElement("span");
    caret.className = "typewriter-caret";

    const langTag = document.createElement("span");

    pill.append(
      dot,
      createGreetingSlot("typewriter-slot", (g) => g.text, typeText, caret),
      createGreetingSlot("welcome-lang-tag", (g) => g.tag, langTag)
    );
    heroGreeting = { pill, text: typeText, tag: langTag };

    const brand = document.createElement("p");
    brand.className = "welcome-brand";
    brand.textContent = `${store.brandName} · ${store.brandTagline}`;

    eyebrow.append(pill, brand);

    const title = document.createElement("h2");
    title.className = "welcome-title";
    title.textContent = ui.welcomeTitle(store);

    const body = document.createElement("p");
    body.className = "welcome-body";
    body.textContent = ui.welcomeBody(store);

    const label = document.createElement("p");
    label.className = "welcome-label";
    label.textContent = ui.samplesLabel;

    const list = document.createElement("div");
    list.className = "sample-list";
    ui.samples.forEach((question, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sample-btn glow-card";
      btn.style.setProperty("--i", String(index));

      const lead = document.createElement("span");
      lead.className = "sample-btn-lead";

      const icon = document.createElement("span");
      icon.className = "sample-icon";
      icon.innerHTML = SAMPLE_ICONS[index % SAMPLE_ICONS.length];

      const textSpan = document.createElement("span");
      textSpan.textContent = question;

      lead.append(icon, textSpan);
      btn.appendChild(lead);
      btn.insertAdjacentHTML("beforeend", ICONS.arrow);
      btn.addEventListener("click", () => handleSampleClick(index));
      list.appendChild(btn);
    });

    const note = document.createElement("p");
    note.className = "welcome-note";
    note.textContent = ui.welcomeNote;

    // The fictional-store note comes before the examples, so small screens show it without scrolling
    row.append(eyebrow, title, body, note, label, list);

    // Start rotating trilingual typewriter once attached to DOM
    requestAnimationFrame(startTypewriter);
    return row;
  }

  /** Inline translations in the other two languages + helpfulness feedback */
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
      btn.textContent = ui.compareBtn(ui.langNames[targetLang], isOpen);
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
      fbBtn.innerHTML = isLiked ? ICONS.check : ICONS.thumb;
      fbBtn.append(isLiked ? ui.helpfulThanks : ui.helpfulYes);
      fbBtn.addEventListener("click", () => {
        msg.feedback = msg.feedback === "up" ? null : "up";
        updateMessageNodeInPlace(msg, null);
        const btn = els.chatMessages.querySelector(`.msg-row[data-msg-id="${msg.id}"] .feedback-btn`);
        if (btn) btn.focus({ preventScroll: true });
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
    appendMessage({
      id: msgIdCounter++,
      role: "user",
      kind: "staff_user",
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
      <div class="msg-bubble is-typing">
        <div class="typing-dots" role="img" aria-label="${UI_TEXT[state.lang].ariaTyping}">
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
    const container = els.chatMessages;
    // Tall replies start at their first line; short ones sit at the bottom
    if (node.offsetHeight > container.clientHeight * 0.72) {
      container.scrollTop = Math.max(0, node.offsetTop - 12);
    } else {
      container.scrollTop = container.scrollHeight;
    }
  }

  /** Append one new message cleanly without re-rendering prior history */
  function appendMessage(msg) {
    state.messages.push(msg);
    if (state.messages.length === 2) settleTypewriter();
    removeTypingNode();
    const node = createMessageNode(msg, true);
    els.chatMessages.appendChild(node);
    if (state.isTyping) {
      els.chatMessages.appendChild(createTypingNode());
    }
    els.chatMessages.classList.toggle("is-fresh", state.messages.length === 1);
    scrollNewMessageIntoView(node);
  }

  /** The message being read (first visible one) and its distance from the top of the chat area */
  function getReadingAnchor() {
    const top = els.chatMessages.getBoundingClientRect().top;
    const row = [...els.chatMessages.querySelectorAll(".msg-row[data-msg-id]")].find(
      (node) => node.getBoundingClientRect().bottom > top + 8
    );
    return row ? { id: row.dataset.msgId, gap: row.getBoundingClientRect().top - top } : null;
  }

  /** Full re-render ONLY when switching language or resetting chat (no flicker animation) */
  function renderAllMessages(anchor) {
    stopTypewriter();
    const container = els.chatMessages;

    container.innerHTML = "";
    for (const msg of state.messages) {
      container.appendChild(createMessageNode(msg, false));
    }
    if (state.isTyping) {
      container.appendChild(createTypingNode());
    }
    container.classList.toggle("is-fresh", state.messages.length === 1);

    // Keep the message being read in place: its height differs between languages
    const target = anchor && container.querySelector(`.msg-row[data-msg-id="${anchor.id}"]`);
    if (target) {
      container.style.scrollBehavior = "auto";
      container.scrollTop = target.offsetTop - Math.min(anchor.gap, 12);
      container.style.scrollBehavior = "";
    } else {
      container.scrollTop = 0;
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
    // Long enough to notice the typing indicator; shorter while answers are waiting
    const delay = state.replyQueue.length > 0 ? 240 : 460;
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
    }, delay);
  }

  function handleFaqClick(faqId) {
    const faq = FAQ_DATA.find((f) => f.id === faqId);
    if (!faq) return;

    state.activeFaqId = faq.id;
    syncActiveFaqChip();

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

    enqueueMatchedReply(raw);
  }

  function handleSampleClick(index) {
    const text = UI_TEXT[state.lang].samples[index];
    appendMessage({
      id: msgIdCounter++,
      role: "user",
      kind: "sample_user",
      sampleIndex: index,
      time: getTimeString()
    });
    enqueueMatchedReply(text);
  }

  function enqueueMatchedReply(text) {
    const matched = findBestMatch(text);
    if (matched && matched.type === "faq") {
      state.activeFaqId = matched.item.id;
      syncActiveFaqChip();
      enqueueBotReply({ kind: "faq_bot", faqId: matched.item.id });
    } else if (matched && matched.type === "smalltalk") {
      state.activeFaqId = null;
      syncActiveFaqChip();
      enqueueBotReply({ kind: "smalltalk_bot", talkId: matched.item.id });
    } else {
      state.activeFaqId = null;
      syncActiveFaqChip();
      enqueueBotReply({ kind: "fallback" });
    }
  }

  function setLanguage(nextLang) {
    if (!SUPPORTED_LANGS.includes(nextLang) || state.lang === nextLang) return;
    // Measured first: the new language's font reflows the old messages
    const anchor = getReadingAnchor();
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
    renderAllMessages(anchor);
  }

  function resetConversation() {
    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }
    state.replyQueue = [];
    state.isTyping = false;
    state.activeFaqId = null;
    syncActiveFaqChip();
    state.messages = [
      {
        id: msgIdCounter++,
        role: "bot",
        kind: "welcome",
        time: getTimeString()
      }
    ];
    renderAllMessages(null);
  }

  function isMobileViewport() {
    return window.matchMedia("(max-width: 860px)").matches;
  }

  function setStoreDrawer(open) {
    const shouldOpen = Boolean(open) && isMobileViewport();
    const focusWasInside = els.storePanel.contains(document.activeElement);
    els.storePanel.classList.toggle("is-open", shouldOpen);
    els.panelBackdrop.hidden = !shouldOpen;
    els.openInfoBtn.setAttribute("aria-expanded", String(shouldOpen));
    syncDrawerAccessibility(shouldOpen);

    if (shouldOpen) {
      els.closeInfoBtn.focus();
    } else if (focusWasInside) {
      els.openInfoBtn.focus();
    }
  }

  function syncDrawerAccessibility(isOpen) {
    if (isMobileViewport()) {
      const hidden = !isOpen;
      els.storePanel.setAttribute("aria-hidden", String(hidden));
      if ("inert" in els.storePanel) {
        els.storePanel.inert = hidden;
        els.chatPanel.inert = isOpen; // keyboard focus stays in the open drawer
      }
    } else {
      els.storePanel.removeAttribute("aria-hidden");
      if ("inert" in els.storePanel) {
        els.storePanel.inert = false;
        els.chatPanel.inert = false;
      }
      els.storePanel.classList.remove("is-open");
      els.panelBackdrop.hidden = true;
      els.openInfoBtn.setAttribute("aria-expanded", "false");
    }
  }

  // Desktop cursor-following glow: one shared element moved with transform, so the card's
  // own content is never restyled or repainted. At most one read + write per frame.
  const finePointerQuery = window.matchMedia ? window.matchMedia("(hover: hover) and (pointer: fine)") : null;
  const glow = document.createElement("span");
  glow.className = "cursor-glow";
  glow.setAttribute("aria-hidden", "true");
  let glowEvent = null;
  function updateGlow() {
    const { target, clientX, clientY } = glowEvent;
    glowEvent = null;
    const card = target && target.closest ? target.closest(".glow-card") : null;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    glow.style.transform = `translate(${clientX - rect.left}px, ${clientY - rect.top}px)`;
    if (glow.parentNode !== card) card.appendChild(glow);
  }
  document.addEventListener(
    "pointermove",
    (event) => {
      if (prefersReducedMotion() || (finePointerQuery && !finePointerQuery.matches)) return;
      if (!glowEvent) requestAnimationFrame(updateGlow);
      glowEvent = event;
    },
    { passive: true }
  );

  // Follow the system's reduced-motion setting if it changes while the page is open
  if (motionQuery && motionQuery.addEventListener) {
    motionQuery.addEventListener("change", startTypewriter);
  }

  // Manual pause for the falling petals (WCAG 2.2.2), synced across desktop & mobile controls.
  const MOTION_STORAGE_KEY = "shaun_demo_motion";
  const MOTION_LABELS = {
    en: { pause: "Pause falling petals", play: "Resume falling petals" },
    ja: { pause: "桜のアニメーションを一時停止", play: "桜のアニメーションを再開" },
    zh: { pause: "暂停樱花飘落", play: "继续樱花飘落" }
  };
  const motionBtns = Array.from(document.querySelectorAll("[data-motion-toggle]"));
  let motionPaused = false;
  try {
    motionPaused = window.localStorage.getItem(MOTION_STORAGE_KEY) === "off";
  } catch (_) {}

  function syncMotionButton() {
    document.documentElement.classList.toggle("is-motion-paused", motionPaused);
    if (!motionBtns.length) return;
    const label = MOTION_LABELS[state.lang][motionPaused ? "play" : "pause"];
    const icon = motionPaused ? svg('<path d="M8 5l11 7-11 7z"/>') : svg('<path d="M9 5v14M15 5v14"/>');
    motionBtns.forEach((btn) => {
      btn.title = label;
      btn.setAttribute("aria-label", label);
      btn.innerHTML = icon;
    });
  }

  motionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      motionPaused = !motionPaused;
      try {
        window.localStorage.setItem(MOTION_STORAGE_KEY, motionPaused ? "off" : "on");
      } catch (_) {}
      syncMotionButton();
    });
  });

  // Pause falling sakura petals & typewriter cleanly when tab is hidden
  function syncVisibilityState() {
    const hidden = Boolean(document.hidden);
    document.documentElement.classList.toggle("is-page-hidden", hidden);
    if (hidden) {
      stopTypewriter();
    } else if (heroGreeting && !heroGreeting.pill.classList.contains("is-resting")) {
      startTypewriter();
    }
  }
  document.addEventListener("visibilitychange", syncVisibilityState);
  syncVisibilityState();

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
    positionLangIndicator();
  });

  if (typeof ResizeObserver === "function" && els.langSwitch) {
    new ResizeObserver(positionLangIndicator).observe(els.langSwitch);
  }

  // Remove boot choreography class once initial entrance finishes
  setTimeout(() => {
    if (els.appShell) {
      els.appShell.classList.remove("is-booting");
    }
  }, 800);

  // Expose matching helper for automated verification without polluting UI
  window.__CHATBOT_DEMO__ = {
    findBestMatch,
    getState: () => ({
      lang: state.lang,
      messageCount: state.messages.length,
      queueLength: state.replyQueue.length,
      openAccordions: [...state.openAccordions]
    })
  };

  // Initial boot
  renderChrome();
  syncDrawerAccessibility(false);
  resetConversation();
})();
