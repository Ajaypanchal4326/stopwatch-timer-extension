# Stopwatch Timer - Chrome Extension

A lightweight Chrome extension stopwatch with a clean popup UI.

It supports:
- Start
- Stop
- Resume
- Reset

The timer state is saved in `localStorage`, so elapsed time is preserved between popup openings.

## Features

- `HH:MM:SS` stopwatch display
- Start/Stop/Resume behavior with a single primary button
- Reset button (disabled when timer is already zero)
- Live UI updates every 250ms while running
- Small, dependency-free implementation (plain HTML/CSS/JavaScript)

## Project Structure

```text
The-Awesome-Clock--main/
|- manifest.json
|- background.js
|- popup.html
|- popup.js
|- icon.png
`- README.md
```

## Installation (Load Unpacked)

1. Clone or download this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select this project folder.

The extension icon will appear in the Chrome toolbar.

## Usage

1. Click the extension icon to open the stopwatch popup.
2. Click **Start** to begin timing.
3. Click **Stop** to pause.
4. Click **Resume** to continue.
5. Click **Reset** to clear elapsed time.

## Technical Notes

- Uses **Manifest V3**.
- `background.js` only clears badge text on install.
- No external APIs or third-party libraries.
- No special Chrome permissions are requested in `manifest.json`.

## License

Open source. Add a license file if you want to define specific usage terms.
