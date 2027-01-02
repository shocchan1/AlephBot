import { SlashCommandBuilder } from "discord.js";
import { getBotCondition } from "../../database/services/GuildService.js";
import mongoose from "mongoose";

export default {
    cooldown: 5,
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Reply with Pong!'),

    async execute(interaction) {
        await interaction.reply(getBotCondition(interaction, mongoose));
    }
}