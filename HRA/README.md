# 🎮 Browser Arcade

A small collection of fast, free browser games — no accounts, no installs, no build step. Just open and play. Built with plain **HTML, CSS & JavaScript** (no frameworks).

## 🕹️ Games

 **🌍 GeoIQ & FlagIQ** | Guess the secret country on a spinning 3D globe with hot-and-cold distance hints, or identify a flag as it's revealed tile by tile. Three difficulty levels. 
 
 **🔤 Wordle ∞** | Crack the hidden five-letter word in six tries. Colour clues, hard mode, high-contrast colours, and endless replays. 

## 📂 Project structure

```
.
├── index.html          # landing hub linking to each game
├── css/
│   └── home.css        # styles for the hub
├── geo/                # GeoIQ + FlagIQ
│   ├── index.html
│   ├── geo.css
│   └── geo.js
└── wordle/             # Wordle ∞
    ├── index.html
    ├── wordle.css
    └── wordle.js
```

## ✨ Features

- 100% free & unlimited rounds
- No login required
- Works on desktop and mobile (touch + pinch-to-zoom)
- Progress and stats saved locally in your browser

## 🛠️ Tech notes

- The globe uses [D3.js](https://d3js.org/) (orthographic projection) and
  [TopoJSON](https://github.com/topojson) world-atlas data, loaded from a CDN.
- Flags are served from [flagcdn.com](https://flagcdn.com/).
- Everything else is hand-written vanilla JS — no bundler, no dependencies to install.
