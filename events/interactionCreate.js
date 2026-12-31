import { Events } from "discord.js";
import { createChildLogger } from "../utils/log.js";
import { AppError } from "../errors/AppError.js";
import { cooldownChecker } from "../utils/cooldownChecker.js";
import { customIdChecker } from "../utils/customIdChecker.js";

const log = createChildLogger({
    system: 'event',
    module: 'InteractionCreate'
});

export default {
    name: Events.InteractionCreate,
    once: false,
    async execute(interaction) {
        if (interaction.isAnySelectMenu() || interaction.isButton()) {
            const resolved = customIdChecker(interaction.client.components, interaction.customId);
            if (!resolved) {
                log.warn({ customId: interaction.customId }, 'No such customId was found');
                return AppError.errorReply(interaction, 'No such customId was found.');
            }

            const { handler, args, key } = resolved;
            const remaining = cooldownChecker(
                interaction.client.cooldowns,
                `comp:${key}`,
                interaction.user.id,
                handler.cooldown);

            if (remaining) {
                return AppError.errorReply(interaction, `Please wait for ${remaining} seconds before using the action again.`);
            }

            try {
                await handler.execute(interaction, args);
            } catch (err) {
                if (err instanceof AppError || err?.isOperational) {
                    log.warn({ errCode: err.code, customId: interaction.customId }, err.message);
                    return AppError.errorReply(interaction, err.message);
                }

                log.error({ err: err, customId: interaction.customId }, 'Unexpected error occurred while executing the component');
                await AppError.errorReply(interaction, 'Unexpected error occurred while executing the component.');
            }
        }

        if (interaction.isChatInputCommand()) {
            const command = interaction.client.commands.get(interaction.commandName);
            if (!command) {
                log.warn({ command: interaction.commandName }, 'No such command was found');
                await AppError.errorReply(interaction, 'No such command was found.');
                return;
            }

            const remaining = cooldownChecker(
                interaction.client.cooldowns,
                `cmd:${interaction.commandName}`,
                interaction.user.id,
                command.cooldown
            );
            if (remaining) return AppError.errorReply(interaction, `Please wait for ${remaining} seconds before using the command again.`);

            try {
                await command.execute(interaction);
            } catch (err) {
                if (err instanceof AppError || err?.isOperational) {
                    log.warn({ errCode: err.code, command: interaction.commandName }, err.message);
                    return AppError.errorReply(interaction, err.message);
                }

                log.error({ err: err, command: interaction.commandName }, 'Unexpected error occurred while executing the command');
                await AppError.errorReply(interaction, 'Unexpected error occurred while executing the command');
            }
        }
    }
}