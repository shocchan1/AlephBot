import { toggleGuildModules } from "../../database/services/GuildConfigService.js";
import { buildModulePanel } from "../../ui/configs/configPanel.js";

export default {
    customId: 'config:toggle',
    async execute(interaction, [moduleName]) {
        const updated = await toggleGuildModules(interaction.guild.id, moduleName);
        const panel = buildModulePanel(updated, moduleName);

        await interaction.reply(panel.toUpdatePayload());
    }
}