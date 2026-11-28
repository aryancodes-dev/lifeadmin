<div align="center">

# 🗂️ LifeAdmin

### Turn any real-life Indian admin task into a step-by-step plan — with the documents you need and the real official links.

**No signup. Everything saved on this device.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![PWA](https://img.shields.io/badge/PWA-5A0FC0?style=for-the-badge&logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)
[![No Signup](https://img.shields.io/badge/Signup-Not%20needed-253E35?style=for-the-badge)](https://github.com/aryancodes-dev)

> LifeAdmin — turn any real-life Indian admin task into a step-by-step plan with the documents you need and the real official links. No signup, everything saved on this device.

</div>

---

## ✨ What it does

Indian admin work — Aadhaar corrections, certificates, PAN, passport, voter ID — is confusing: which form, which documents, which website, in what order? LifeAdmin answers all four. Pick a task, and it gives you the **real steps in the right order**, the **exact documents to carry**, and **links to the real official government portals** — nothing invented, nothing fake.

Every workflow follows the official process as published by the government portal linked in each step, and reminds you to verify on the official site before you apply, because rules, fees and forms change.

## 🧭 Features

| Feature | What you get |
|---|---|
| **13 verified workflows** | Aadhaar address change, Aadhaar name correction, address change on five documents, income certificate, domicile / residence certificate, NSP scholarship, driving licence renewal, bank account opening, birth certificate, PAN card, voter ID registration, college admission documents, fresh passport |
| **Step-by-step plans** | Each workflow breaks into ordered steps, each with its real official link — open the portal straight from the step |
| **Document checklists** | Every workflow lists exactly which documents you need, so you never reach the counter unprepared |
| **Task builder** | Start from a ready workflow or build your own task, add steps, set deadlines, and track it to done |
| **Document Vault** | Keep your documents organised in one place on your device |
| **Calendar & agenda** | Deadlines and reminders in a monthly calendar with an upcoming-tasks agenda |
| **Saved plans** | Save any plan and come back to it later — it stays on your device |
| **History** | Everything you created and finished, grouped by day |
| **Ready-to-copy messages** | Polite, ready-to-send messages — follow up on a pending application, request a correction, ask what documents are required, confirm an appointment |
| **Downloadable plans** | Download any plan as a clean standalone document to keep or share |
| **Light & dark theme** | Switch appearance in Settings; your choice is remembered |
| **Keyboard shortcuts** | `/` search tasks · `N` new task · `T` switch theme · `?` help · `Esc` close |
| **Works offline after first load** | Once loaded, everything you saved works without internet — the service worker caches the app shell (official links need internet, as they open government portals). Offline use has not been verified on a real device yet. |
| **Developer Only backend** | Optional own backend (Node.js + Express + SQLite), hidden in Settings — normal users never need it; the app works fully on-device without it |
| **Notification centre** | Bell in the top bar lists overdue tasks, due deadlines and expiring documents, made on this device from your own data |
| **Complete Settings** | Profile &amp; Account (own-backend email + password login), Appearance (light / dark / system), Language, Notifications, Privacy &amp; Data (export, clear history, clear saved plans, delete all — each two-tap), About, Help — Developer Only last |

## 🚀 How to use

1. **Open `index.html`** in any modern browser — or visit the live site on GitHub Pages.
2. **Pick a workflow** from *Start from a ready workflow* — for example, *Change address on Aadhaar*.
3. **Follow the steps** in order. Each step links to the official portal where that step is actually done.
4. **Tick off documents** in the checklist as you arrange them, and **save the plan** to track it.
5. **Check the Calendar** for deadlines, the **Document Vault** for your papers, and **History** to see what you have finished.
6. **Need help?** Open **Help** from the menu — it explains how LifeAdmin works, the shortcuts, and your privacy.

> ⚠️ **Always verify on the official site before you apply.** Rules, fees and forms change, and the official portal is the final word.

## 🛠️ Tech stack

| Layer | Technology |
|---|---|
| Markup | Plain HTML5 — semantic, no framework |
| Styling | Plain CSS3 — custom properties, light/dark themes, responsive grids |
| Logic | Vanilla JavaScript (ES5-style, two UI layers) — no build step, no dependencies |
| Storage | Browser `localStorage` on this device — tasks, vault entries, saved plans, history |
| Backend (optional) | Aryan's own backend — Node.js + Express + SQLite, email + password login (JWT), no key. See `../own-backend/` |

## 📁 File structure

```
lifeadmin-files/
├── index.html      # App shell — views, navigation, help, settings (links style.css + app.js)
├── style.css       # All styles: tokens, shell, cards, calendar, history, settings, print
├── app.js          # All logic: 13 workflow templates, tasks, vault, calendar, saved, history
├── manifest.json   # PWA manifest (name, colours, icons, standalone display)
├── manifest.webmanifest # Same manifest, second filename — so a direct request for manifest.webmanifest also returns 200
├── icon-192.png    # PWA icon, 192x192 — real picture: organiser folder with calendar, document and key on deep green
├── icon-512.png    # PWA icon (maskable), 512x512 — real picture: organiser folder with calendar, document and key on deep green
├── sw.js           # Service worker — network-first, cache fallback for offline use after first load
└── README.md       # You are here
```

## 🔌 Backend setup (optional — Developer Only, own backend)

LifeAdmin works **fully on this device with no backend at all**. The backend is only for the developer, hidden under **Settings → Developer Only** (the very last, collapsed section at the bottom of Settings):

1. Deploy Aryan's own backend first — see `../own-backend/` (Node.js + Express + SQLite). Free on Render: New → Web Service → connect the repo → Render reads `render.yaml` → set `JWT_SECRET` in Render → Environment. It goes live at e.g. `https://aryan-own-backend.onrender.com`.
2. In LifeAdmin, open **Settings → Developer Only** and enter the **Own Backend API Base URL** (e.g. `https://aryan-own-backend.onrender.com`). No key is needed — this backend uses email + password login, not an API key.
3. Tap **Save & connect**. LifeAdmin does a real `GET {URL}/api/health` check and shows honestly whether it is connected or not. The server creates its own tables — there is no setup SQL to run.
4. Go to **Settings → Profile & Account** and **Sign up** with your email + password (at least 6 characters), or **Sign in** if you already have an account. One account works in all 7 own-backend apps. **Sync my data now** saves your plans, documents and history to your backend; signing in on another device pulls them back (only when the device copy is empty).
5. OTP login is also offered (Email me an OTP code) — honest limit: it is a dev OTP, the code is printed in the server console only and no SMS is ever sent.
6. Tap **Remove** in Developer Only any time to disconnect and sign out — the app goes back to on-device-only mode.

Status is shown honestly in both places: Developer Only shows Connected / Saved-but-unreachable / Not configured, and Profile &amp; Account shows Signed in / Not signed in. Your plans and documents still live on this device — connecting a backend does not move or upload them until you sign in and sync.

## ⚙️ Settings — what is in it

| Section | What it does |
|---|---|
| **Profile & Account** | Sign up / sign in with email + password on your own backend, OTP login, display name (saved on this device), Sync my data now, Sign out |
| **Appearance** | Light / Dark / System theme, remembered on this device |
| **Language** | Preferred language (English, Hindi, Bengali, Hinglish) — saved on this device; the app interface itself is in English for now |
| **Notifications** | Enable device notifications, send a test notification, toggles for in-app bell / deadline alerts / document expiry alerts; the bell opens the on-device notification centre |
| **Privacy & Data** | Export my data (JSON download), Clear history, Clear saved plans, Delete all my data — each destructive action asks you to tap twice to confirm |
| **About** | What LifeAdmin does, and credit to Aryan Kumar Shah |
| **Help** | Opens the in-app help drawer (how it works, shortcuts, privacy) |
| **Developer Only** (last, collapsed) | Own Backend API Base URL, Save & connect (real `/api/health` check), Remove |

### Notifications — honest limits

Notifications are created on this device from your own tasks and documents — overdue tasks, deadlines due soon, expired / expiring documents. There is no notification server and nothing is pushed while the app is fully closed. Device notifications appear only after you allow them in Settings → Notifications, and only while LifeAdmin is open (it checks when it opens and every minute while it stays open). The bell always shows your in-app notifications, with a count of unread ones.

## 🌐 Deploy on GitHub Pages

1. Create a repository (e.g. `lifeadmin`) and upload all files in this folder to its root.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Save. Your site goes live at `https://<your-username>.github.io/lifeadmin/`.
5. No build step, no secrets, no server — it is a fully static site.

## 🔒 Privacy

- **There is no account and no server by default.** Tasks, vault entries, attached files and history live in this browser's local storage, on this device only.
- **Nothing is sent anywhere** unless you connect your own backend in Developer Only and sign in — then your plans, documents and history sync to your own server under your account, and only your account can see them.
- **Clearing this browser's site data deletes your on-device data** — download or copy a plan if you want a copy elsewhere.
- Steps and links point to official Indian government portals. LifeAdmin never asks for your Aadhaar number, OTP, password or bank details.

## 🤝 Contributing

1. Fork the repository.
2. Create a branch for your change (`git checkout -b improve-aadhaar-workflow`).
3. Keep workflows honest: steps and links must match the official portal, and never invent a fee, form or document.
4. Test on mobile and desktop before opening a pull request.

## 🙏 Credit

Built by **Aryan Kumar Shah** — aspiring software developer, BCA student at MAKAUT, West Bengal. LifeAdmin is his app for making Indian admin work simple for everyone.

---

<div align="center">

**LifeAdmin — Let's get things done.** 🇮🇳

</div>
