import { loadEvents } from "./handlers/eventHandler.js";
import { loadCommands } from "./handlers/commandHandler.js";
import { client } from './client.js';
import { registerShutdown } from "./utils/shutdown.js";
import { config } from "./config/config.js";

await loadCommands(client);
await loadEvents(client);

registerShutdown({ client });
await client.login(config.discord.token);