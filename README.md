# Ghosty Chat (Expo skeleton)

Minimal Expo React Native skeleton for a text-only chat app that posts to a local Ollama server.

Quick start

1. Install dependencies:

```bash
cd /path/to/your/project
npm install
# or
yarn install
```

2. Start Expo:

```bash
npm run start
```

Notes about Ollama & mobile devices

- The app sends POST requests to `http://localhost:11434/v1/responses` by default.
- If you run the app on a physical device, replace `localhost` with your machine's LAN IP (e.g., `192.168.x.x`) in `screens/ChatScreen.js` because `localhost` on the device is the device itself.
- Ensure your Ollama server is running and reachable from the device.
