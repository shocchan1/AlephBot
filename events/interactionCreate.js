import { Events } from 'discord.js';
import { log } from '../utils/log.js';
import { AppError } from '../errors/AppError.js';
import { replyEphemeral } from '../utils/replyEphemeral.js';
import { cooldownChecker } from "../utils/cooldownChecker.js";

const logging = log({ system: 'events', service: 'interactionCreate' });

export default {
    name: Events.InteractionCreate,
    once: false,
    async execute(interaction) {
        if (!interaction.isChatInputCommand()) return;

        const command = interaction.client.commands.get(interaction.commandName);
        if (!command) {
            logging.warn({ command: interaction.commandName }, 'The command was not found in the database.');
            return;
        }

        const commandCooldown = cooldownChecker(interaction, command);
        if (commandCooldown) {
            return replyEphemeral(
                interaction,
                `Please wait a minute before doing \`/${command.data.name}\` again. Try again in ${commandCooldown} second(s).`
            );
        }

        try {
            await command.execute(interaction);
        } catch (e) {
            if (e instanceof AppError || e.isOperational) {
                logging.warn({ code: e.code, command: interaction.commandName }, e.message);

                await replyEphemeral(interaction, e.message);
                return;
            }

            logging.error({ e, command: interaction.commandName }, 'Unexpected error happened while executing the command.');
            await replyEphemeral(interaction, 'Unexpexted error happened while executing the command.');
        }
    }
}