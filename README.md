# AI Customer-Service Chatbot Demo

A lightweight, zero-dependency customer-service chatbot demo designed for a retail shop. It provides instant multilingual FAQ responses (with Japanese as a primary language and additional languages such as Chinese available as an option) and works completely offline in any modern web browser.

## Key Features

- **Multilingual FAQ Support**: Built for Japanese retail operations with instant language switching (Japanese primary, plus Chinese included in this demo; easily extensible to English or other languages) and per-message side-by-side translation toggle.
- **Zero-Dependency Static Site**: Pure HTML, CSS, and vanilla JavaScript (`index.html`, `style.css`, `app.js`). No frameworks, build step, external CDN calls, backend server, or API keys required.
- **Quick FAQ Chips & Keyword Matching**: Includes 8 common retail customer-service topics (business hours, tax-free shopping, payment methods, returns/exchanges, free Wi-Fi, luggage storage, product recommendations, and store access) plus keyword-based free-text search and small-talk handling.
- **Responsive Design**: Works on both desktop (two-column store info + chat layout) and mobile screens (slide-out store info drawer).
- **LLM-Ready Architecture**: Designed so the offline keyword engine can be upgraded to connect to a live AI/LLM API or messaging channel (such as LINE) when deployed for a real business.

## Project Structure

```text
.
├── index.html   # Main application markup
├── style.css    # Responsive styles (no external dependencies)
├── app.js       # Store configuration, multilingual FAQ data, and chat logic
└── README.md    # Documentation
```

## How to Open

1. Download or clone this repository.
2. Open `index.html` directly in any modern browser (Chrome, Edge, Safari, Firefox) — no server required.
   - Optionally, you can serve the folder with any static file server (e.g., `npx serve .` or `python -m http.server`).

## How to Customize FAQ Data

All store information and FAQ entries are centralized at the top of `app.js` for easy customization:

1. **`STORE_CONFIG`** (Section 1 of `app.js`): Update the shop name, tagline, badges, business hours, address, tax-free threshold, and payment summary for each language.
2. **`FAQ_DATA`** (Section 2 of `app.js`): Add, edit, or remove FAQ items. Each entry contains:
   - `id`: Unique identifier
   - `keywords`: Trigger keywords (Japanese, Chinese, English, etc., case-insensitive)
   - Language objects (e.g., `ja`, `zh`, or additional language keys): `label`, `question`, and `answer` (`title`, `body`, `bullets`, `tip`)
3. **`SMALL_TALK`** (Section 3 of `app.js`): Customize greetings, thank-you replies, and staff/contact guidance.
4. **`UI_TEXT`** (Section 4 of `app.js`): Customize interface labels, placeholders, and fallback messages.

Save `app.js` and refresh `index.html` to see your changes immediately.

## Disclaimer — Fictional Demo Data

All shop details shown in this demo — including the store name (`さくら薬局・浅草お土産堂` / `樱花药妆・浅草伴手礼店`), street address, phone number (`03-5555-0192`), Wi-Fi credentials, and product listings — are **fictional demo data** created solely for demonstration purposes.

## Development Note

This demo was built with AI assistance and human-verified before delivery.
