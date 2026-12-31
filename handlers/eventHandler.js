import { fileReader } from "../utils/fileReader.js";
import { createChildLogger } from "../utils/log.js";

const log = createChildLogger({
    system: 'mainSys',
    module: 'EventLoader'
});

export async function loadEvents(client) {
    let loaded = 0;

    const items = fileReader('events');
    for (const item of items) {
        const { default: event } = await import(item);
        if (!event?.name || typeof event?.execute !== 'function') {
            log.warn({ event: item }, 'The file does not have "name" or "execute" property inside');
            continue;
        }

        if (event.once) {
            client.once(event.name, (...args) => event.execute(...args));
        } else {
            client.on(event.name, (...args) => event.execute(...args));
        }
        loaded++;
    }
    log.info({ eventLoaded: loaded }, 'Events set');
}