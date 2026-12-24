import { SlashCommandBuilder, MessageFlags } from "discord.js";

export default {
    cooldown: 5,
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Reply with Pong!'),

    async execute(interaction) {
        await interaction.reply({
            content: 'Pong!',
            flags: MessageFlags.Ephemeral
        });
    }
}