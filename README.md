# AI Visibility Studio

Static, mobile-first marketing site for an AI visibility agency helping local businesses appear in ChatGPT & AI assistant recommendations.

## Files
- `index.html` — All 7 sections (Hero, Problem, How It Works, Pricing, Proof placeholders, Lead Form, FAQ & Footer)
- `style.css` — Dark navy + electric green theme, glassmorphism cards, responsive layout, `prefers-reduced-motion` support
- `script.js` — Animated chat demo, scroll-reveal & timeline draw, prefilled `wa.me` lead generator, FAQ accordion

## Before Publishing
1. Open `script.js` and replace `CONFIG.WHATSAPP_NUMBER` (`"919999999999"`) with your real WhatsApp number (with country code, no `+` or spaces).
2. Replace the Monthly Re-Check price placeholder and add real before/after client screenshots in `#proof`.

## Deploy Steps (Free Static Hosting)
### Option A: Netlify Drop
1. Open https://app.netlify.com/drop
2. Drag and drop the `ai-visibility-studio/` folder onto the page.
3. Your live HTTPS URL is ready in seconds.

### Option B: GitHub Pages
1. Push the `ai-visibility-studio/` files to a GitHub repository.
2. Go to **Settings -> Pages -> Deploy from a branch** (`main`, `/root` or `/docs`).
3. Save and open the published `github.io` URL.
