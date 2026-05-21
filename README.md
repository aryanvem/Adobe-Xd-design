# PopX App — React JS

Pixel-perfect React implementation of the **PopX** mobile app design.  
The phone frame (390 × 844 px) is centered on the page on desktop, and fills the screen on mobile.

## Screens

| Route | Screen |
|---|---|
| `/` | Welcome — "Welcome to PopX" |
| `/login` | Login — Email & password sign-in |
| `/create-account` | Create Account — Registration form |
| `/account-settings` | Account Settings — Profile view |

## Tech Stack

- **React 18** + **React Router DOM v6**
- **CSS Modules** (scoped per page, zero global leakage)
- **Google Fonts** — Poppins 400/500/600/700/800

## Run Locally

```bash
npm install
npm start
# Opens http://localhost:3000
```

## Build for Production

```bash
npm run build
# Output goes to /build folder
```

---

## Deploy to Netlify

### Option A — Netlify CLI (fastest)

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=build
```

### Option B — Netlify Dashboard (drag & drop)

1. Run `npm run build` locally
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Deploy manually**
3. Drag the `build/` folder into the deploy area
4. Done ✅

### Option C — GitHub + Netlify (auto-deploy)

1. Push this repo to GitHub
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import from Git**
3. Connect your GitHub repo
4. Set:
   - **Build command:** `npm run build`
   - **Publish directory:** `build`
5. Click **Deploy site**

> The `netlify.toml` file in the root handles SPA routing automatically — no extra config needed.

---

## Project Structure

```
popx-react/
├── public/
│   └── index.html
├── src/
│   ├── pages/
│   │   ├── WelcomeScreen.jsx
│   │   ├── WelcomeScreen.module.css
│   │   ├── LoginScreen.jsx
│   │   ├── LoginScreen.module.css
│   │   ├── CreateAccountScreen.jsx
│   │   ├── CreateAccountScreen.module.css
│   │   ├── AccountSettingsScreen.jsx
│   │   └── AccountSettingsScreen.module.css
│   ├── App.js
│   ├── index.js
│   └── index.css
├── netlify.toml
└── package.json
```
