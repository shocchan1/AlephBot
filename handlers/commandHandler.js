import { findFiles } from '../utils/findFiles.js';
import { pathToFileURL } from 'url';
import { logger } from '../utils/log.js';

export async function loadCommands(client) {
    const items = findFiles('commands');

    for (const item of items) {
        const { default: command } = await import(pathToFileURL(item).href);

        if (!command.data.name || !command.data.execute !== 'function') {
            logger.warn({ item }, 'Some file detected not having "data" or "execute" property.');
            continue;
        }

        client.commands.set(command.data.name, command);
    }

    logger.info({ count: client.commands.size }, 'Successfully loaded list of commands.');
}