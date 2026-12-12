# ApexDrive — Car Rental Platform (`_Apexdrive_`)

A modern, bilingual (Arabic / English) car rental web application tailored for the Algerian market. Built with TypeScript, React, and Vite, **ApexDrive** allows customers to browse categorized vehicle fleets, search by pickup/return locations and dates, manage bookings, and connect via 24/7 phone and WhatsApp support.

## Live Demo

* **Web Application:** [https://apexdrive-hr2e.vercel.app](https://apexdrive-hr2e.vercel.app)

## Key Features

* **Interactive Booking Search:** Filter available cars by pickup location, return location (including airports such as Houari Boumediene International Airport), pickup date, and return date.
* **Categorized Vehicle Fleet (`أسطول السيارات`):** Browse multiple vehicle segments including SUVs (`سيارات الدفع الرباعي`), family sedans (`سيدان وعائلية مريحة`), luxury cars (`فاخرة وفخمة`), sports/convertible (`رياضية ومكشوفة`), and electric/hybrid vehicles (`كهربائية وهجينة`).
* **Bilingual Experience (AR / EN):** Full Arabic RTL layout with built-in language switching (`English`).
* **Booking Management & Customer Support:** Includes a dedicated bookings view (`حجوزاتي`), branch and contact details (`الفروع والتواصل`), instant DZD pricing workflow, pay-on-pickup flexibility, free 24-hour cancellation, and 24/7 phone (`0555 12 34 56`) and WhatsApp support.

## Tech Stack

* **Frontend:** TypeScript (99.3%), React, Vite
* **Tooling & Runtime:** Bun (`bun.lock`), npm, TypeScript (`tsconfig.json`)
* **Deployment:** Vercel

## Project Structure

```text
_Apexdrive_/
├── src/                # Application source code, components, and booking views
├── .env.example        # Example environment variables template
├── .gitignore          # Git ignored files and folders
├── bun.lock            # Bun dependency lockfile
├── index.html          # HTML entry point
├── metadata.json       # Project metadata
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
└── vite.config.ts      # Vite build and development server configuration
```
## Getting Started
## Prerequisites
Node.js (v18+ recommended) or Bun

## 1. Environment Variables
## Copy .env.example to .env and fill in any required environment variables:
    cp .env.example .env
## 2. Installation & Development
## Using Bun:
    bun install
    bun run dev
## Or using npm:
    npm install
    npm run dev
## 3. Production Build
    bun run build
  # or
    npm run build
## Author
## Moncef Boucheloukh — GitHub @Moncefnl
