import { Collection, time } from "discord.js";
import { config } from "../config/config.js";

export function cooldownChecker(interaction, command) {
    const { cooldowns } = interaction.client;
    const commandName = command.data.name;

    if (!cooldowns.has(commandName)) {
        cooldowns.set(commandName, new Collection());
    }

    const now = Date.now();
    const timestamps = cooldowns.get(commandName);
    const cooldownMs = (command.cooldown ?? config.discord.cooldown) * 1_000;

    if (timestamps.has(interaction.user.id)) {
        const timeExpires = timestamps.get(interaction.user.id) + cooldownMs;

        if (now < timeExpires) {
            const minus = timeExpires - now;
            return Math.round(minus / 1_000);
        }
    }

    timestamps.set(interaction.user.id, now);
    setTimeout(() => timestamps.delete(interaction.user.id), cooldownMs).unref();
    
    return null;
}