# Shaun Automation — AI Customer Service (Trilingual Retail Demo)

> **Live demo:** https://sakura-shop-chatbot.cloud.run  
> Open it in [English](https://sakura-shop-chatbot.cloud.run/?lang=en) · [日本語](https://sakura-shop-chatbot.cloud.run/?lang=ja) · [中文](https://sakura-shop-chatbot.cloud.run/?lang=zh). No setup or login required.

A customer-service chat demo for shops that serve international visitors, in **English, Japanese and Chinese**. English is the default. Switching language translates the whole interface and the existing conversation; text a visitor typed stays as written.

Replies come from a prepared FAQ matched by keywords, so the demo runs offline with no API keys and no trackers. It does not call an AI model. A live model or a messaging channel such as LINE can be connected for a production site.

## Screenshot

![Shaun Automation trilingual customer-service demo: store panel for the fictional shop TOKYO SELECT, EN / 日本語 / 中文 switch, chat area and nine quick-question buttons](docs/screenshot.png)

*Desktop view, English. All store details shown are fictional.*

## Key Features

- **Three languages**: an `EN | 日本語 | 中文` switch, `?lang=en`, `?lang=ja` and `?lang=zh` links, a remembered language choice, and a button on each answer to view it in the other two languages.
- **Nine retail topics**: Business Hours, Tax-Free, Payment Methods, Returns, Free Wi-Fi, Luggage Storage, Popular Picks, Location & Access, and Restroom.
- **Free-text questions**: matching looks at what the customer wants to do before the item they mention. *"Can I return a gift I bought here?"* goes to returns, `可以退税吗` goes to tax-free, and `商品が壊れた` goes to returns. When nothing fits, the demo says so and offers topics and staff contact.
- **Current tax-free guidance**: covers Japan's refund method for purchases from November 1, 2026 (see below).
- **Responsive and accessible**: layouts from 320 px phones to desktop, keyboard operation, screen-reader labels in all three languages, and support for the system's reduced-motion setting. Questions asked in quick succession are queued, so each one gets an answer.
- **No dependencies**: plain HTML, CSS and JavaScript. No framework, build step, external fonts or CDN.

## Tax-Free Information

The demo's tax-free answer follows the refund method described by the [Japan Tourism Agency](https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00028.html), checked on December 29, 2026:

1. **In store**: pay the tax-included price, show your passport and register how to receive the refund. The same-day total at one store must be ¥5,000 or more before tax.
2. **At the airport or seaport**: within 90 days of purchase, complete customs confirmation at a tax-free kiosk before checking in luggage, with every purchased item at hand.
3. **After customs confirmation**: the consumption tax is refunded through the registered method.

Food, drinks, cosmetics and medicine must not be used before leaving Japan. Customs confirms each receipt as a whole, so one used or missing item makes everything on that receipt ineligible.

This is demo content, not tax advice. Check the official page for current rules.

## Project Structure

```text
.
├── docs/
│   └── screenshot.png   # Desktop view, English
├── index.html           # Page structure
├── style.css            # Layout and visual design
├── app.js               # Store details, FAQ content, matching and chat logic
└── README.md
```

## How to Run

- **Online**: open https://sakura-shop-chatbot.cloud.run.
- **Offline**: download or clone this repository and double-click `index.html`. No server or internet connection is needed.

## How to Customize

Edit the sections at the top of `app.js`, save, and refresh the page:

1. **`STORE_CONFIG`**: brand, store name, information panel and phone number in each language. The welcome, greeting and staff messages read the store name from here.
2. **`FAQ_DATA`**: topics, answers and keywords. A new topic gets its own quick-question button automatically.
3. **`SMALL_TALK`** and **`UI_TEXT`**: greetings, staff contact, example questions, buttons and the no-answer message.

Each topic in `FAQ_DATA` has `en`, `ja` and `zh` content plus these keyword lists. Only the ones you need are required.

| Field | Use it for |
|---|---|
| `actionKeywords` | What the customer wants to do, such as "return". Outranks the item mentioned. |
| `strongKeywords` | Words that clearly identify the topic. |
| `nonTaxKeywords` | Strong words to ignore when the question mentions tax, such as "refund". |
| `normalKeywords` | Related but less specific words. |
| `weakKeywords` | Generic words such as "time" or "where", used only to break ties. |
| `maskPhrases` | Phrases to ignore for this topic, such as "SIM card" for payments. |

---

## 日本語

- **ライブデモ**: https://sakura-shop-chatbot.cloud.run/?lang=ja
- **概要**: 訪日客が来店するお店向けの、英語・日本語・中国語に対応したカスタマーサービスのデモです。初回は英語で表示され、選んだ言語は次回も引き継がれます。
- **仕組み**: 登録済みのFAQからキーワードで回答を表示します。APIキーは不要で、オフラインでも動作します。生成AIは使用していませんが、導入時に生成AIやLINEと連携できます。
- **対応項目（9項目）**: 営業時間、免税手続き、お支払い方法、返品・交換、無料Wi-Fi、手荷物預かり、おすすめ商品、アクセス、お手洗い。
- **免税**: 2026年11月1日以降の購入分に適用されるリファンド方式に対応しています。税込価格で支払い、出国時の税関確認後に消費税相当額が返金されます。
- **カスタマイズ**: `app.js` の `STORE_CONFIG` と `FAQ_DATA` を書き換えて保存し、ページを再読み込みしてください。
- 掲載している店舗情報はすべて架空です。

## 中文

- **在线演示**：https://sakura-shop-chatbot.cloud.run/?lang=zh
- **简介**：面向接待外国游客的门店，支持英文、日文和中文的客服演示。首次打开显示英文，之后会记住您选择的语言。
- **工作方式**：根据关键词，从预先整理的常见问题中给出回答。不需要 API key，离线也能使用。演示本身没有调用 AI 模型，正式使用时可以接入 AI 大模型或 LINE。
- **九个主题**：营业时间、免税办理、支付方式、退换货、免费 Wi-Fi、行李寄存、人气推荐、地址与交通、洗手间。
- **免税**：按 2026 年 11 月 1 日起实施的先付后退方式编写。先按含税价付款，离境时经海关确认后，再退还相当于消费税的金额。
- **修改内容**：编辑 `app.js` 里的 `STORE_CONFIG` 和 `FAQ_DATA`，保存后刷新页面即可。
- 演示中的店铺信息均为虚构。

---

## Fictional Demo Data

The store **TOKYO SELECT — Asakusa** does not exist. Its address, opening hours, store policies, products, phone number (`03-XXXX-XXXX`) and Wi-Fi details (`TOKYO_SELECT_FreeWiFi` / `tokyoselect`) are sample data.

## Development Note

Built with AI assistance and checked with automated browser tests in desktop Chrome at widths from 320 to 1280 px.
