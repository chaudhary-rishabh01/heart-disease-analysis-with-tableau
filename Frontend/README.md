# Heart Disease Analysis — Frontend

A **cinematic, scroll-driven data storytelling** Next.js frontend for the Smartbridge Heart Disease Analysis project.

## 📁 Project Structure

```
Frontend/
├── app/
│   ├── globals.css              ← Full design system & animations
│   ├── layout.tsx               ← Root layout (Google Fonts, SEO)
│   ├── page.tsx                 ← Server component: loads CSV data
│   ├── MainPageClient.tsx       ← Client assembler
│   └── dashboard/
│       ├── page.tsx
│       └── DashboardClient.tsx  ← Interactive filtered dashboard
├── components/
│   ├── CustomCursor.tsx         ← Red dot + trailing ring
│   ├── EKGLine.tsx              ← SVG cardiac heartbeat animation
│   ├── NavBar.tsx               ← Scroll-responsive glass nav
│   ├── Hero.tsx                 ← Full-screen cinematic hero
│   ├── StorySection.tsx         ← 6-panel scroll story
│   ├── StoryCharts.tsx          ← Recharts visualizations
│   ├── FilterSidebar.tsx        ← Neon toggles + live filters
│   ├── KPICards.tsx             ← Glassmorphic KPI cards
│   ├── InsightsSection.tsx      ← Key findings cards
│   ├── ProjectCards.tsx         ← Dataset / SQL / Tableau
│   └── Footer.tsx               ← Team credits + heartbeat
├── lib/
│   ├── loadData.ts              ← Reads ../data/heart_disease_cleaned.csv
│   └── dataUtils.ts             ← All aggregations + Tableau BMI logic
├── package.json
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

## 🚀 Setup

```bash
# From the Frontend/ directory:
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

> **Data path**: The app reads `../data/heart_disease_cleaned.csv`  
> (one level up, in the project root's `data/` folder)

## 🎨 Tech Stack

| Layer       | Tool                                      |
| ----------- | ----------------------------------------- |
| Framework   | Next.js 14 (App Router)                   |
| Styling     | Tailwind CSS + CSS custom properties      |
| Charts      | Recharts (all driven by real CSV)         |
| CSV Parsing | PapaParse (server-side)                   |
| Fonts       | Cormorant Garamond · DM Mono · Bebas Neue |
| Icons       | Lucide React                              |

## 👥 Team

**Piyush Chaudhary** · **Rishabh Chaudhary** _(Team Lead)_ · **Prtyaksh Dahiya** · **Rishik Goel**  
_Smartbridge Project — Heart Disease Analysis Using Tableau · 2024_
