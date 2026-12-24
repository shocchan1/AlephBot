import { REST, Routes } from 'discord.js';
import { config } from './config/config.js';
import { log } from './utils/log.js';
import { findFiles } from './utils/findFiles.js';

const logging = log({ system: 'mainSys', service: 'deployCommands' });

const commands = [];
const files = await findFiles('commands');

for (const file of files) {
    const { default: command } = await import(file);
    
    if (command.data.toJSON) {
        commands.push(command.data.toJSON());
    }
}

const rest = new REST().setToken(config.discord.token);
const route = config.discord.devGuildId ? Routes.applicationGuildCommands(config.discord.clientId, config.discord.devGuildId) : Routes.applicationCommands(config.discord.clientId);
const scope = config.discord.devGuildId ? `Guild: ${config.discord.devGuildId}` : 'Global';

logging.info({ count: commands.length, scope }, 'Registering slash commands...');
await rest.put(route, { body: commands });
logging.info({ count: commands.length, scope }, 'Successfully registering slash commands.');