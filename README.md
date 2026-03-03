# 🛡️ SOC OPERATOR OS — COMMAND CENTER

A military-grade Security Operations Center training dashboard. Zero fluff. Pure signal.

Single-click navigation hub for SOC analysts tracking their growth from L1 to L3.

![Dark Theme](https://img.shields.io/badge/theme-dark-000000) ![No Dependencies](https://img.shields.io/badge/dependencies-zero-33ff88) ![License MIT](https://img.shields.io/badge/license-MIT-4488ff)

## 🔥 Features

### 5 Command Zones

| Zone | Name | Purpose |
|------|------|---------|
| 1 | **Operator Identity Panel** | Who you are, what tier, what focus |
| 2 | **Progress Intelligence Strip** | Real-time weakness indicators |
| 3 | **Core Module Grid** | 12 clickable training modules |
| 4 | **Difficulty & Performance Panel** | Accountability metrics |
| 5 | **Strategic Growth Radar** | SVG skill visualization |

### 12 Core Modules

| # | Module | Description |
|---|--------|-------------|
| 1 | 🟥 Incident Vault | Structured investigation logs with difficulty tagging |
| 2 | 🟧 Alert Simulator | Difficulty 1–5 challenge practice framework |
| 3 | 🟨 MITRE Mastery Matrix | Interactive ATT&CK technique tracking |
| 4 | 🟩 Log Source Library | Windows/EDR/Firewall/Proxy/Cloud/Email breakdown with signal-to-noise |
| 5 | 🟦 Detection Engineering Lab | Sigma rules, FP reduction, blind spot analysis |
| 6 | 🟪 Root Cause & Attack Path | Kill chain analysis and pivoting assessment |
| 7 | ⬛ Escalation Tracker | Skill gap identification with brutal honesty |
| 8 | ⬜ Threat Case Studies | Real breach analysis framework |
| 9 | 🟫 Adversary Profile Board | Attacker behavior patterns and TTPs |
| 10 | 🟥 Skill Evolution Map | Monthly self-assessment with radar update |
| 11 | 🟧 Monthly Boss Fight | Complex scenario challenge and self-rating |
| 12 | 🟨 What I Didn't Know Today | Daily 3-question reflection journal |

## 🚀 Quick Start

```bash
git clone https://github.com/YOUR-USERNAME/soc-command-center.git
cd soc-command-center
open index.html
```

**No build step. No dependencies. No server required.**

Just open `index.html` in any modern browser.

## 💾 Data Persistence

All data is stored in your browser's `localStorage`. Data persists between sessions but is local to your browser.

**Reset all data:**
```js
localStorage.clear(); location.reload();
```

**Export data (console):**
```js
copy(JSON.stringify({
  operator: localStorage.getItem('soc_operator'),
  metrics: localStorage.getItem('soc_metrics'),
  skills: localStorage.getItem('soc_skills'),
  modules: localStorage.getItem('soc_modules'),
  incidents: localStorage.getItem('soc_incidents'),
  reflections: localStorage.getItem('soc_reflections'),
  escalations: localStorage.getItem('soc_escalations'),
  mitre: localStorage.getItem('soc_mitre')
}));
```

## 🎨 Design Philosophy

- **Dark theme** — Easy on the eyes during long SOC shifts
- **Monospace everything** — JetBrains Mono, sharp and precise
- **No rounded corners** — This is a command center, not a toy
- **No gradients** — Flat, solid colors with purpose
- **Scanline overlay** — Subtle CRT aesthetic

### Color Coding
| Color | Meaning |
|-------|---------|
| 🔴 Red | Threat / Critical |
| 🟢 Green | Mastery / Operational |
| 🟡 Yellow | Uncertainty / Degraded |
| 🔵 Blue | Engineering |
| 🟣 Purple | Intelligence |

## 📁 Project Structure

```
soc-command-center/
├── index.html          # Main entry point
├── css/
│   └── styles.css      # Complete dark theme
├── js/
│   ├── data.js         # localStorage persistence layer
│   ├── radar.js        # SVG radar chart engine
│   ├── modules.js      # 12 module content renderers
│   ├── ui.js           # Dashboard rendering engine
│   └── app.js          # Boot sequence & event binding
├── README.md
└── .gitignore
```

## 🌐 Deploy

Drop files on any static host:

**GitHub Pages:**
1. Push to a repository
2. Settings → Pages → Select main branch
3. Your SOC OS is live

**Or:** Netlify, Vercel, Cloudflare Pages — just drag and drop.

## ⚡ Tech Stack

- Pure HTML / CSS / JavaScript
- Zero external dependencies
- SVG radar chart (hand-rolled)
- localStorage for persistence
- Responsive grid layout
- ~1500 lines of code

## 📄 License

MIT — Use it, modify it, break it, rebuild it.
