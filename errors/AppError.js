import { MessageFlags } from "discord.js";

export class AppError extends Error {
    constructor(message, code = 'OPERATIONAL_ERROR') {
        super(message);
        this.code = code;
        this.isOperational = true;
    }

    static #messageFlags = MessageFlags.Ephemeral;

    static async errorReply(interaction, content) {
        if (typeof content !== 'string' || !content.trim()) {
            console.warn('The value must be a valid string');
            return;
        }
        if (interaction.replied || interaction.deferred) {
            await interaction.followUp({
                content,
                flags: this.#messageFlags
            });
        } else {
            await interaction.reply({
                content,
                flags: this.#messageFlags
            });
        }
    }
}