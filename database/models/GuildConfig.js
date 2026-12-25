import { Schema, model } from "mongoose";

const guildConfigSchema = new Schema({
    guildId: {
        type: String,
        required: true,
        unique: true
    },
    welcome: {
        enabled: { type: Boolean, default: false },
        channelId: { type: String, default: null },
        message: { type: String, default: 'Welcome to **{server}**, {user}!'}
    },
    autoRole: {
        enabled: { type: Boolean, default: false },
        roleId: { type: String, default: null }
    },
    auditLog: {
        enabled: { type: Boolean, default: false },
        channelId: { type: String, default: null }
    }
},{ timestamps: true });

export const GuildConfig = model('GuildConfig', guildConfigSchema);