import { createChildLogger } from "../utils/log.js";
import { fileReader } from "../utils/fileReader.js";

const log = createChildLogger({
    system: 'mainSys',
    module: 'ComponentLoader'
});

export async function loadComponents(client) {
    const items = fileReader('components');
    for (const item of items) {
        const { default: component } = await import(item);
        if (!component?.customId || typeof component?.execute !== 'function') {
            log.warn({ component: item }, 'The file does not have "customId" or "execute" property inside');
            continue;
        }

        client.components.set(component.customId, component);
    }
    log.info({ componentLoaded: client.components.size }, 'Components set');
}