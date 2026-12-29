# AI Customer-Service Chatbot Demo

> **Live Demo:** https://sakura-shop-chatbot.cloud.run  
> Try the deployed interactive demo directly in your browser — no login or setup required.

A lightweight, zero-dependency customer-service chatbot demo designed for a retail shop. It provides instant multilingual FAQ responses (with Japanese as a primary language and additional languages such as Chinese available as an option) and runs completely offline in any modern web browser.

## Screenshot

![AI Customer-Service Chatbot Demo desktop interface showing the fictional retail shop sidebar, language toggle, welcome greeting, quick FAQ chips, and chat input](docs/screenshot.png)

*Screenshot captured from the live demo (`1280×860` desktop viewport). All shop details, hours, address, phone number, and Wi-Fi credentials shown above are fictional demo data.*

## Key Features

- **Multilingual FAQ Support**: Built for Japanese retail operations with instant language switching (Japanese primary, plus Chinese included in this demo; easily extensible to English or other languages) and a per-message side-by-side translation toggle.
- **Zero-Dependency Static Site**: Pure HTML, CSS, and vanilla JavaScript (`index.html`, `style.css`, `app.js`). No frameworks, build step, external CDN calls, backend server, or API keys required.
- **Quick FAQ Chips & Keyword Matching**: Covers 8 common retail customer-service topics (business hours, tax-free shopping, payment methods, returns/exchanges, free Wi-Fi, luggage storage, product recommendations, and store access) plus keyword-based free-text search and small-talk handling.
- **Responsive & Accessible UI**: Desktop two-column layout and mobile slide-out store info drawer, with keyboard focus indicators, ARIA live chat log labels, and `prefers-reduced-motion` support.
- **LLM-Ready Architecture**: Designed so the offline keyword engine can be upgraded to connect to a live AI/LLM API or messaging channel (such as LINE) when deployed for a real business.

## Project Structure

```text
.
├── docs/
│   └── screenshot.png   # Desktop preview of the chatbot UI
├── index.html           # Main application markup
├── style.css            # Responsive styles (no external dependencies)
├── app.js               # Store configuration, multilingual FAQ data, and chat logic
└── README.md            # Documentation
```

## How to Run

### Option 1: Open the Live Demo

Visit **https://sakura-shop-chatbot.cloud.run** in any desktop or mobile browser.

### Option 2: Run Locally (Offline)

1. Download or clone this repository.
2. Open `index.html` directly in any modern browser (Chrome, Edge, Safari, Firefox) — no server or internet connection required.
3. Optionally, serve the folder with any static file server (for example, `npx serve .` or `python -m http.server`).

## How to Customize FAQ Data

All store information and FAQ entries are centralized at the top of `app.js` for straightforward customization:

1. **`STORE_CONFIG`** (Section 1 of `app.js`): Update the shop name, tagline, badges, business hours, address, tax-free threshold, and payment summary for each language.
2. **`FAQ_DATA`** (Section 2 of `app.js`): Add, edit, or remove FAQ items. Each entry contains:
   - `id`: Unique identifier
   - `keywords`: Trigger keywords (Japanese, Chinese, English, etc., case-insensitive)
   - Language objects (e.g., `ja`, `zh`, or additional language keys): `label`, `question`, and `answer` (`title`, `body`, `bullets`, `tip`)
3. **`SMALL_TALK`** (Section 3 of `app.js`): Customize greetings, thank-you replies, and staff/contact guidance.
4. **`UI_TEXT`** (Section 4 of `app.js`): Customize interface labels, placeholders, accessibility labels, and fallback messages.

Save `app.js` and refresh `index.html` to see your changes immediately.

## Disclaimer — Fictional Demo Data

All shop details shown in this demo — including the store name (`さくら薬局・浅草お土産堂` / `樱花药妆・浅草伴手礼店`), street address (`東京都台東区浅草 1-18-8`), phone number (`03-5555-0192`), Wi-Fi credentials (`Sakura_Asakusa_FreeWiFi` / `sakura2026`), and product listings — are **fictional demo data** created solely for demonstration purposes.

## Development Note

This demo was built with AI assistance and human-verified before delivery.
