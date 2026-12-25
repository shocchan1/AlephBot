import {
    InteractionContextType,
    PermissionFlagsBits,
    SlashCommandBuilder
} from "discord.js";
import { AppError } from "../../errors/AppError.js";
import { getGuildConfig } from "../../database/services/GuildConfigService.js";
import { buildConfigPanel } from "../../ui/configs/configPanel.js";

export default {
    cooldown: 5,
    data: new SlashCommandBuilder()
        .setName('config')
        .setDescription('Configure the server configurations')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
        .setContexts(InteractionContextType.Guild),

    async execute(interaction) {
        if (!interaction.memberPermissions?.has(PermissionFlagsBits.ManageGuild)) {
            throw new AppError('You need **"Manage Server"** permission to open the panel.', 'MISSING_PERMISSIONS');
        }

        const cfg = await getGuildConfig(interaction.guild.id);
        const panel = buildConfigPanel(cfg);

        console.log(JSON.stringify(panel.toJSON(), null, 2));
        await interaction.reply(panel.toPayLoad({ ephemeral: true }));
    }
}