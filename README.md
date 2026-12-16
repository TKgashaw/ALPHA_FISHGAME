<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/decc9a7b-5a5b-47fe-9d47-24b7102e1514

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Install as an app

The app can be installed from a supported browser using its browser menu (for example, **Install app** in Chrome or **Add to Home Screen** in Safari). Install prompts require a secure HTTPS origin, except for local development. After an online visit, the service worker caches the app shell and static assets for basic offline reopening; multiplayer, sign-in, and cashier features still require the server and an internet connection.
