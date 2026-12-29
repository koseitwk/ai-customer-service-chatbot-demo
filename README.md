# Shaun Automation — AI Customer Service (Trilingual Retail Demo)

> **Live Demo:** https://sakura-shop-chatbot.cloud.run  
> Try in [English (`?lang=en`)](https://sakura-shop-chatbot.cloud.run?lang=en) · [日本語 (`?lang=ja`)](https://sakura-shop-chatbot.cloud.run?lang=ja) · [中文 (`?lang=zh`)](https://sakura-shop-chatbot.cloud.run?lang=zh) — zero setup or login required.

A modern, zero-dependency **EN / JA / ZH** customer-service chatbot demo built for retail & hospitality storefronts. English is the default on first load, with instant switching to Japanese or Chinese across the entire interface and conversation history—running completely offline in any modern browser with no API keys or trackers.

## Screenshot

![Shaun Automation AI Customer Service trilingual retail chatbot demo showing the TOKYO SELECT fictional store sidebar, EN/JA/ZH header toggle, verified store guide reply card, inline translation toggles, and 9 quick-question chips](docs/screenshot.png)

*Desktop UI preview (`1280×860`, English default). All store details, schedule, address, demo phone (`03-XXXX-XXXX`), and Wi-Fi credentials shown are fictional demo data.*

## Key Features

- **Full Trilingual Experience (EN / JA / ZH)**: English default with a prominent `EN | 日本語 | 中文` switcher, `?lang=en|ja|zh` URL parameter support, `localStorage` persistence, live re-rendering of existing chat history, and per-message side-by-side translation toggles.
- **9 Core Retail Topics + Weighted Intent Matching**: Covers Business Hours, Tax-Free Shopping (updated for Japan's Nov 2026 refund-after-departure system), Payment Methods, Returns & Exchanges, Free Wi-Fi, Luggage Storage, Popular Picks, Location & Access, and Restroom. Weighted keyword scoring prioritizes domain intent over generic words (e.g., *"Can I return this?"*, *"Where is the restroom?"*, `退货时间`, `行李几点取`, `商品が壊れた`).
- **Polished, Responsive & Accessible UI**: Editorial light-mode design with translucent hairline borders, verified guide source tags, helpfulness micro-feedback, queued replies (rapid clicks never drop answers), single-message entrance animation (no full-history flicker), `prefers-reduced-motion` support, and full mobile optimization from `320px` to `768px` (`16px` mobile input font size, wrapped quick-question chips, zero horizontal overflow).
- **Zero-Dependency Static Site**: Pure HTML, CSS, and vanilla JavaScript (`index.html`, `style.css`, `app.js`). No frameworks, build step, external fonts/CDNs, API keys, or tracking scripts. Ready to upgrade to a live LLM or messaging channel (LINE / WhatsApp / web widget) for production clients.

## Project Structure

```text
.
├── docs/
│   └── screenshot.png   # Desktop preview of the English UI
├── index.html           # Semantic markup & ARIA landmarks
├── style.css            # Responsive design system (desktop & 320–768px mobile)
├── app.js               # Store config, 9 trilingual FAQs, weighted matcher & reply queue
└── README.md            # Trilingual documentation (English-first)
```

## How to Run

1. **Online**: Open **https://sakura-shop-chatbot.cloud.run** directly in any desktop or mobile browser.
2. **Offline / Locally**: Clone or download this repository and double-click `index.html` (or run any static server such as `npx serve .` or `python -m http.server`).

## How to Customize

All client branding and knowledge-base data live cleanly at the top of `app.js`:

1. **`STORE_CONFIG`** (Section 1): Edit the brand header, store name, tagline, badges, info cards, and demo phone per language (`en`, `ja`, `zh`). Welcome greetings and staff-contact messages read directly from `STORE_CONFIG` so no hardcoded store names remain elsewhere.
2. **`FAQ_DATA`** (Section 2): Add, edit, or reorder topics. Each entry defines `strongKeywords`, `normalKeywords`, `weakKeywords`, and localized `en` / `ja` / `zh` content (`label`, `question`, `answer`).
3. **`SMALL_TALK`** (Section 3) & **`UI_TEXT`** (Section 4): Customize greetings, human-handoff guidance, and UI labels.

Save `app.js` and refresh `index.html` to see updates immediately.

---

## 日本語概要 (Japanese Summary)

- **ライブデモ**: https://sakura-shop-chatbot.cloud.run?lang=ja
- **特徴**: 英語・日本語・中国語の3言語切替に対応した、小売・観光店舗向けのオフライン動作AIカスタマーサービスデモです（初回表示は英語、`?lang=ja` および言語設定保存に対応）。
- **収録トピック（全9項目）**: 営業時間、免税手続き（2026年11月以降の出国後リファンド方式に対応）、お支払い方法、返品・交換、無料Wi-Fi、手荷物預かり、おすすめ商品、アクセス・場所、お手洗い。
- **カスタマイズ方法**: `app.js` 冒頭の `STORE_CONFIG` と `FAQ_DATA` を書き換えるだけで実店舗向けに導入可能です。

## 中文简介 (Chinese Summary)

- **在线演示**: https://sakura-shop-chatbot.cloud.run?lang=zh
- **核心亮点**: 面向零售与旅游门店打造的英 / 日 / 中三语零依赖客服演示页面（默认英文，支持 `?lang=zh` 与语言偏好记忆，切换语言可实时翻译全部对话历史）。
- **内置 9 大高频问答**: 营业时间、免税办理（已更新为日本 2026 年 11 月起实施的出境后退税制）、支付方式、退换货政策、免费 Wi-Fi、行李寄存、人气推荐、地址交通与洗手间；支持加权关键词意图匹配与快速连击消息队列。
- **快速定制**: 修改 `app.js` 顶部的 `STORE_CONFIG` 与 `FAQ_DATA` 保存刷新即可生效。

---

## Disclaimer — Fictional Demo Data

All store information shown in this demo — including the fictional shop name (`TOKYO SELECT — Asakusa`), location (`Asakusa Area, Taito-ku, Tokyo`), phone number (`03-XXXX-XXXX`), Wi-Fi credentials (`TOKYO_SELECT_FreeWiFi` / `tokyoselect`), and product examples — is **100% fictional demo data** created solely for demonstration purposes. Tax-free guidance reflects Japan's post-November 2026 refund-after-departure framework; visitors should confirm exact eligibility and refund details with store staff.

## Development Note

Built with AI assistance and human-verified before delivery.
