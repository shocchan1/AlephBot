import { loadEvents } from "./handlers/eventHandler.js";
import { loadCommands } from "./handlers/commandHandler.js";
import { client } from './client.js';
import { registerShutdown } from "./utils/shutdown.js";
import { config } from "./config/config.js";
import { connectDB } from "./database/connection.js";

await loadCommands(client);
await loadEvents(client);
const db = await connectDB();

registerShutdown({ client, db });
await client.login(config.discord.token);