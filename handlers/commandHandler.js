import { fileReader } from "../utils/fileReader.js";
import { createChildLogger } from "../utils/log.js";

const log = createChildLogger({ system: 'mainSys', module: 'CommandLoader'});

export async function loadCommands(client) {
    const items = fileReader('commands');
    for (const item of items) {
        const { default: command } = await import(item);
        if(!command?.data?.name || typeof command?.execute !== 'function') {
            log.warn({ command: item }, 'The file does not have "data" or "execute" property inside');
            continue;
        }

        client.commands.set(command.data.name, command);
    }

    log.info({ commandLoaded: client.commands.size }, 'Commands set');
}