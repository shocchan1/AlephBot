import { logger } from '../utils/log.js';
import { findFiles } from '../utils/findFiles.js';
import { pathToFileURL } from 'path';

export async function loadEvents(client) {
    const items = await findFiles('events');
    let loaded = 0;

    for (const item of items) {
        const { default: event } = await import(item);

        if (!event.name || typeof event.execute !== 'function') {
            logger.warn({ item }, 'Some events got skipped due to property of "name" or "execute" absence.');
            continue;
        }

        if (event.once) {
            client.once(event.name, (...args) => event.execute(...args));
        } else {
            client.on(event.name, (...args) => event.execute(...args));
        }

        loaded++;
    }

    logger.info({ count: loaded }, 'Successfully loaded the list of events.');
}