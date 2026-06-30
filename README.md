# MG Constructions & Builders — Website

Modern, responsive single-page website for MG Constructions & Builders.
**100% frontend — no backend server required.**

---

## ✨ Features

- Full-screen hero with animated counters and construction imagery
- Smooth scroll navigation with active section highlighting
- Scroll-reveal animations (respects `prefers-reduced-motion`)
- Lead capture form — accepts **phone number or email**
- Owner receives an **email notification instantly** via Formspree (free, no backend)
- Mobile-responsive with Tailwind CSS

---

## 🏗 Tech Stack

| Layer        | Technology              |
|--------------|--------------------------|
| Framework    | React 18                |
| Styling      | Tailwind CSS 3           |
| Icons        | Lucide React              |
| Form/Email   | Formspree (free, frontend-only) |

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Connect your email (2 minutes, free)

1. Go to **[formspree.io](https://formspree.io)** and sign up free
2. Click **New Form**, name it (e.g. "MG Constructions Leads")
3. Set the destination email to your inbox (e.g. `info@mgconstructions.in`)
4. Copy the endpoint they give you — looks like:
   `https://formspree.io/f/abcdwxyz`
5. Open `src/components/Contact.jsx` and paste your Form ID here:

   ```js
   const FORMSPREE_ENDPOINT = 'https://formspree.io/f/abcdwxyz';
   ```

That's it — every form submission now lands directly in your inbox. No server, no `.env`, no hosting cost for the backend.

### 3. Run locally

```bash
npm start
# Opens http://localhost:3000
```

### 4. Build for production

```bash
npm run build
# Outputs static files to /build — deploy anywhere (Vercel, Netlify, GitHub Pages)
```

---

## 📁 Project Structure

```
mg-constructions/
├── package.json
├── tailwind.config.js
├── public/
│   └── index.html
└── src/
    ├── App.js
    ├── index.js
    ├── index.css                  # Tailwind directives + custom utilities
    ├── hooks/
    │   └── useScrollReveal.js
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Services.jsx
        ├── Projects.jsx
        ├── WhyUs.jsx
        ├── Process.jsx
        ├── Testimonials.jsx
        ├── Contact.jsx             # ← Formspree endpoint goes here
        └── Footer.jsx
```

---

## 🌐 Free Deployment (Frontend Only)

Deploy the static build to any of these free hosts:

- **[Vercel](https://vercel.com)** — connect your GitHub repo, auto-deploys on push
- **[Netlify](https://netlify.com)** — drag-and-drop the `/build` folder, or connect Git
- **[GitHub Pages](https://pages.github.com)** — free static hosting straight from your repo

No backend, no database, no monthly server cost. The whole site — including the contact form — runs entirely from static files.

---

## 🔌 Optional Future Enhancements

| Feature              | How                                                       |
|-----------------------|------------------------------------------------------------|
| WhatsApp quick-chat   | Add a `wa.me` link button in Hero/Contact                  |
| Google Analytics      | Add `gtag` script to `public/index.html`                   |
| Custom domain         | Point your domain to Vercel/Netlify DNS                    |
| Real backend later    | If you outgrow Formspree's 50/month limit, swap in a small Express API — `Contact.jsx`'s `handleSubmit` is the only function that needs to change |

---

## 📧 Contact

MG Constructions & Builders · Karnataka, India
Email: info@mgconstructions.in · Web: www.mgconstructions.in
