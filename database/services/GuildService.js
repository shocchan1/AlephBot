import { BotContainer } from "../../utils/BotContainer.js";
import {
    SectionBuilder,
    TextDisplayBuilder,
    ThumbnailBuilder
} from "discord.js";

export function getBotCondition(interaction, db) {
    const ms = interaction.client.ws.ping;
    const uptime = `<t:${Math.floor(Date.now() - interaction.client.uptime) / 1000}:R>`;
    const memoryUsage = (process.memoryUsage().heapUsed / (1024 * 1024)).toFixed(1);
    const DB_STATUS = {
        0: 'Disconnected',
        1: 'Connected',
        2: 'Connecting'
    };
    const statusDb = DB_STATUS[db?.connection?.readyState] ?? 'Unknown';

    return new BotContainer()
        .addSectionComponents(
            new SectionBuilder().addTextDisplayComponents(
                new TextDisplayBuilder().setContent('# **ALEPHBOT**\nBot health & connection overview.')
            ).setThumbnailAccessory(
                new ThumbnailBuilder().setURL(interaction.client.user.displayAvatarURL({ extension: 'png', size: 512 }))
            )
        )
        .setSeparator()
        .setText(`- **WebSocket Ping:** ${ms}ms\n- **Uptime:** ${uptime}\n- **Memory Usage:** ${memoryUsage} MB\n- **Database Status:** ${statusDb}`)
        .setSeparator()
        .setText(`-# Requested by ${interaction.user.tag} | ComponentsV2`)
        .toPayload();
}