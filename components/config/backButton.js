import { getGuildConfig } from "../../database/services/GuildConfigService";
import { buildConfigPanel } from "../../ui/configs/configPanel";

export default {
    customId: 'config:back',
    async execute(interaction) {
        const cfg = await getGuildConfig(interaction.guild.id);
        const panel = buildConfigPanel(cfg);

        await interaction.reply(panel.toUpdatePayload());
    }
}