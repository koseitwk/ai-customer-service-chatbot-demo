/**
 * ============================================================================
 * 日中双语店铺客服演示 - 数据区与核心逻辑
 * 纯前端离线运行，无需任何 API Key 或后端服务器。
 *
 * 【如何给真实客户定制？】
 * 只需修改下面第 1 区的 STORE_CONFIG（店铺基本信息）和第 2 区的 FAQ_DATA（问答内容），
 * 保存后刷新 index.html 即可立即生效。
 * ============================================================================
 */

/* ============================================================================
 * 1. 店铺资料配置区（更换客户资料时修改此处）
 * ========================================================================== */
const STORE_CONFIG = {
  zh: {
    pageTitle: "樱花药妆・浅草伴手礼店 | 日中双语客服演示",
    storeName: "樱花药妆・浅草伴手礼店",
    storeTagline: "面向赴日游客 · 药妆 / 特色伴手礼",
    botName: "小樱双语客服",
    botStatus: "在线接待中",
    botSub: "免税 · 支付 · 交通 · 伴手礼推荐即时解答",
    tags: [
      { text: "店内即时免税", style: "accent" },
      { text: "支付宝 / 微信", style: "jade" },
      { text: "浅草雷门步行2分", style: "accent" }
    ],
    infoCards: [
      { label: "营业时间", value: "每日 10:00 – 21:00（全年无休，免税受理至 20:30）" },
      { label: "店铺地址", value: "东京都台东区浅草 1-18-8（地铁浅草站步行 2 分钟）" },
      { label: "免税门槛", value: "单日消费税前满 5,000 日元即可免税（需出示护照原件）" },
      { label: "支持支付", value: "支付宝、微信支付、银联、Visa/Master/JCB、交通卡、日元现金" }
    ],
    demoTitle: "作品集离线演示版",
    demoDesc:
      "本页面为纯静态单机演示，所有问答资料集中维护在 app.js 数据区，可快速替换为任意日本店铺的真实资料，并支持后续升级接入真实 AI 大模型。"
  },
  ja: {
    pageTitle: "さくら薬局・浅草お土産堂 | 日中バイリンガル接客デモ",
    storeName: "さくら薬局・浅草お土産堂",
    storeTagline: "訪日ゲスト向け・ドラッグストア＆お土産店",
    botName: "さくら接客スタッフ",
    botStatus: "オンライン対応中",
    botSub: "免税・決済・アクセス・おすすめ商品をすぐにご案内",
    tags: [
      { text: "免税カウンター完備", style: "accent" },
      { text: "Alipay / WeChat対応", style: "jade" },
      { text: "浅草雷門 徒歩2分", style: "accent" }
    ],
    infoCards: [
      { label: "営業時間", value: "毎日 10:00 – 21:00（年中無休／免税受付 20:30 まで）" },
      { label: "店舗所在地", value: "東京都台東区浅草 1-18-8（浅草駅より徒歩 2 分）" },
      { label: "免税条件", value: "税抜 5,000 円以上で免税対応（パスポート原本が必要）" },
      { label: "決済方法", value: "Alipay・WeChat Pay・銀聯・各種クレカ・交通系IC・現金" }
    ],
    demoTitle: "ポートフォリオ用オフラインデモ",
    demoDesc:
      "APIキー不要・完全オフラインで動作する静的デモです。app.js のデータエリアを書き換えるだけで実店舗向けにすぐ導入でき、将来的な生成AI連携にも対応可能です。"
  }
};

/* ============================================================================
 * 2. 客服问答数据区（8 个核心预设问题，可直接增删改）
 *    每条结构说明：
 *    - id: 唯一标识
 *    - keywords: 触发关键词数组（不区分大小写，中/日/英都可写在一起）
 *    - zh / ja: 对应语言的按钮短标题(label)、完整问句(question)、回答详情(answer)
 * ========================================================================== */
const FAQ_DATA = [
  {
    id: "hours",
    keywords: [
      "营业时间", "营业", "时间", "几点", "开门", "关门", "打烊", "休息", "公休",
      "周末", "节假日", "早上", "晚上",
      "営業時間", "営業", "時間", "何時", "いつ", "休み", "定休", "開店", "閉店",
      "open", "close", "hours", "time"
    ],
    zh: {
      label: "营业时间",
      question: "请问店铺的营业时间是几点到几点？",
      answer: {
        title: "营业时间说明",
        body: "本店每日营业时间为 10:00 – 21:00（全年无休），周末及日本法定节假日正常营业。",
        bullets: [
          "免税专柜最后受理时间：20:30（请预留结账与打包时间）",
          "元旦特别营业（1月1日）：11:00 – 19:00",
          "避峰建议：10:30 – 14:00 客流较平稳，18:00 后免税柜台容易排队"
        ],
        tip: "如需在闭店前购买大量伴手礼，建议最晚 20:00 前到店选购。"
      }
    },
    ja: {
      label: "営業時間",
      question: "営業時間を教えてください。",
      answer: {
        title: "営業時間のご案内",
        body: "毎日 10:00 ～ 21:00（年中無休）で営業しております。土日祝日も休まず営業しています。",
        bullets: [
          "免税カウンター最終受付：20:30（手続き・梱包のお時間を含みます）",
          "元日（1月1日）のみ短縮営業：11:00 ～ 19:00",
          "混雑の目安：10:30 ～ 14:00 は比較的ゆったりご覧いただけます"
        ],
        tip: "閉店間際は免税レジが混み合いますので、20:00 頃までのご来店がおすすめです。"
      }
    }
  },
  {
    id: "taxfree",
    keywords: [
      "免税", "退税", "护照", "消费税", "税", "满多少", "5000", "密封袋", "消耗品", "免税柜台",
      "免税手続き", "パスポート", "タックスフリー", "消費税", "免税条件",
      "tax", "taxfree", "tax-free", "duty", "passport"
    ],
    zh: {
      label: "免税办理",
      question: "消费满多少可以免税？需要带什么？",
      answer: {
        title: "免税政策与办理流程",
        body: "同一天在店内消费税前满 5,000 日元即可办理免税（免除 10% 或食品类 8% 消费税），结账时直接在 2 楼免税专柜抵扣，无需再去机场退税。",
        bullets: [
          "必备证件：购买者本人【护照原件】（需有短期滞在入境章，不可使用照片或复印件）",
          "适用对象：入境日本未满 6 个月的短期滞留游客",
          "消耗品包装：药妆、保健品、零食会装入专用免税密封袋，离开日本前请勿拆封"
        ],
        tip: "可与同行家人/朋友合并凑单，但免税记录会登记在出示护照的本人名下。"
      }
    },
    ja: {
      label: "免税手続き",
      question: "免税の条件と必要なものを教えてください。",
      answer: {
        title: "免税手続きのご案内",
        body: "同日のお買い上げ金額が税抜 5,000 円以上で、2階免税カウンターにてその場で免税処理（消費税 10%／食品 8% 免除）が可能です。",
        bullets: [
          "必要書類：ご本人様の【パスポート原本】（上陸許可証印が必要／写真・コピー不可）",
          "対象：日本入国から 6 か月未満の短期滞在のお客様",
          "消耗品（医薬品・化粧品・食品）：専用の免税袋に封入します。日本出国まで開封しないでください"
        ],
        tip: "お会計時にパスポートをご提示いただくだけで、免税価格にて精算いただけます。"
      }
    }
  },
  {
    id: "payment",
    keywords: [
      "支付", "付款", "结账", "支付宝", "微信", "银联", "刷卡", "信用卡", "现金", "西瓜卡", "扫码",
      "支払い", "お支払い", "決済", "カード", "クレカ", "現金", "電子マネー", "ペイ", "交通系",
      "alipay", "wechat", "unionpay", "visa", "master", "jcb", "paypay", "suica", "pasmo", "card", "cash", "pay"
    ],
    zh: {
      label: "支付方式",
      question: "支持支付宝、微信或银联卡付款吗？",
      answer: {
        title: "支持的支付方式",
        body: "本店支持中国游客常用的移动支付与主流银行卡，扫码即可快速结账：",
        bullets: [
          "移动支付：支付宝（Alipay）、微信支付（WeChat Pay）、PayPay、Apple Pay",
          "银行卡：银联卡（UnionPay）、Visa、Mastercard、JCB、American Express",
          "其他方式：日本交通卡（Suica / PASMO / ICOCA）及日元现金"
        ],
        tip: "使用支付宝或微信支付时按实时汇率以人民币结算，部分时段还可直接在 App 内领取赴日满减券。"
      }
    },
    ja: {
      label: "お支払い方法",
      question: "Alipay・WeChat Payやクレジットカードは使えますか？",
      answer: {
        title: "ご利用可能なお支払い方法",
        body: "各種キャッシュレス決済・クレジットカードに幅広く対応しております。",
        bullets: [
          "QR・スマホ決済：Alipay、WeChat Pay、PayPay、Apple Pay",
          "クレジットカード：銀聯（UnionPay）、Visa、Mastercard、JCB、AMEX",
          "その他：交通系ICカード（Suica・PASMO・ICOCA）、日本円現金"
        ],
        tip: "Alipay・WeChat Pay はアプリ上のリアルタイムレートで人民元決済ができ、免税会計にも対応しています。"
      }
    }
  },
  {
    id: "returns",
    keywords: [
      "退货", "换货", "退换", "退款", "买错", "小票", "坏了", "破损", "退掉",
      "返品", "交換", "返金", "レシート", "不良品", "キャンセル", "間違え",
      "return", "refund", "exchange", "cancel"
    ],
    zh: {
      label: "退换货政策",
      question: "买错了商品可以退货或换货吗？",
      answer: {
        title: "退换货说明",
        body: "商品未拆封且外观完好时，可在购买日起 7 天内凭购物小票原件到店办理退换。",
        bullets: [
          "普通商品：携带商品本体、购物小票原件及原支付方式（如信用卡）到收银台办理",
          "免税商品：退货时须带齐【护照原件 + 小票 + 未拆封的免税密封袋及袋内全部商品】，重新核算免税金额",
          "不可退换：药品、食品、化妆品一经拆封或使用，除商品本身质量问题外恕不退换"
        ],
        tip: "如发现商品漏液、破损或错拿，请第一时间向店内工作人员说明，我们会优先为您更换。"
      }
    },
    ja: {
      label: "返品・交換",
      question: "商品の返品や交換はできますか？",
      answer: {
        title: "返品・交換について",
        body: "未開封・未使用の商品に限り、ご購入日から 7 日以内であればレシート原本をお持ちの上、店頭にて承ります。",
        bullets: [
          "通常購入：商品本体・レシート原本・お支払い時の決済手段（カード等）をご持参ください",
          "免税購入：【パスポート原本・レシート・未開封の免税袋と全商品】が必要です（免税記録の再処理を行います）",
          "対象外：医薬品・食品・化粧品は衛生上、開封後の返品・交換はお受けできません（不良品を除く）"
        ],
        tip: "万が一、商品に破損や不備があった場合は速やかにスタッフまでお申し付けください。"
      }
    }
  },
  {
    id: "wifi",
    keywords: [
      "wifi", "wi-fi", "无线", "网络", "上网", "密码", "连网", "信号", "热点",
      "ワイファイ", "ネット", "パスワード", "ssid", "接続", "無料wifi", "internet"
    ],
    zh: {
      label: "免费 Wi-Fi",
      question: "店里有免费 Wi-Fi 吗？密码是什么？",
      answer: {
        title: "店内免费 Wi-Fi 信息",
        body: "全店覆盖免费高速 Wi-Fi，无需手机号验证，连接即可使用：",
        bullets: [
          "网络名称（SSID）：Sakura_Asakusa_FreeWiFi",
          "连接密码：sakura2026",
          "扫码直连：1 楼入口及收银台立牌均提供 Wi-Fi 二维码，手机一扫即可连上"
        ],
        tip: "方便您在店内随时查询商品成分、使用翻译软件或联系同行亲友。"
      }
    },
    ja: {
      label: "無料Wi-Fi",
      question: "店内で無料Wi-Fiは使えますか？",
      answer: {
        title: "店内無料Wi-Fiのご案内",
        body: "全フロアで登録不要の無料高速Wi-Fiをご利用いただけます。",
        bullets: [
          "ネットワーク名（SSID）：Sakura_Asakusa_FreeWiFi",
          "パスワード：sakura2026",
          "QR接続：1階入口およびレジ横のポップからQRコードを読み取るだけで接続可能です"
        ],
        tip: "商品検索や翻訳アプリのご利用、お連れ様とのご連絡にぜひご活用ください。"
      }
    }
  },
  {
    id: "luggage",
    keywords: [
      "行李", "寄存", "箱子", "行李箱", "存包", "寄放", "拉杆箱", "大包",
      "手荷物", "預かり", "預け", "スーツケース", "キャリー", "ロッカー", "荷物",
      "luggage", "baggage", "suitcase", "storage", "locker"
    ],
    zh: {
      label: "行李寄存",
      question: "可以免费寄存行李箱吗？",
      answer: {
        title: "免费临时行李寄存服务",
        body: "顾客在店内购物期间，可在 1 楼服务台享受【免费临时行李寄存】，让您解放双手轻松逛店。",
        bullets: [
          "可寄存尺寸：支持 28 寸及以下行李箱与随身购物袋",
          "取件方式：寄存时会发放号码牌，凭牌到服务台领取",
          "时间限制：仅限当日使用，最晚取件时间为 20:45（暂不提供隔夜寄存）"
        ],
        tip: "护照、现金、手机等贵重物品请务必随身携带，免税结账时也需要出示护照原件。"
      }
    },
    ja: {
      label: "手荷物預かり",
      question: "スーツケースなどの手荷物は預けられますか？",
      answer: {
        title: "無料・一時手荷物預かりサービス",
        body: "店内でのお買い物中、1階サービスカウンターにて【無料】でお荷物をお預かりいたします。",
        bullets: [
          "対応サイズ：大型スーツケース（28インチ程度まで）やショッピングバッグに対応",
          "お引き取り：お渡しする番号札と引き換えにご返却いたします",
          "ご利用時間：当日限り・最終お引き取り 20:45 まで（日をまたぐお預かりは不可）"
        ],
        tip: "パスポート・現金・貴金属などの貴重品は必ずお手元にお持ちください。"
      }
    }
  },
  {
    id: "recommend",
    keywords: [
      "推荐", "必买", "热销", "人气", "好物", "买什么", "伴手礼", "特产", "药妆", "礼物", "手信", "面膜", "眼罩",
      "おすすめ", "人気", "お土産", "ランキング", "売れ筋", "ギフト", "コスメ", "定番", "商品",
      "recommend", "popular", "best", "souvenir", "gift", "top"
    ],
    zh: {
      label: "人气推荐",
      question: "店里有哪些受中国游客欢迎的必买商品？",
      answer: {
        title: "中国游客人气热销推荐",
        body: "店内专门设有中文热销榜单专柜，以下三类是最受欢迎的必买好物：",
        bullets: [
          "药妆护肤 TOP：高保湿大米/玻尿酸面膜、清爽高倍防晒乳、氨基酸温和洁面乳",
          "旅行常备好物：温热蒸汽眼罩（柚子/薰衣草味）、舒缓足贴、清爽薄荷润喉糖",
          "浅草限定伴手礼：宇治抹茶夹心饼干礼盒、樱花和果子礼盒、超轻晴雨折叠伞"
        ],
        tip: "如需送长辈、同事或小朋友，可告诉店员您的预算，我们提供免费日式礼品袋包装。"
      }
    },
    ja: {
      label: "おすすめ商品",
      question: "人気の商品やおすすめのお土産はありますか？",
      answer: {
        title: "訪日ゲストに人気の定番おすすめ商品",
        body: "店内には中国語POP付きの人気ランキングコーナーをご用意しています。特に好評な3カテゴリーはこちらです：",
        bullets: [
          "スキンケア・コスメ：高保湿フェイスマスク、軽い付け心地のUVミルク、アミノ酸洗顔料",
          "旅の疲れケア：蒸気で温めるアイマスク（ゆず・ラベンダー）、足リフレッシュシート、のど飴",
          "浅草限定お土産：宇治抹茶ラングドシャ、桜モチーフ和菓子ギフト、超軽量晴雨兼用折り畳み傘"
        ],
        tip: "ご予算や贈る相手に合わせてスタッフが詰め合わせをご提案します。ギフト袋も無料です。"
      }
    }
  },
  {
    id: "access",
    keywords: [
      "地址", "交通", "怎么去", "怎么走", "在哪", "哪里", "位置", "路线", "地铁", "车站", "附近", "雷门", "浅草", "地图",
      "アクセス", "場所", "住所", "行き方", "最寄り", "駅", "地図", "道順", "どこ",
      "map", "address", "access", "station", "location", "where", "direction"
    ],
    zh: {
      label: "地址交通",
      question: "店铺具体地址在哪里？坐地铁怎么去？",
      answer: {
        title: "店铺地址与交通指南",
        body: "本店位于浅草雷门商圈核心位置，步行至雷门仅约 2 分钟，非常好找：",
        bullets: [
          "详细地址：东京都台东区浅草 1-18-8（浅草雷门通・门口有醒目红色樱花招牌）",
          "东京地铁银座线：「浅草站」1 号出口出站后步行约 2 分钟",
          "都营浅草线：「浅草站」A4 出口出站后步行约 3 分钟",
          "地标指引：背对浅草寺雷门正门向右（西侧）直行约 120 米，右手边 1–2 楼即是"
        ],
        tip: "在 Google 地图或苹果地图搜索「浅草 1-18-8」即可直接导航至店门口。"
      }
    },
    ja: {
      label: "アクセス・場所",
      question: "お店の場所と最寄り駅からの行き方を教えてください。",
      answer: {
        title: "店舗アクセス・道案内",
        body: "浅草・雷門から徒歩約 2 分の分かりやすい立地にございます。",
        bullets: [
          "住所：東京都台東区浅草 1-18-8（雷門通り沿い・赤い桜の看板が目印）",
          "東京メトロ銀座線：「浅草駅」1番出口より徒歩約 2 分",
          "都営浅草線：「浅草駅」A4出口より徒歩約 3 分",
          "目印：雷門を背にして右手（西方向）へ約 120m 直進、右側の 1～2 階です"
        ],
        tip: "Google マップ等で「台東区浅草 1-18-8」と検索いただくとスムーズにお越しいただけます。"
      }
    }
  }
];

/* ============================================================================
 * 3. 日常寒暄与特殊意图数据（自由输入时的加分体验）
 * ========================================================================== */
const SMALL_TALK = [
  {
    id: "greeting",
    keywords: ["你好", "您好", "嗨", "哈喽", "在吗", "有人吗", "こんにちは", "こんばんは", "おはよう", "はじめまして", "hello", "hi"],
    zh: {
      title: "您好，欢迎光临！",
      body: "我是樱花药妆・浅草伴手礼店的日中双语客服「小樱」。您可以直接点击下方常见问题，或输入关键词查询营业时间、免税、支付方式、Wi-Fi、行李寄存和推荐商品。"
    },
    ja: {
      title: "いらっしゃいませ！",
      body: "「さくら薬局・浅草お土産堂」のバイリンガル接客スタッフです。下のよくある質問をタップするか、営業時間・免税・決済・Wi-Fi・手荷物預かり・おすすめ商品などをキーワードでご入力ください。"
    }
  },
  {
    id: "thanks",
    keywords: ["谢谢", "感谢", "多谢", "辛苦", "明白", "好的", "ありがとう", "助かりました", "サンキュー", "thank", "thanks"],
    zh: {
      title: "不客气，祝您旅途愉快！",
      body: "很高兴能帮到您。如果到店后还需要挑选商品或办理免税，随时欢迎向现场工作人员咨询，也祝您在东京玩得开心！"
    },
    ja: {
      title: "どういたしまして！",
      body: "お役に立てて嬉しいです。ご来店の際も免税手続きや商品選びなど、どうぞお気軽にスタッフまでお声がけください。素敵な日本旅行になりますように！"
    }
  },
  {
    id: "staff",
    keywords: ["人工", "店员", "中文店员", "客服电话", "电话", "联系", "スタッフ", "店員", "電話", "人間", "中国語スタッフ", "human", "contact"],
    zh: {
      title: "店内中文店员与联系方式",
      body: "本店每日均安排有会说中文的店员驻店，到店后可直接用中文沟通。",
      bullets: [
        "门店咨询电话：03-5555-0192（演示用号码，受理时间 10:00 – 20:30）",
        "现场服务：1 楼收银台与 2 楼免税专柜均配有中文导购牌"
      ],
      tip: "当前页面为离线演示版，后续接入真实店铺时可直接关联 LINE / 微信客服或企业微信。"
    },
    ja: {
      title: "中国語対応スタッフ・お問い合わせ",
      body: "当店には毎日中国語を話せるスタッフが常駐しておりますので、店頭でも安心してご相談いただけます。",
      bullets: [
        "店舗お電話：03-5555-0192（デモ番号／受付 10:00 – 20:30）",
        "フロア案内：1階レジ・2階免税カウンターにて中国語対応が可能です"
      ],
      tip: "本ページはオフラインデモです。実運用時は LINE公式アカウントや有人チャットへの引き継ぎも組み込めます。"
    }
  }
];

/* ============================================================================
 * 4. 界面多语言 UI 文案
 * ========================================================================== */
const UI_TEXT = {
  zh: {
    welcomeTitle: "欢迎来到樱花药妆・浅草伴手礼店",
    welcomeBody:
      "您好！我是店内日中双语客服「小樱」。点击下方 8 个常见问题，或直接输入关键词（中/日文皆可），我将立即为您解答。",
    quickFaqLabel: "常见问题（点击即答）",
    collapse: "收起",
    expand: "展开",
    inputPlaceholder: "输入关键词提问，如：免税、支付宝、几点关门、Wi-Fi…",
    send: "发送",
    composerHint: "支持中文或日语关键词自动识别，切换右上角语言可实时查看双语回复。",
    resetTitle: "重新开始对话",
    ariaStoreInfo: "店铺信息",
    ariaOpenInfo: "查看店铺信息",
    ariaCloseInfo: "关闭店铺信息",
    ariaQuickFaq: "常见问题",
    ariaChatLog: "聊天记录",
    ariaInputLabel: "输入关键词提问",
    showAltLang: "查看日本語原文",
    hideAltLang: "收起日本語原文",
    altLangTag: "日本語",
    fallbackTitle: "暂未找到完全匹配的预设回答",
    fallbackBody:
      "抱歉，我目前是离线关键词客服，暂时没理解您的问题。您可以试试输入更简短的关键词（如“免税”、“支付宝”、“行李”、“地址”），或直接点击下方热门问题：",
    botSender: "小樱客服",
    userSender: "您"
  },
  ja: {
    welcomeTitle: "さくら薬局・浅草お土産堂へようこそ",
    welcomeBody:
      "いらっしゃいませ！日中バイリンガル接客スタッフの「さくら」です。下の8つのよくある質問をタップするか、キーワード（日本語・中国語どちらも可）を入力してください。",
    quickFaqLabel: "よくある質問（タップで回答）",
    collapse: "閉じる",
    expand: "開く",
    inputPlaceholder: "キーワードを入力（例：免税、Alipay、営業時間、Wi-Fi…）",
    send: "送信",
    composerHint: "日本語・中国語どちらのキーワードにも対応。右上の切替で画面と回答を即座に日中切替できます。",
    resetTitle: "会話をリセット",
    ariaStoreInfo: "店舗情報",
    ariaOpenInfo: "店舗情報を表示",
    ariaCloseInfo: "店舗情報を閉じる",
    ariaQuickFaq: "よくある質問",
    ariaChatLog: "チャット履歴",
    ariaInputLabel: "キーワードで質問を入力",
    showAltLang: "中国語訳を見る",
    hideAltLang: "中国語訳を閉じる",
    altLangTag: "中文",
    fallbackTitle: "該当する案内が見つかりませんでした",
    fallbackBody:
      "申し訳ございません。オフラインのキーワード検索のためうまく読み取れませんでした。「免税」「支払い」「荷物」「アクセス」などの短いキーワード、または下のボタンからお選びください。",
    botSender: "さくらスタッフ",
    userSender: "お客様"
  }
};

/* ============================================================================
 * 5. 应用状态与核心逻辑（一般无需修改）
 * ========================================================================== */
(function initApp() {
  const state = {
    lang: "zh", // 当前语言：'zh' | 'ja'
    faqCollapsed: false,
    isTyping: false,
    messages: []
  };

  // DOM 引用
  const els = {
    storePanel: document.getElementById("storePanel"),
    panelBackdrop: document.getElementById("panelBackdrop"),
    openInfoBtn: document.getElementById("openInfoBtn"),
    closeInfoBtn: document.getElementById("closeInfoBtn"),
    storeName: document.getElementById("storeName"),
    storeTagline: document.getElementById("storeTagline"),
    storeTags: document.getElementById("storeTags"),
    storeInfoList: document.getElementById("storeInfoList"),
    demoTitle: document.getElementById("demoTitle"),
    demoDesc: document.getElementById("demoDesc"),
    botName: document.getElementById("botName"),
    botStatus: document.getElementById("botStatus"),
    botSub: document.getElementById("botSub"),
    langZhBtn: document.getElementById("langZhBtn"),
    langJaBtn: document.getElementById("langJaBtn"),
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

  /** 获取当前时间 HH:MM */
  function getTimeString() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    return `${h}:${m}`;
  }

  /** 文本标准化：全角转半角 + 小写 + 去除多余空白标点 */
  function normalizeText(text) {
    return String(text || "")
      .replace(/[！-～]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
      .toLowerCase()
      .replace(/[\s　？?！!。、,.，：:；;（）()【】「」『』\-_]/g, "");
  }

  /** 关键词匹配引擎：返回命中的 FAQ 或 SMALL_TALK，未命中返回 null */
  function findBestMatch(rawQuery) {
    const query = normalizeText(rawQuery);
    if (!query) return null;

    let bestFaq = null;
    let bestScore = 0;

    for (const faq of FAQ_DATA) {
      let score = 0;
      const zhLabel = normalizeText(faq.zh.label);
      const jaLabel = normalizeText(faq.ja.label);
      const zhQuestion = normalizeText(faq.zh.question);
      const jaQuestion = normalizeText(faq.ja.question);

      if (query === zhLabel || query === jaLabel || query === zhQuestion || query === jaQuestion) {
        score += 120;
      }

      let hitCount = 0;
      for (const kw of faq.keywords) {
        const nkw = normalizeText(kw);
        if (!nkw) continue;
        if (query.includes(nkw)) {
          score += nkw.length * 4 + 5;
          hitCount += 1;
        } else if (nkw.length >= 2 && query.length >= 2 && nkw.includes(query)) {
          score += query.length * 2;
          hitCount += 1;
        }
      }

      if (hitCount > 1) {
        score += hitCount * 4;
      }

      if (score > bestScore) {
        bestScore = score;
        bestFaq = faq;
      }
    }

    if (bestFaq && bestScore > 0) {
      return { type: "faq", item: bestFaq };
    }

    for (const talk of SMALL_TALK) {
      for (const kw of talk.keywords) {
        const nkw = normalizeText(kw);
        if (nkw && (query.includes(nkw) || (query.length >= 2 && nkw.includes(query)))) {
          return { type: "smalltalk", item: talk };
        }
      }
    }

    return null;
  }

  /** 创建结构化回答内容 DOM */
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

  /** 渲染静态 UI（侧边栏、顶栏、快捷问题、输入框） */
  function renderChrome() {
    const lang = state.lang;
    const store = STORE_CONFIG[lang];
    const ui = UI_TEXT[lang];

    document.documentElement.lang = lang === "zh" ? "zh-CN" : "ja";
    document.title = store.pageTitle;

    // 侧边栏与无障碍标签
    els.storePanel.setAttribute("aria-label", ui.ariaStoreInfo);
    els.openInfoBtn.setAttribute("aria-label", ui.ariaOpenInfo);
    els.closeInfoBtn.setAttribute("aria-label", ui.ariaCloseInfo);
    els.quickFaqBar.setAttribute("aria-label", ui.ariaQuickFaq);
    els.chatMessages.setAttribute("aria-label", ui.ariaChatLog);
    if (els.chatInputLabel) {
      els.chatInputLabel.textContent = ui.ariaInputLabel;
    }
    els.storeName.textContent = store.storeName;
    els.storeTagline.textContent = store.storeTagline;
    els.demoTitle.textContent = store.demoTitle;
    els.demoDesc.textContent = store.demoDesc;

    els.storeTags.innerHTML = "";
    for (const tag of store.tags) {
      const span = document.createElement("span");
      span.className = tag.style === "jade" ? "store-tag is-jade" : "store-tag";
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

    // 聊天顶栏
    els.botName.textContent = store.botName;
    els.botStatus.textContent = store.botStatus;
    els.botSub.textContent = store.botSub;

    els.langZhBtn.classList.toggle("is-active", lang === "zh");
    els.langZhBtn.setAttribute("aria-pressed", String(lang === "zh"));
    els.langJaBtn.classList.toggle("is-active", lang === "ja");
    els.langJaBtn.setAttribute("aria-pressed", String(lang === "ja"));

    els.resetChatBtn.title = ui.resetTitle;
    els.resetChatBtn.setAttribute("aria-label", ui.resetTitle);

    // 快捷预设问题栏（8 个预设问题）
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

    // 输入区
    els.chatInput.placeholder = ui.inputPlaceholder;
    els.sendBtn.setAttribute("aria-label", ui.send);
    els.sendBtnText.textContent = ui.send;
    els.composerHint.textContent = ui.composerHint;
  }

  /** 渲染聊天消息流 */
  function renderMessages(scrollToBottom = true) {
    const lang = state.lang;
    const altLang = lang === "zh" ? "ja" : "zh";
    const ui = UI_TEXT[lang];

    els.chatMessages.innerHTML = "";

    for (const msg of state.messages) {
      const row = document.createElement("div");
      row.className = `msg-row ${msg.role === "user" ? "is-user" : "is-bot"}`;

      const bubble = document.createElement("div");
      bubble.className = "msg-bubble";

      if (msg.role === "user") {
        // 用户点击预设问题时跟随语言切换；手动输入内容保持原样
        if (msg.kind === "faq_user") {
          const faq = FAQ_DATA.find((f) => f.id === msg.faqId);
          bubble.textContent = faq ? faq[lang].question : msg.text;
        } else {
          bubble.textContent = msg.text;
        }
      } else {
        // 机器人消息
        if (msg.kind === "welcome") {
          bubble.appendChild(
            buildAnswerContent({
              title: ui.welcomeTitle,
              body: ui.welcomeBody
            })
          );
        } else if (msg.kind === "faq_bot") {
          const faq = FAQ_DATA.find((f) => f.id === msg.faqId);
          if (faq) {
            bubble.appendChild(buildAnswerContent(faq[lang].answer));
            appendAltLangToggle(bubble, msg, faq[altLang].answer, ui);
          }
        } else if (msg.kind === "smalltalk_bot") {
          const talk = SMALL_TALK.find((t) => t.id === msg.talkId);
          if (talk) {
            bubble.appendChild(buildAnswerContent(talk[lang]));
            appendAltLangToggle(bubble, msg, talk[altLang], ui);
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
          for (const faq of FAQ_DATA.slice(0, 4)) {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "inline-chip";
            chip.textContent = faq[lang].label;
            chip.addEventListener("click", () => handleFaqClick(faq.id));
            sugWrap.appendChild(chip);
          }
          bubble.appendChild(sugWrap);
        }
      }

      const meta = document.createElement("div");
      meta.className = "msg-meta";
      meta.textContent = `${msg.role === "user" ? ui.userSender : ui.botSender} · ${msg.time}`;

      row.appendChild(bubble);
      row.appendChild(meta);
      els.chatMessages.appendChild(row);
    }

    // 正在输入指示器
    if (state.isTyping) {
      const typingRow = document.createElement("div");
      typingRow.className = "msg-row is-bot";
      typingRow.innerHTML = `
        <div class="msg-bubble">
          <div class="typing-dots" aria-label="typing">
            <span></span><span></span><span></span>
          </div>
        </div>
      `;
      els.chatMessages.appendChild(typingRow);
    }

    if (scrollToBottom) {
      els.chatMessages.scrollTop = els.chatMessages.scrollHeight;
    }
  }

  /** 为机器人回答增加“查看另一语言原文”折叠对照功能 */
  function appendAltLangToggle(bubble, msg, altAnswerObj, ui) {
    const actions = document.createElement("div");
    actions.className = "msg-actions";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "translate-btn";
    btn.textContent = msg.showAlt ? ui.hideAltLang : ui.showAltLang;
    btn.addEventListener("click", () => {
      msg.showAlt = !msg.showAlt;
      const isLastMsg = state.messages.length > 0 && state.messages[state.messages.length - 1].id === msg.id;
      renderMessages(msg.showAlt && isLastMsg);
    });

    actions.appendChild(btn);
    bubble.appendChild(actions);

    if (msg.showAlt) {
      const altBox = document.createElement("div");
      altBox.className = "alt-lang-box";

      const tag = document.createElement("span");
      tag.className = "alt-lang-tag";
      tag.textContent = ui.altLangTag;
      altBox.appendChild(tag);
      altBox.appendChild(buildAnswerContent(altAnswerObj));
      bubble.appendChild(altBox);
    }
  }

  /** 推入机器人回复（带短暂拟真输入动画） */
  function queueBotReply(botMsgPayload) {
    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }

    state.isTyping = true;
    renderMessages(true);

    typingTimer = setTimeout(() => {
      state.isTyping = false;
      state.messages.push({
        id: msgIdCounter++,
        role: "bot",
        time: getTimeString(),
        showAlt: false,
        ...botMsgPayload
      });
      renderMessages(true);
      typingTimer = null;
    }, 260);
  }

  /** 点击预设问题 */
  function handleFaqClick(faqId) {
    const faq = FAQ_DATA.find((f) => f.id === faqId);
    if (!faq) return;

    state.messages.push({
      id: msgIdCounter++,
      role: "user",
      kind: "faq_user",
      faqId: faq.id,
      text: faq[state.lang].question,
      time: getTimeString()
    });
    renderMessages(true);

    queueBotReply({
      kind: "faq_bot",
      faqId: faq.id
    });
  }

  /** 提交自由输入文本 */
  function handleUserSubmit(event) {
    event.preventDefault();
    const raw = els.chatInput.value.trim();
    if (!raw) return;

    els.chatInput.value = "";
    state.messages.push({
      id: msgIdCounter++,
      role: "user",
      kind: "free_user",
      text: raw,
      time: getTimeString()
    });
    renderMessages(true);

    const matched = findBestMatch(raw);
    if (matched && matched.type === "faq") {
      queueBotReply({ kind: "faq_bot", faqId: matched.item.id });
    } else if (matched && matched.type === "smalltalk") {
      queueBotReply({ kind: "smalltalk_bot", talkId: matched.item.id });
    } else {
      queueBotReply({ kind: "fallback" });
    }
  }

  /** 切换语言 */
  function setLanguage(nextLang) {
    if (nextLang !== "zh" && nextLang !== "ja") return;
    if (state.lang === nextLang) return;
    state.lang = nextLang;
    renderChrome();
    renderMessages(false);
  }

  /** 重置对话 */
  function resetConversation() {
    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }
    state.isTyping = false;
    state.messages = [
      {
        id: msgIdCounter++,
        role: "bot",
        kind: "welcome",
        time: getTimeString()
      }
    ];
    renderMessages(true);
  }

  /** 移动端店铺信息抽屉开关 */
  function setStoreDrawer(open) {
    els.storePanel.classList.toggle("is-open", open);
    els.panelBackdrop.hidden = !open;
    els.openInfoBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      els.closeInfoBtn.focus();
    } else if (document.activeElement === els.closeInfoBtn) {
      els.openInfoBtn.focus();
    }
  }

  // 事件绑定
  els.langZhBtn.addEventListener("click", () => setLanguage("zh"));
  els.langJaBtn.addEventListener("click", () => setLanguage("ja"));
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

  // 首次启动渲染
  renderChrome();
  resetConversation();
})();
