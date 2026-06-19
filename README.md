# 🎵 Music Player

A feature-rich Tamil music player built with vanilla HTML, CSS, and JavaScript.

 [Live Demo:] ( https://mukeshkkumar96-kalai.github.io/CodeAlpha_Music-Player/)

---

## Project Overview

A fully functional browser-based music player built without any frameworks or libraries. Developed through an iterative, feature-by-feature process — starting from a basic player and progressively upgraded to intermediate portfolio level.

---

## Features

- **Playlist Panel** — Dynamic rendering from data array, click any song to play
- **Shuffle Mode** — Randomized playback with edge case handling
- **Repeat Mode** — Three states: Off / Repeat One / Repeat All
- **Theme Switcher** — Dark and light theme, saved via localStorage
- **Progress Bar** — Seek to any position, real-time timestamps
- **Volume Control** — Slider with keyboard shortcuts (↑ ↓)
- **Keyboard Shortcuts** — Space (play/pause), ← → (prev/next)
- **Responsive Design** — Mobile, tablet, and desktop layouts
- **Smooth Animations** — Playlist fade-in, album cover transition, button pulse

---

## Technologies Used

| Technology | Purpose |
|-----------|---------|
| HTML5 | Structure and Audio API |
| CSS3 | Styling, Variables, Animations, Media Queries |
| JavaScript (ES6) | DOM manipulation, state management, localStorage |

No frameworks. No libraries. No build tools.

---

## Installation

```bash
# Clone the repository
git clone https://github.com/Mukeshkkumar96-kalai/music-player.git

# Navigate into the folder
cd music-player
```

Open `index.html` in a browser — or use Live Server in VS Code.

> **Note:** MP3 files are not included in this repository due to copyright. Add your own songs to the `songs/` folder and update the `songs` array in `script.js`.

---

## Project Structure

```
music-player/
├── index.html
├── style.css
├── script.js
├── songs/
│   └── (MP3 files)
└── cover/
    └── (album art images)
```

---

## What I Learned

- DOM generation from data arrays (dynamic rendering)
- CSS Variables for scalable theme architecture
- `localStorage` for persistent user preferences
- Async timing with `setTimeout` and the Audio API
- Responsive design with media queries
- State management with multiple interdependent variables
- Systematic debugging using browser DevTools

---

**Developer:** Mukeshkkumar  
**Stack:** Vanilla HTML / CSS / JavaScript
