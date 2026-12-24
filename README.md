# AlephBot

A modular Discord bot built from scratch with **Node.js 24.x (ES Modules)** and **discord.js v14**. This program is solely for personal use, you can still view the codes here.

## Tech Stack

- **Runtime:** Node.js `>=24.0.0` (ES Modules, native `--env-file` & `--watch`)
- **Discord API:** `discord.js` v14
- **Logging:** `pino`, `pino-roll` (automatic log file rotation), `pino-pretty` (clean dev terminal output)

## What's Built So Far

The core foundation is split into dedicated modules so new features can plug right in without turning into a complicated code:

- **Config & Security:** Keeps secrets out of source code, validates required vars on startup (*fail-fast*).
- **Client Setup:** Configures the client options detached from `index.js` file.
- **Logging:** Pino logger with sensitive field redaction, automatic log rotation via `pino-roll`, pretty console output in dev, and a log wrapper module for scoped child loggers (`system`, `service`).
- **Error Handling:** Custom `Error` subclass to tell expected operational errors apart from unexpected crashes.
- **Graceful Shutdown:** Handles `SIGINT`, `SIGTERM`, `uncaughtException`, `unhandledRejection`, and Node `warning` events—cleanly closing the HTTP server (if running), destroys the Discord client, database connection (if connected), and flushing logs with a 10s failsafe timeout.
- **Recursive File Finder:** Scans folders recursively for `.js` files and converts paths, so dynamic imports work smoothly on both Windows and Linux.
- **Ephemeral Reply Helper:** Standalone helper module for private responses that safely handles already-replied or deferred interactions.
- **Handlers:** Dynamically loads all slash commands into `client.commands` and wires up `once` / `on` event listeners via `findFiles()` module.
- **Core Events:** Logs when the bot comes online (`ClientReady`) and routes incoming slash commands (`InteractionCreate`), separating `AppError` handling from unexpected bugs.
- **Entry Point & Command Deployer:** `index.js` wires up the `Client`, graceful shutdown, handlers, login, and the command deployer module pushes slash command definitions to the Discord REST API (guild-scoped for fast testing, or global).
- **Test Command:** A `/ping` slash command with an ephemeral reply to verify the full deploy to load and to execute flow end-to-end.

## Getting Started

1. Make sure you're running **Node.js 24.x**:
   ```bash
   node -v
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and fill in your values:
   ```env
   DISCORD_TOKEN=your_bot_token_here
   CLIENT_ID=your_application_id_here
   GUILD_ID=your_test_server_id_optional
   LOG_LEVEL=info
   ENV=your_environment_mode
   ```
   Double-check that `.env`, `node_modules/`, and `logs/` are listed in `.gitignore`.

## Scripts

- `npm run deploy` — Registers or updates slash commands with the Discord REST API (run this whenever you add or edit command definitions).
- `npm run dev` — Starts the bot in dev mode with `--watch` (auto-reload) and `--env-file=.env`.
- `npm start` — Starts the bot normally using `--env-file-if-exists=.env`.