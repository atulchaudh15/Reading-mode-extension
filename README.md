# Reading Mode Extension

A lightweight Chrome extension that converts any webpage into a distraction-free reading environment. It removes ads and unnecessary clutter, allowing you to focus solely on the content.

## Features

*   **Ad-Free Reading:** Automatically strips away ads, sidebars, and footers.
*   **Clean Layout:** Reflows content into a centered, comfortable reading column.
*   **Reader-Friendly Styling:** Applies a soft background color and optimizes font size for better readability.
*   **One-Click Activation:** Easily enable reading mode from the browser's toolbar.

## Installation

### Loading Unpacked (For Development & Testing)

Since you are actively developing this extension, follow these steps to load it into Chrome:

1.  Open the **Chrome Extension Management** page by navigating to `chrome://extensions`.
2.  Enable **Developer Mode** by clicking the toggle switch in the top right corner.
3.  Click the **Load unpacked** button.
4.  Select the directory where your extension files (`manifest.json`, `popup.html`, etc.) are located.
5.  The extension will now be loaded and active in your browser.

## How to Use

1.  Navigate to any article, blog post, or news website you want to read.
2.  Click the Reading Mode extension icon (puzzle piece) in the browser's toolbar.
3.  Click the **"Enable Reading Mode"** button in the popup window.
4.  The current page will instantly be transformed into a clean, readable format.

**Note:** Refreshing the page will revert it back to its original state.

## File Structure

reading-mode-extension/
├── manifest.json
├── icon.png
├── popup.html
├── popup.js
├── contentScript.js
└── README.md


## Compatibility

This extension is built for Manifest V3 and works on all Chromium-based browsers:
*   Google Chrome (Version 88+)
*   Microsoft Edge
*   Brave

## Technical Notes

*   The core functionality is handled by `contentScript.js`, which is programmatically injected into the active tab when the user clicks the button.
*   The extension requires the `activeTab` and `scripting` permissions to perform its actions.

## Development

To modify this extension:
1.  Edit the relevant files (e.g., `contentScript.js` to change the styling logic).
2.  Go to `chrome://extensions`.
3.  Find the "Reading Mode" extension and click the refresh icon (🔄).
4.  Test the new changes on a webpage.

## About

* This is an open source project. This was made for fun, you can use it freely

## Author

* Made with ❤️ by [Atul Chaudhary]