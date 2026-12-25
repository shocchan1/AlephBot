import { getGuildConfig } from "../../database/services/GuildConfigService.js";
import { buildModulePanel } from "../../ui/configs/configPanel.js";

export default {
    customId: 'config:module',
    async execute(interaction) {
        const moduleName = interaction.values[0];
        const cfg = await getGuildConfig(interaction.guild.id);
        const panel = buildModulePanel(cfg, moduleName);

        await interaction.reply(panel.toUpdatePayload());
    }
}