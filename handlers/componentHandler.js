import { findFiles } from "../utils/findFiles.js";
import { log } from "../utils/log.js";

const logging = log({ system: 'mainSys', service: 'componentHandler' });

export async function loadComponents(client) {
    const items = await findFiles('components');

    for (const item of items) {
        const { default: component } = await import(item);

        if (!component?.customId || typeof component.execute !== 'function') {
            logging.warn({ item }, 'Component skipped: missing "customId" or "execute".');
            continue;
        }
        client.components.set(component.customId, component);       
    }

    logging.info({ count: client.components.size }, 'Successfully loaded components.');
}