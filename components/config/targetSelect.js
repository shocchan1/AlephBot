import { updateGuildConfig } from "../../database/services/GuildConfigService.js";
import { buildModulePanel } from "../../ui/configs/configPanel.js";

export default {
    customId: 'config:target',
    async execute(interaction, [moduleName]) {
        const selectedId = interaction.values[0];
        const field = moduleName === 'autoRole' ? 'roleId' : 'channelId';
        const updated = await updateGuildConfig(interaction.guild.id, {
            [`${moduleName}.${field}`]: selectedId
        });
        const panel = buildModulePanel(updated, moduleName);

        await interaction.reply(panel.toUpdatePayload());
    }
}