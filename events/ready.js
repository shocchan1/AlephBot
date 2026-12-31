import { Events } from "discord.js";
import { createChildLogger } from "../utils/log.js";

const log = createChildLogger({
    system: 'event',
    module: 'ClientReady'
});

export default {
    name: Events.ClientReady,
    once: true,
    async execute(client) {
        log.info({ tag: client.user.tag }, 'Bot is online!');
    }
}