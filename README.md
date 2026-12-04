<p align="center">
  <a href="https://annadan-00.vercel.app/">
    <img src="./Annadan-00/docs/assets/annadan-community-banner.jpg" alt="Annadan Community Banner" width="100%">
  </a>
</p>

<p align="center">
  <img src="./Annadan-00/images/annadan-watermark.jpeg" alt="Annadan Logo" width="180">
</p>

<h1 align="center">Annadan — Community Food Rescue Platform</h1>

<p align="center">
  <strong>Connect • Donate • Nourish</strong>
</p>

<p align="center">
  <a href="https://annadan-00.vercel.app/">
    <img src="https://img.shields.io/badge/LIVE_DEMO-Visit_Annadan-246b45?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo">
  </a>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase">
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel">
</p>

<p align="center">
  A community-driven platform connecting food donors, receivers, NGOs, and volunteers to redistribute surplus food and reduce food waste.
</p>

---

## 🌐 Live Application

<p align="center">
  <a href="https://annadan-00.vercel.app/">
    <strong>🚀 Visit Annadan — Live Website</strong>
  </a>
</p>

**Live URL:** https://annadan-00.vercel.app/

## 📖 About Annadan

Annadan is a community-focused food rescue platform built around one simple mission:

**Good food should reach people who need it.**

The platform connects food donors, receivers, NGOs, and volunteers through a digital environment where surplus food can be published, discovered, and requested.

Our goal is to encourage food sharing, reduce avoidable food waste, and support communities through technology.

## 🎯 Our Mission

- Reduce avoidable food waste.
- Connect food donors with people in need.
- Support NGOs and community organizations.
- Encourage volunteers to participate in food redistribution.
- Use technology to create meaningful social impact.

## ✨ Key Features

| Feature | Description |
|---|---|
| 🔐 Authentication | Registration, login, and email confirmation using Supabase Auth. |
| 👥 Role-Based Access | Different experiences for donors, receivers, NGOs, volunteers, and administrators. |
| 🍲 Food Donations | Publish and manage surplus food listings. |
| 🔎 Food Discovery | Browse available food and submit donation requests. |
| 📋 Request Management | Review, approve, reject, cancel, and complete food claims. |
| 🤝 Community Partners | Partner applications and sponsor directory. |
| 👤 User Profiles | Account information and activity tracking. |
| 💬 Feedback System | Collect community feedback. |
| 🤖 AI Assistant | Gemini-powered Annadan Assistant. |
| 📍 Location Tools | Leaflet and OpenStreetMap integration with browser location support. |

## 🧭 How Annadan Works

<p align="center">
  <img src="./Annadan-00/docs/assets/donation-workflow.svg" alt="Annadan Food Donation Workflow" width="100%">
</p>

1. **Donors:** Publish surplus food donations.
2. **Receivers / NGOs:** Discover available food and submit requests.
3. **Donors:** Review and manage incoming food requests.
4. **Volunteers:** Browse food listings and support community coordination.

## 👥 User Roles

| Role | Responsibilities |
|---|---|
| Donor | Publish food donations and manage incoming requests. |
| Receiver / NGO | Browse available food and request donations. |
| Volunteer | Browse food listings and support coordination. |
| Administrator | Administrative permissions through database policies. |

## 🛠️ Technology Stack

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black">
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white">
  <img src="https://img.shields.io/badge/Google_Gemini-8E75B2?style=flat-square&logo=googlegemini&logoColor=white">
  <img src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white">
  <img src="https://img.shields.io/badge/Leaflet-199900?style=flat-square&logo=leaflet&logoColor=white">
</p>

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layouts |
| JavaScript ES Modules | Frontend functionality |
| Supabase Auth | Authentication |
| Supabase PostgreSQL | Database |
| PostgreSQL RLS | Database access control |
| Supabase Edge Functions | Server-side integrations |
| Google Gemini API | AI assistant |
| Leaflet / OpenStreetMap | Location mapping |
| Vercel | Frontend hosting |

## 📄 Application Pages

| Page | Purpose |
|---|---|
| `index.html` | Dashboard |
| `login.html` | User login |
| `register.html` | Account registration |
| `auth-callback.html` | Authentication callback |
| `create-donation.html` | Create food donation |
| `donations.html` | Browse food donations |
| `requests.html` | Manage food requests |
| `profile.html` | User profile |
| `activity.html` | User activity |
| `community-partners.html` | Community partnerships |
| `gemini-assistant.html` | AI assistant |
| `feedback.html` | Community feedback |
| `features.html` | Platform features |
| `impact.html` | Impact overview |
| `settings.html` | Account settings |

## 💻 Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
cd YOUR-REPOSITORY/Annadan-00
```

### 2. Start a Local Server

```bash
python -m http.server 5500
```

### 3. Open in Browser

```text
http://localhost:5500/login.html
```

The application uses JavaScript ES modules. Use a local HTTP server instead of opening HTML files directly with `file://`.

## ☁️ Deployment on Vercel

Annadan is deployed using Vercel.

**Production URL:** https://annadan-00.vercel.app/

Recommended Vercel configuration for the current GitHub folder structure:

| Setting | Value |
|---|---|
| Framework Preset | Other |
| Root Directory | `Annadan-00` |
| Build Command | Empty |
| Output Directory | `.` |
| Install Command | Empty |

The static frontend does not require a separate frontend build command.

## 🔧 Supabase Configuration

Annadan uses Supabase for authentication and database operations.

Configure the production URL under:

**Supabase Dashboard → Authentication → URL Configuration**

```text
Site URL:
https://annadan-00.vercel.app

Redirect URL:
https://annadan-00.vercel.app/**

Authentication Callback:
https://annadan-00.vercel.app/auth-callback.html
```

Apply SQL migrations from:

```text
supabase/migrations/
```

The Gemini Assistant uses a Supabase Edge Function. Configure `GEMINI_API_KEY` in Supabase Edge Function Secrets.

Never expose privileged API keys or service-role credentials in public frontend code or GitHub.

## 🔒 Security

Security-related technologies used in the project include:

- Supabase Authentication.
- PostgreSQL Row Level Security (RLS).
- Database-side authorization policies.
- Supabase Edge Functions for server-side integrations.

Client-side access restrictions are not a replacement for server-side authorization.

## 🚧 Current Development Scope

Some capabilities are not yet fully implemented as production services:

- Online partner payments.
- Food image uploads and managed storage.
- General transactional email/SMS notifications.
- Volunteer assignment and live delivery tracking.
- Donation-specific GPS mapping.
- Independently audited impact reporting.

The location map currently uses browser location rather than displaying individual donation coordinates.

## 📁 Project Structure

```text
Repository/
│
├── README.md
│
└── Annadan-00/
    │
    ├── index.html
    ├── login.html
    ├── register.html
    ├── auth-callback.html
    ├── create-donation.html
    ├── donations.html
    ├── requests.html
    ├── profile.html
    ├── activity.html
    ├── community-partners.html
    ├── gemini-assistant.html
    ├── feedback.html
    ├── features.html
    ├── impact.html
    ├── settings.html
    │
    ├── css/
    │   └── style.css
    │
    ├── js/
    │   ├── app-shell.js
    │   ├── auth.js
    │   ├── dashboard.js
    │   ├── supabase-client.js
    │   └── ...
    │
    ├── images/
    │   └── annadan-watermark.jpeg
    │
    ├── docs/
    │   └── assets/
    │       ├── annadan-community-banner.jpg
    │       └── donation-workflow.svg
    │
    └── supabase/
        ├── functions/
        │   └── gemini-assistant/
        │       └── index.ts
        │
        └── migrations/
```

## 🤝 Contributing

Contributions, ideas, bug reports, and suggestions are welcome.

You can contribute by:

- Reporting bugs.
- Suggesting new features.
- Improving the user experience.
- Enhancing security.
- Improving documentation.

Please avoid including private information, API keys, or credentials in issues and pull requests.

## 📜 License

No license file is currently included in this repository. Standard copyright applies until an explicit license is added.

---

## ❤️ Our Vision

We believe technology can help communities share resources more effectively.

Annadan aims to connect people, reduce food waste, and encourage a culture of sharing and compassion.

<p align="center">
  <strong>Annadan — Share Food, Spread Happiness.</strong>
</p>

<p align="center">
  <a href="https://annadan-00.vercel.app/">
    <img src="https://img.shields.io/badge/EXPLORE_ANNADAN-Visit_Live_Website-246b45?style=for-the-badge&logo=vercel&logoColor=white" alt="Explore Annadan">
  </a>
</p>
