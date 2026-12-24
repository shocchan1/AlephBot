import { Events } from 'discord.js';
import { log } from '../utils/log.js';

const logging = log({ system: 'events', service: 'clientgReady' });

export default {
    name: Events.ClientReady,
    once: true,
    async execute(client) {
        logging.info({ tag: client.user.tag }, 'Bot is online!');
    }
}