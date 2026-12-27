# HIH VoiceConnect

A multilingual telephone assistant developed for the Twilio Voice AI Hackathon 2026–2027.

## About

HIH VoiceConnect is designed to improve access to healthcare information and service navigation in English, French, and Haitian Creole.

It supports the proposed Haitian Integrated Health initiative.

## Technologies

- Node.js
- JavaScript
- Express.js
- Twilio Voice API
- Twilio Conversation Relay
- OpenAI API
- WebSockets
- dotenv
- ngrok

## Architecture

Caller -> Twilio -> Conversation Relay -> WebSocket Server -> AI Engine

## Local Installation

1. Install Node.js.
2. Run npm install.
3. Copy .env.example to .env.
4. Configure your private environment variables.
5. Run node index.js.

## Operating Modes

Demo mode provides predefined multilingual responses without OpenAI generation charges.

Live AI mode requires valid OpenAI credentials and available API credits.

## Security

- Environment-based credential configuration.
- Twilio request signature validation.
- WebSocket connection authentication.
- Secure HTTPS and WSS connectivity.

Never commit API keys or authentication tokens.

## Development Status

Local and public simulated conversation tests have passed.

Live telephone calls, live AI generation, and multilingual speech recognition remain pending.

## Disclaimer

This is a hackathon prototype, not a medical or emergency service.
Do not submit personal or confidential medical information.

## Developer

Jean Junior Elusme

Founder, Haitian Integrated Health
