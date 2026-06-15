# Nurtura - Maternal Healthcare Platform

AI-Powered Maternal Emergency & Hospital Intelligence Platform. Find hospitals, book maternity beds, get emergency support, and access a smart AI chatbot — all in one place.

## Features

- **Hospital Discovery** — Find maternity hospitals near you with filters for budget, facilities, ratings, and emergency readiness
- **Bed Booking** — Book private or shared maternity rooms with real-time availability
- **Doctor Selection** — Browse OB-GYNs, check specializations, and select your preferred doctor
- **Emergency Support** — Quick access to ambulance services and emergency protocols
- **AI Chatbot** — GPT-4 powered assistant for pregnancy and hospital-related questions
- **Dashboard** — Manage bookings, track appointments, and access emergency contacts
- **Secure** — Encrypted medical data and privacy-first design

## Tech Stack

- **Frontend:** React 19, TypeScript 6, Vite 8
- **Backend:** Node.js, Express, TypeScript
- **Database:** MongoDB with Mongoose
- **AI:** OpenAI GPT-4
- **Maps:** Leaflet
- **Styling:** Pure CSS with custom properties

## Getting Started

```bash
# Install frontend dependencies
npm install

# Install server dependencies
cd server && npm install

# Set up environment variables
cp server/.env.example server/.env
# Add your OpenAI API key and MongoDB URI to server/.env

# Run development servers
npm run dev        # Frontend (Vite)
cd server && npm run dev  # Backend (Express)
```

## Build

```bash
npm run build
```

---

**Author:** Kanan Sharma
