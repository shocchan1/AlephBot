import { MessageFlags } from "discord.js";

export async function replyEphemeral(interaction, content) {
    const payload = { content, flags: MessageFlags.Ephemeral };

    if (interaction.replied || interaction.deferred) {
        return interaction.followUp(payload);
    }

    return interaction.reply(payload);
}