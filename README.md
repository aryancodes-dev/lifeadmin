# 🎓 StudySOS — Study Less Randomly. Prepare More Intelligently.

<div align="center">

![StudySOS](https://img.shields.io/badge/StudySOS-Live-FFB86B?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-2.0-243B67?style=for-the-badge)
![Platform](https://img.shields.io/badge/Web-PWA-FFB86B?style=for-the-badge)
![Backend](https://img.shields.io/badge/Backend-Supabase-3ECF8E?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

**The complete, intelligent, AI-powered exam preparation platform.**

*Upload your syllabus → Analyse your exam → Learn → Practise → Real mock exam → Analyse results → Revise intelligently.*

[🚀 Live Demo](https://aryancodes-dev.github.io/studysos/) • [📖 How to Use](#-how-to-use) • [⚙️ Backend Setup](#️-backend-setup-supabase) • [🤝 Contributing](#-contributing)

</div>

---

## ✨ What is StudySOS?

**StudySOS turns your syllabus into a complete preparation plan — honestly, with no fake questions and no fake promises.**

Upload a syllabus (PDF, photo, or text) and StudySOS:
- Reads it properly — real text, or OCR for scanned pages and photos
- Breaks it into subjects, units, chapters, topics and subtopics
- Builds a **real day-by-day timetable** up to your exam date
- Gives you practice questions, flashcards, notes, and **real timed mock exams** in your exam's actual pattern
- Tracks your weak topics, your mistakes, and your progress — and tells you exactly what to revise next

> **Honesty rules, built in:**
> - Only **your uploaded papers** are analysed for PYQs — never fabricated, never "predicted" exam questions
> - Actual PYQ / Repeated / Generated practice / Prediction-estimate are **clearly labelled separately**
> - No guarantee of exam questions. Ever.
> - MAKAUT's official PYQ database covers **2009–2013 only** — StudySOS says so, and shows the gaps honestly

---

## 🎯 Features

### 📄 1. Upload Syllabus — PDF, Photo, or Text
| Upload type | How it works |
|---|---|
| **PDF** | Real text-layer extraction (pdf.js). Scanned PDFs get an OCR offer. Never shows raw PDF binary, `stream` / `endobj` / JFIF garbage |
| **Photo / Screenshot** | Full OCR — photo is prepared first (black bars trimmed, enlarged, contrast fixed), tried at **all 4 rotations**, and scored by real words. Your sideways syllabus photo reads correctly. If it can't be read clearly, it says so — no garbage text |
| **.txt / Paste** | Clean text, binary-garbage rejected automatically |
| **Upload progress** | Live **% + progress bar** on every upload — image OCR, PDF extraction, scanned-PDF OCR, .txt — never looks stuck |

### 🧠 2. Intelligent Syllabus Analysis
- Auto-detects subjects, units, chapters, topics, subtopics
- Removes duplicate topics, corrects obvious extraction errors
- Clean hierarchical structure — edit, rename, add, remove, rearrange topics
- **Your priority only** — you mark each topic High / Medium / Low. Priority is never auto-invented

### 📚 3. Learn — Your Way
- **7-step workflow:** Upload syllabus → Analyse the exam → Learn → Practise → Real mock exam → Analyse results → Revise intelligently
- **Notes** — folders, bookmarks, search, copy, real PDF export
- **Flashcards** — create your own, flip, mark known / unknown
- **Formula sheets** + quick revision
- **Focus timer** — real countdown, custom minutes, distraction-free study mode
- **Streaks + daily goals**

### 📝 4. Practise — Your Own Question Bank
- Add your own questions per topic (question + 4 options + correct answer + explanation)
- Timed MCQ quizzes from **your** questions, with negative-marking setting
- **Mistake notebook** — every wrong answer, saved for revision
- **Weak-topic identification** — computed from your actual answers, not guessed

### 🏆 5. Real Exam Mode — Your Exam's Real Pattern
| Exam | Pattern |
|---|---|
| **MAKAUT BCA** | Group A 10×1, Group B any 3 of 5 ×5, Group C any 3 of 5 ×15 = 100 |
| **JEE Main** | MCQ + numerical, negative marking |
| **UPSC** | Prelims MCQ + negative / Mains descriptive |
| **GATE** | MCQ / MSQ / NAT, negative on MCQ only |
| **CA** | MCQ + descriptive mix |
| **CBSE / ICSE / WBBSE / WBCHSE / NEET / SSC / Banking / State boards / Custom** | Per-exam real patterns, or your own custom pattern |

Real countdown, autosave, reload survival, **auto-submit at zero**, leave-warning, **no hints** — a real exam, not a quiz with a timer on top.

### 📊 6. Analyse Results + Revise Intelligently
- Detailed results + **per-question review**
- Personal analysis + improvement plan
- Weak-topic revision + **spaced repetition**
- **Trend report with charts** — from your own uploaded papers only (e.g. "1 paper, 2024, 4 questions")

### 📖 7. PYQ Library — Real Sources Only
- **MAKAUT:** official 2009–2013 + unofficial 2018–2025, with named papers (e.g. BCAC102 C — 2024, 2025; BCAC101 Digital Electronics — 2025)
- **CBSE, JEE, UPSC, GATE, ICAI, WB boards** — official source links only
- Unverified links are labelled *"link not yet verified — check the official site"* — never guessed URLs
- Only uploaded papers are analysed

### 🔔 Notifications
- Bell with unread-count badge
- Exam countdowns (7 days / 3 days / tomorrow / exam day), study reminders, weak-topic nudges
- Phone/browser notifications, per-type switches, daily reminder at a time you pick, test notification

### 👤 Real Login + User Database
- **Sign up / Sign in** with email + password
- **True email OTP** — send code + verify, no fake OTP
- **Continue with Google**
- **Forgot password** + sign out
- Every real sign-in creates a **profiles** row in Supabase (name, email, joined date, last active)
- Your subjects, notes, questions, mock results and progress sync by user ID — **sign in on any device, everything comes back**
- No fake users. No demo login. A profile exists only after a real sign-in.

### 🎨 Design
- Warm paper `#FAF9F6`, deep blue `#243B67`, amber `#FFB86B`, mint `#BDEDDC`
- Desktop sidebar: Dashboard / Exams / Subjects / Practice / Revision / Progress
- Mobile bottom nav: Home / Learn / Practice / Progress + large Today's Mission card
- English + Hinglish, light + dark mode, low-data mode
- Mobile-first, no horizontal overflow

---

## 🚀 How to Use

### For Students — Your First Exam in 5 Steps
1. **Open StudySOS** — no sign-up needed to start
2. **Create your exam** — name, subject, exam date, daily study hours, preparation level
3. **Upload your syllabus** — PDF, photo, or paste the text. Watch the **% progress bar**
4. **Check your topics** — edit, set priorities, tick topics done as you learn
5. **Follow Today's Mission** — your real tasks for today, with minutes. Practise, take a mock, revise your weak topics

### The 7-Step Flow
```
🎓 Prepare for My Exam
1. Upload syllabus    →  2. Analyse the exam    →  3. Learn
4. Practise           →  5. Real mock exam      →  6. Analyse results
7. Revise intelligently
```

### Exams Supported
MAKAUT • CBSE • ICSE • WBBSE • WBCHSE • JEE Main • JEE Advanced • NEET • UPSC CSE • GATE • CA Foundation / Inter / Final • SSC • Banking • State boards • Other / Custom

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript (single-page app) |
| PWA | Manifest + Service Worker, installable, offline-ready |
| PDF | pdf.js (CDN) + built-in `assets/pdf-text.js` backup reader |
| OCR | Tesseract.js (loads once from CDN, needs internet the first time) |
| Backend | **Supabase** (free) — Auth, PostgreSQL, Row Level Security, Storage |
| Hosting | GitHub Pages |

---

## 📁 Project Structure

```
studysos/
├── index.html                  # The app — UI, layout, all screens
├── style.css                   # All styling
├── app.js                      # All app logic
├── assets/
│   ├── pdf-text.js             # Built-in PDF text extractor (backup reader)
│   ├── sw.js                   # Service worker (offline + notifications)
│   ├── manifest.webmanifest    # PWA manifest
│   └── icon.svg                # App icon
└── README.md                   # You are here
```

> The `assets/` files **must stay in the `assets/` folder**, beside `index.html` at the root.

---

## ⚙️ Backend Setup (Supabase)

> **Only the owner does this once. Other users just open the app, sign up with email/Google, and study — no Supabase account, no keys, no SQL for them.**

### Step 1 — Create the project
1. Go to https://supabase.com/ → **New project**
2. Name it **`StudySOS`**, choose the Free plan, create it

### Step 2 — Copy the keys
1. In your StudySOS project → **Settings → API**
2. Copy the **Project URL** — looks like `https://xouengqptjqqoztluvmk.supabase.co`
3. Copy the **Publishable key** — starts with `sb_publishable_…`
4. ⚠️ **Never** copy the `service_role` / secret key into the app, and never send any key in chat

### Step 3 — Paste them in StudySOS
1. Open StudySOS → **Account** (bottom bar) → **Backend Setup**
2. Paste the **Project URL** in the first box
3. Paste the **Publishable key** in the second box
4. Tap **Save & connect**

### Step 4 — Run the setup SQL
1. In StudySOS → Account → Backend Setup, tap **Copy setup SQL**
2. In Supabase → **SQL Editor → New query** → paste it → **Run**
3. It must say: **"Success. No rows returned."**
4. Back in StudySOS, tap **Save & connect** again — it should say **Connected**

> Until connected, the app says honestly: *"Backend not connected yet — data is on this device only"*. No fake Google login, no fake OTP.

### Step 5 — Enable login providers
Supabase → **Authentication → Providers** → enable **Email** and **Google**.

---

## 🌐 Deploy to GitHub Pages

1. Create a **Public** repo named **`studysos`** on GitHub
2. Upload **all files** from this folder to the repo root (`index.html`, `style.css`, `app.js` at the root, `assets/` folder beside them)
3. Repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main` → Folder: `/ (root)` → **Save**
4. Your site goes live at `https://aryancodes-dev.github.io/studysos/`

---

## 🔒 Privacy & Security

- No API keys or secrets are hardcoded in the app — ever
- Your Supabase keys are entered by you, stored only on your device
- Your data syncs under **your** user ID only — Row Level Security means no user can see another user's data
- No fake login, no fake OTP, no fake data — everything is real or clearly labelled

---

## 🤝 Contributing

Found a wrong PYQ source, a changed exam pattern, or a bug?
Open an issue with the **official source link** — real sources only, no invented data.

---

<div align="center">

**Built by [Aryan Kumar Shah](https://github.com/aryancodes-dev) — Aspiring Software Developer**

*Study less randomly. Prepare more intelligently.* 🎓

</div>
