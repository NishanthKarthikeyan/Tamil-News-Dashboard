# Tamil Live News 24x7 Dashboard 📺

A premium, modern, and completely free web dashboard to watch all major Tamil News channels live 24/7. Built with React, TypeScript, and Vite.

## ✨ Features

- **11 Major Tamil News Channels:** Stream live broadcasts from top channels including Polimer News, Thanthi TV, Sun News, News18 Tamil Nadu, Puthiya Thalaimurai, News7 Tamil, Kalaignar Seithigal, Sathiyam TV, Jaya Plus, Raj News Tamil, and Malaimurasu Seithigal.
- **Premium Glassmorphism UI:** Features a sleek dark mode with frosted glass cards (`backdrop-filter`) and a highly polished interface.
- **Dynamic 3D Animated Background:** A custom CSS background that features organic morphing lava-lamp spheres, a cinematic vignette effect, and a 3D scrolling cyber grid.
- **Fluid Micro-interactions:** Includes breathing glow pulses, 3D tilt hover effects on cards, and smooth CSS keyframe animations across the board.
- **100% Free & No Subscriptions:** Built purely using official YouTube Embeds—no backend required, no subscriptions needed.

## 🚀 Tech Stack

- **Framework:** React + TypeScript (via Vite)
- **Styling:** Vanilla CSS (Zero external CSS frameworks, complete custom styling)
- **Media:** YouTube Iframe API

## 💻 How to Run Locally

1. **Clone the repository** or download the files.
2. **Install dependencies:**
   Make sure you have Node.js installed, then run:
   ```bash
   npm install
   ```
3. **Start the development server:**
   ```bash
   npm run dev
   ```
4. **View the app:**
   Open your browser and navigate to `http://localhost:5173`

## 🛠 Maintenance Note

The dashboard directly embeds the live video streams from YouTube. If a channel restarts their 24/7 live stream or changes their broadcast URL, the specific `videoId` in `src/App.tsx` may need to be updated to the latest active stream ID to prevent it from showing as a "recorded replay" or becoming unavailable.

## 👨‍💻 Developed By

Created by **[Nishanth K](https://nishanthk.site)**.
