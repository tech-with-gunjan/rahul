# Little Crumb Bakery

A small responsive bakery landing page built with React, HTML, CSS, and JavaScript.

## Run it

1. Install [Node.js](https://nodejs.org/) if it is not already installed.
2. Open a terminal in this folder and run `npm install`.
3. Start the local website with `npm run dev`.
4. Open the local address printed in the terminal (usually `http://localhost:5173`).

## Connect your WhatsApp

In `src/main.jsx`, replace `919876543210` in `WHATSAPP_NUMBER` with your WhatsApp number, including the country code and digits only. For example, an Indian number should start with `91`; do not include `+`, spaces, or dashes.

The order buttons open a WhatsApp chat with a prefilled message. The visitor still taps Send in WhatsApp to deliver it to you.

## Personalize

- Change bakery name and copy in `src/main.jsx`.
- Update cake names, descriptions, and prices in the `cakes` list in `src/main.jsx`.
- The photos are loaded from Unsplash, so the page needs an internet connection to display them.
