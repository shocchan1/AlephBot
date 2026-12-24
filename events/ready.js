import { Events } from 'discord.js';
import { logger } from '../utils/log.js';

export default {
    name: Events.ClientReady,
    once: true,
    execute(client) {
        logger.info({ tag: client.user.tag }, 'Bot is online!');
    }
}