# Annadan — Community Food Rescue Platform

**Connect • Donate • Nourish**

Annadan is a community-focused food rescue platform designed to connect food donors, receivers, NGOs, and volunteers. It helps communities share surplus food, coordinate food requests, and reduce avoidable food waste.

<p align="center">
  <strong>Live Application:</strong>
  <a href="https://annadan-00.vercel.app/">Annadan</a>
</p>

## Overview

Annadan provides a role-based platform for publishing surplus food, discovering available donations, and managing food requests.

The frontend is built with HTML, CSS, and JavaScript ES modules. Supabase provides authentication and database services, while a Supabase Edge Function connects the authenticated AI assistant to the Gemini API.

## Key Features

- User registration, login, and email confirmation.
- Role-based experiences for donors, receivers/NGOs, volunteers, and administrators.
- Publish and browse surplus food donations.
- Submit and manage food requests.
- Approve, reject, cancel, and complete food claims.
- Community partner applications and sponsor directory.
- User profiles and activity tracking.
- Community feedback system.
- Gemini-powered Annadan Assistant.
- Location tools using Leaflet and OpenStreetMap.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | UI and responsive styling |
| JavaScript | Frontend functionality |
| Supabase Auth | Authentication |
| Supabase PostgreSQL | Database |
| Supabase RLS | Data access security |
| Supabase Edge Functions | Server-side integrations |
| Google Gemini API | AI assistant |
| Leaflet / OpenStreetMap | Location map |
| Vercel | Frontend hosting |

## User Roles

**Donor:** Publish food donations and manage incoming requests.

**Receiver / NGO:** Browse available food and request donations.

**Volunteer:** Browse available food and support coordination.

**Administrator:** Manage permissions through the existing database policies.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
cd YOUR-REPOSITORY
```

Start the local development server:

```bash
python -m http.server 5500
```

Open:

```text
http://localhost:5500/login.html
```

Do not open the HTML files directly using `file://`. The project uses JavaScript ES modules.

## Vercel Deployment

Import the GitHub repository into Vercel.

Use these settings:

- Framework Preset: Other
- Root Directory: `./`
- Build Command: Empty
- Output Directory: `.`
- Install Command: Empty

The frontend can be deployed as a static website without a frontend build step.

## Supabase Configuration

The application uses Supabase for authentication, database operations, and role-based access.

Configure the production URL in Supabase Authentication settings:

```text
https://annadan-00.vercel.app
https://annadan-00.vercel.app/auth-callback.html
```

The Gemini Assistant requires a `GEMINI_API_KEY` configured in Supabase Edge Function Secrets.

Never expose private API keys, Supabase service-role keys, or privileged credentials in frontend code or GitHub.

## Security

Annadan uses database Row Level Security (RLS) and database-side role checks to protect application data.

Client-side interface restrictions are not a replacement for server-side authorization.

## Current Development Scope

Some capabilities are not yet fully implemented:

- Online partner payments.
- Food image uploads and managed image storage.
- General transactional email/SMS notifications.
- Volunteer assignment and live delivery tracking.
- Donation-specific GPS mapping.
- Independently audited global impact reporting.

The tracking interface is a preview, and the map currently displays the user's location rather than individual donation locations.

## Project Vision

Our vision is to make surplus food redistribution easier by
