import mongoose from "mongoose";

const guildConfigSchema = new mongoose.Schema({
    guildId: {
        type: String,
        required: true,
        unique: true
    },
    features: {
        autoRole: {
            roleId: {
                type: String,
                default: null
            },
            enabled: {
                type: Boolean,
                default: false
            }
        },
        auditLog: {
            channelId: {
                type: String,
                default: null
            },
            enabled: {
                type: Boolean,
                default: false
            }
        }
    }
}, { timestamps: true });

export const GuildConfig = mongoose.model('GuildConfig', guildConfigSchema);