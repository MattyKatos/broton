# Broton - Rave Experience 🎵

A Node.js web application that creates an immersive rave-like experience with anime.js animations and background music.

## Features

- **Rave-style UI** with neon colors and glowing effects
- **Anime.js animations** for smooth, dynamic visual effects
- **Interactive music controls** with play/pause and volume adjustment
- **Audio visualizer** with animated bars
- **Particle system** with floating neon particles
- **Responsive design** that works on desktop and mobile
- **Keyboard controls** (Space to play/pause, Arrow keys for volume)
- **Mouse interaction** with parallax effects

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. Open your browser and go to `http://localhost:3000`

## Usage

- Click the play button or press **Space** to start the rave experience
- Use the volume slider or **Arrow Up/Down** keys to adjust volume
- Move your mouse around for interactive parallax effects
- The app includes a fallback audio system using Web Audio API if no music file is provided

## Development

For development with auto-restart:
```bash
npm run dev
```

## Adding Your Own Music

Place your music file as `rave-music.mp3` in the `public/` directory, or update the audio source in `index.html` to point to your preferred track.

## Technologies Used

- **Node.js** with Express.js server
- **Anime.js** for smooth animations
- **CSS3** with advanced effects and gradients
- **Web Audio API** for fallback audio generation
- **Responsive CSS** for mobile compatibility

Enjoy the rave! 🎉
