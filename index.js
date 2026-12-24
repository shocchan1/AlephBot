import { loadEvents } from "./handlers/eventHandler.js";
import { loadCommands } from "./handlers/commandHandler.js";
import { client } from './client.js';
import { registerShutdown } from "./utils/shutdown.js";
import { config } from "./config/config.js";
import { connectDB } from "./database/connection.js";

await loadCommands(client);
await loadEvents(client);
await connectDB();

registerShutdown({ client });
await client.login(config.discord.token);