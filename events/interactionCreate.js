import { Events } from "discord.js";
import { createChildLogger } from "../utils/log.js";
import { AppError } from "../errors/AppError.js";

const log = createChildLogger({
    system: 'event',
    module: 'InteractionCreate'
});

export default {
    name: Events.InteractionCreate,
    once: false,
    async execute(interaction) {
        if (interaction.isChatInputCommand()) {
            const command = interaction.client.commands.get(interaction.commandName);
            if (!command) {
                log.warn({ command: interaction.commandName }, 'No such command was found');
                await AppError.errorReply(interaction, 'No such command was found.');
                return;
            }

            const key = `cmd:${interaction.commandName}:${interaction.user.id}`;
            const cooldown = interaction.client.cooldowns.get(key);
            const now = Date.now();
            const durationMs = (command.cooldown ?? 3) * 1_000;

            if (cooldown && now < cooldown) {
                const remaining = ((cooldown - now) / 1_000);
                return AppError.errorReply(interaction, `Please wait for ${remaining} before using the same command again.`);
            }

            interaction.client.cooldowns.set(key, now + durationMs);
            setTimeout(() => interaction.client.cooldowns.delete(key), durationMs).unref();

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