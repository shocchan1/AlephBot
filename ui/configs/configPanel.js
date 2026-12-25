import {
    ActionRowBuilder,
    ChannelSelectMenuBuilder,
    RoleSelectMenuBuilder,
    StringSelectMenuBuilder,
    StringSelectMenuOptionBuilder,
    ChannelType,
    ButtonBuilder,
    ButtonStyle
} from "discord.js";
import { BotContainer } from "../../utils/botContainer.js";

function statusBadge(enabled) {
    return enabled ? 'Enabled' : 'Disabled';
}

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

const MODULE_META = {
    welcome: {
        title: 'Welcome Message',
        targetType: 'channel',
        field: 'channelId'
    },
    autoRole: {
        title: 'Auto-Role',
        targetType: 'role',
        field: 'roleId'
    },
    auditLog: {
        title: 'Audit Log',
        targetType: 'channel',
        field: 'channelId'
    }
}

export function buildModulePanel(cfg, moduleName) {
    const meta = MODULE_META[moduleName];
    const modcfg = cfg[moduleName];

    const targetValue = modcfg[meta.field]
        ? meta.targetType === 'role'
            ? `<@&${modcfg[meta.field]}>`
            : `<#${modcfg[meta.field]}>`
        : 'Not set';

    const texts = [
        `### ${meta.title}`,
        `- **Status:** ${modcfg.enabled ? 'Enabled' : 'Disabled'}`,
        `- **Target ${modcfg.targetType === 'role' ? 'Role' : 'Channel'}:** ${targetValue}`
    ];

    const targetPicker = meta.targetType === 'role'
        ? new RoleSelectMenuBuilder()
            .setCustomId(`config:target:${moduleName}`)
            .setPlaceholder('Select a role...')
        : new ChannelSelectMenuBuilder()
            .setCustomId(`config:target:${moduleName}`)
            .setPlaceholder('Select a channel...')
            .setChannelTypes(ChannelType.GuildText);

    const toggleBtn = new ButtonBuilder()
        .setCustomId(`config:toggle:${moduleName}`)
        .setLabel(modcfg.enabled ? 'Disable' : 'Enable')
        .setStyle(modcfg.enabled ? ButtonStyle.Danger : ButtonStyle.Success);

    const backBtn = new ButtonBuilder()
        .setCustomId(`config:back`)
        .setLabel('Back')
        .setStyle(ButtonStyle.Secondary);

    return new BotContainer()
        .addText(texts)
        .addDivider()
        .addActionRowComponents(
            new ActionRowBuilder().addComponents(targetPicker),
            new ActionRowBuilder().addComponents(toggleBtn, backBtn)
        )
        .addWatermark();
}