# WestbrookA_Week4 — Music Display Demo

A small static music-display homepage that showcases three favorite songs. The project demonstrates building a clean, accessible frontend with HTML, CSS and JavaScript and a minimal audio player that plays local MP3 files.

Features
- Displays album cover, song title, and artist for each track.
- Client-side rendering of the track list from a JavaScript `songs` array.
- Simple player using a single `Audio` element: play/pause, switch tracks, and reset on end.

Files
- `index.html` — main page (links CSS and JS).
- `css/style.css` — styling for layout and cards.
- `js/main.js` — builds the track list from data and implements the player.
- `Images/` — album cover `.webp` images used by the page.
- `Audio/` — local `.mp3` files used for playback.

Installation

This project is static and requires no build step. To run locally:

1. Clone or download the repository and open the project folder.
2. Open `index.html` in your browser (double-click or `File -> Open`).

Note: For best results (and to avoid some browsers blocking local audio for security reasons), serve the folder with a local static server. With PowerShell you can run:

```powershell
# Serve the current directory on http://localhost:8000
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

Usage

- Click any "Play" button on a track card to play its local MP3.
- Click the same button again to pause. Clicking another track will switch to that track.
- To change tracks or audio files, edit the `songs` array in `js/main.js` and update `img` or `src` to point to new files.

Customization & Next Steps
- Add a progress bar and time/duration display (`js/main.js` can expose `audio.currentTime` and `audio.duration`).
- Support loading a remote JSON file for the songs list.
- Add keyboard shortcuts (spacebar play/pause) and accessibility improvements.

License & Notes
- This is a demo project for learning purposes.
- Replace the sample audio and images with your own assets as needed.

