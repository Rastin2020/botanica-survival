# Botanica | Offline Apothecary & Field Guide

Botanica is a mobile-first Progressive Web App (PWA) designed to serve as a digital field guide for natural remedies, first aid, and off-grid survival skills. 

The primary technical focus of this project is its **offline-first architecture**. By utilizing Service Workers and the Cache API, Botanica can be installed directly onto a mobile device and function perfectly in remote wilderness areas with zero internet connectivity.

## 🚀 Features

* **Offline Capability:** A custom Service Worker (`sw.js`) intercepts network requests and serves the application shell and database entirely from the device's local cache.
* **Installable (PWA):** Includes a fully configured `manifest.json`, allowing users to install the application to their home screen as a standalone app without going through an app store.
* **Instant Client-Side Search:** The mock JSON database is queried in real-time as the user types, providing instant, lag-free filtering of remedies and survival skills.
* **Network Status Detection:** The UI dynamically updates to inform the user whether they are currently online or operating out of the local cache.

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6)
* **Architecture:** Progressive Web App (PWA)
* **Storage/Caching:** Service Workers, Cache API
* **No Dependencies:** Built entirely from scratch without external libraries or frameworks to demonstrate deep understanding of native browser APIs.

## 💻 How to Run Locally

You can run the basic application by simply double-clicking the `index.html` file. The search and filtering will work perfectly. 

However, to test the **offline PWA features** (the Service Worker caching and the install prompt), browsers require a secure context (`localhost` or `https`). 

To test the offline architecture:
1. Open the project folder in your code editor.
2. Start a local development server (e.g., using the "Live Server" extension in VS Code, or running `npx serve` in your terminal).
3. Open the provided `localhost` URL in your browser.
4. To test the offline functionality, open Chrome DevTools (F12) -> Application -> Service Workers -> check "Offline", and refresh the page.