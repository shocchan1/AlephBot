import { config } from "../config/configurations.js";
import { client } from "./client.js";

client.login(config.discord.token);