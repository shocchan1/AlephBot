import { REST, Routes } from "discord.js";
import { config } from "../config/configurations.js";
import { fileReader } from "../utils/fileReader.js";
import { createChildLogger } from "../utils/log.js";

const log = createChildLogger({
    system: 'mainSys',
    module: 'CommandDeployer'
});

const commands = [];
const items = fileReader('commands');
for (const item of items) {
    const { default: command } = await import(item);
    if (!command.data.name || typeof command.execute !== 'function') {
        log.warn({ command: item }, 'The file does not have "data" or "execute" property inside');
        continue;
    }
    commands.push(command.data.toJSON());
}

const rest = new REST().setToken(config.discord.token);
const routes = config.application.environment === 'development'
    ? await rest.put(Routes.applicationGuildCommands(
        config.discord.clientId,
        config.discord.guildTestId
    ), { body: commands })
    : await rest.put(
        Routes.applicationCommands(config.discord.clientId),
        { body: commands }
    );

try {
    const data = routes;
    log.info({ commandDeployed: data.length }, 'Application commands has been registered');
} catch (err) {
    log.error({ err: err }, 'Unexpected error occurred while deploying commands');
}