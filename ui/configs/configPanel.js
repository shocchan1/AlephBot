import {
    ActionRowBuilder,
    StringSelectMenuBuilder,
    StringSelectMenuOptionBuilder
} from "discord.js";
import { BotContainer } from "../../utils/botContainer.js";

function statusBadge(enabled) {
    return enabled === true ? 'Enabled' : 'Disabled'
};

export function buildConfigPanel(cfg) {
    const summary = [
        '### Server Configuration Panel',
        'Select a server module to configure below.',
        '',
        `- **Welcome:** ${statusBadge(cfg.welcome.enabled)} (${cfg.welcome.channelId ? `<#${cfg.welcome.channelId}>` : 'Not set'})`,
        `- **Auto-Role:** ${statusBadge(cfg.autoRole.enabled)} (${cfg.autoRole.roleId ? `<@${cfg.autoRole.roleId}` : 'Not set'})`,
        `- **Audit Log:** ${statusBadge(cfg.auditLog.enabled)} (${cfg.auditLog.channelId ? `<#${cfg.auditLog.channelId}` : 'Not set'})`
    ].join('\n');

    const menu = new StringSelectMenuBuilder()
        .setCustomId('config:module')
        .setPlaceholder('Select a module to configure...')
        .addOptions(
            new StringSelectMenuOptionBuilder()
                .setLabel('Welcome Message')
                .setDescription('Set a welcome message channel')
                .setValue('welcome'),
            new StringSelectMenuOptionBuilder()
                .setLabel('Auto-Role')
                .setDescription('Set an auto-role for new members')
                .setValue('autoRole'),
            new StringSelectMenuOptionBuilder()
                .setLabel('Audit Log')
                .setDescription('Set an internal audit log for this server')
                .setValue('auditLog')
        );

    const row = new ActionRowBuilder()
        .addComponents(menu);

    return new BotContainer()
        .addText(summary)
        .addDivider()
        .addActionRowComponents(row)
        .addWatermark();
}