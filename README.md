<p align="center">
  <img src="Client/public/logo.png" alt="ShifraAI Logo" width="120" />
</p>

<h1 align="center">ShifraAI — Voice-Enabled AI Website Assistant Builder</h1>

<p align="center">
  <a href="https://github.com/Arpitsingh16/AI_Assistant/actions/workflows/ci.yml"><img src="https://github.com/Arpitsingh16/AI_Assistant/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT" /></a>
  <img src="https://img.shields.io/badge/React-19-61DAFB.svg" alt="React 19" />
  <img src="https://img.shields.io/badge/Express-5-339933.svg" alt="Express 5" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose_9-47A248.svg" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Razorpay-Integrated-0C2451.svg" alt="Razorpay" />
</p>

A full-stack SaaS platform to **build, customize, and embed a smart voice-enabled AI virtual assistant into any website with a single `<script>` tag** — complete with an animated orb popup, custom business name/tone/voice/theme, **React 19, Vite 8, Tailwind CSS v4, Express 5, MongoDB, Firebase Google Auth, Google Gemini (BYOK), and Razorpay**.

---

## Features

- **Visual Assistant Builder** (`/builder`) — Customize your assistant's settings, behavior, and live preview (`AssistantPreview`) before embedding.
- **One-Line Website Embed** — Drop a single script tag (`assistant.js` + `assistant.css`) onto any HTML site (see [`test-site/index.html`](test-site/index.html)):
  ```html
  <script
    src="https://your-host/assistant.js"
    data-user-id="YOUR_ASSISTANT_USER_ID">
  </script>
  ```
- **Bring-Your-Own Gemini API Key** — Tracks per-user Gemini key health (`active`, `invalid`, `quota_exceeded`) directly in MongoDB.
- **Razorpay Billing Integration** (`/billing`) — Order creation and server-side payment verification.
- **Split CORS Architecture** — Strict credentialed CORS for dashboard/auth/billing routes; public CORS for the embeddable `/api/assistant` endpoints.
- **Firebase Google Auth + JWT Cookies** — Secure session handling with protected dashboard routes.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend (`Client/`)** | React 19, Vite 8, Tailwind CSS v4, React Router DOM 7, Axios, Firebase Auth, React Hot Toast, React Icons |
| **Backend (`Server/`)** | Node.js (ESM), Express 5, MongoDB (Mongoose 9), JWT, Cookie Parser, CORS, Razorpay SDK, Google Gemini API |
| **Embed Widget** | Vanilla JS & CSS (`Client/public/assistant.js`, `Client/public/assistant.css`) |

---

## Project Structure

```text
ShifraAI/
├── Client/
│   ├── .env.example            # Frontend env template
│   ├── public/
│   │   ├── assistant.js        # Embeddable AI widget script
│   │   ├── assistant.css       # Embeddable widget styles
│   │   ├── logo.png
│   │   └── mic.svg
│   └── src/
│       ├── Components/         # AssistantPreview, Navbar, ProtectedRoute
│       ├── pages/              # Home, Login, Builder, Billing
│       └── utils/firebase.js   # Firebase Google Auth setup
├── Server/
│   ├── .env.example            # Backend env template
│   ├── Configs/                # ConnectDB, gemini, razorpay, token
│   ├── Controllers/            # assistant, auth, billing, user
│   ├── Middleware/             # isAuth
│   ├── Models/                 # User, Billing
│   ├── Routes/                 # assistant, auth, billing, user
│   └── index.js
├── test-site/
│   └── index.html              # Minimal host page testing the embedded widget
└── .github/workflows/ci.yml    # Automated Client build & Server syntax check
```

---

## API Overview

| Method | Endpoint | CORS | Auth | Purpose |
|---|---|---|---|---|
| `POST` | `/api/auth/google` | Private | Public | Exchange Firebase Google login for JWT cookie |
| `GET` | `/api/auth/logout` | Private | Public | Clear session cookie |
| `GET` | `/api/user/current-user` | Private | Required | Get authenticated user profile |
| `POST` | `/api/user/save-assistant` | Private | Required | Save assistant configuration |
| `POST` | `/api/billing/order` | Private | Required | Create Razorpay order |
| `POST` | `/api/billing/verify` | Private | Required | Verify Razorpay payment |
| `GET` | `/api/assistant/config/:userId` | Public | Public | Load widget configuration for host site |
| `POST` | `/api/assistant/ask` | Public | Public | Send a prompt to the user's Gemini-backed assistant |

---

## Local Setup

### 1. Server (`Server/`)

```bash
cd Server
cp .env.example .env    # Fill in MongoDB, JWT secret & Razorpay keys
npm install
npm run dev
```

### 2. Client (`Client/`)

```bash
cd ../Client
cp .env.example .env    # Fill in VITE_FIREBASE_API_KEY & VITE_RAZORPAY_KEY_ID
npm install
npm run dev             # http://localhost:5173
```

### 3. Test the Embed Widget

Open [`test-site/index.html`](test-site/index.html) with the client and server running (update `data-user-id` to your user ID).

---

## Note on Gemini API Model

[`Server/Configs/gemini.js`](Server/Configs/gemini.js) currently targets `gemini-3.5-flash` via query param. You may want to switch to a current model endpoint (e.g., `gemini-2.5-flash`) and send the key via the `x-goog-api-key` header in production.

---

## License

Licensed under the [MIT License](LICENSE).

**Built by [Arpit Singh](https://github.com/Arpitsingh16)** · [arpitchauhan1607@gmail.com](mailto:arpitchauhan1607@gmail.com)
