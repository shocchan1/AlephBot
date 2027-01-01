import { config } from "../config/configurations.js";
import { client } from "./client.js";
import { loadCommands } from "../handlers/commandHandler.js";
import { loadComponents } from "../handlers/componentHandler.js";
import { loadEvents } from "../handlers/eventHandler.js";
import { gracefulShutdown } from "../errors/ShutdownManager.js";
import { connectToDatabase } from "../database/connection.js";

await loadCommands(client);
await loadEvents(client);
await loadComponents(client);

const db = await connectToDatabase();

gracefulShutdown(client, db);
client.login(config.discord.token);