import { findFiles } from '../utils/findFiles.js';
import { log } from '../utils/log.js';

const logging = log({ system: 'mainSys', service: 'commandHandler' });

export async function loadCommands(client) {
    const items = await findFiles('commands');

    for (const item of items) {
        const { default: command } = await import(item);

        if (!command?.data?.name || typeof command.execute !== 'function') {
            logging.warn({ item }, 'Some file detected not having "data" or "execute" property.');
            continue;
        }

        client.commands.set(command.data.name, command);
    }

    logging.info({ count: client.commands.size }, 'Successfully loaded list of commands.');
}