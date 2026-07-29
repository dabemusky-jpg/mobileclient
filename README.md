# Mobile View Emulation Chrome Extension

This project provides a lightweight Chrome extension that lets you emulate common mobile device layouts on desktop.

## Included files
- `manifest.json` – extension manifest
- `popup.html` – popup UI for choosing a device preset
- `popup.js` – popup logic and storage
- `content.js` – injects mobile layout styles into the active tab
- `styles.css` – popup styling

## Load in Chrome
1. Open `chrome://extensions`.
2. Enable Developer mode.
3. Click Load unpacked.
4. Select this folder.
5. Open any website and click the extension icon to apply an iPhone or Android preset.

## Notes
This is a clean MVP scaffold that can be expanded with more device presets, browser-width presets, touch-mode toggles, and a more realistic responsive preview frame.
