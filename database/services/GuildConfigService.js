import { GuildConfig } from "../models/GuildConfig.js";
import { AppError } from "../../errors/AppError.js";

const ALLOWED_GUILD_MODULES = new Set(['welcome', 'autoRole', 'auditLog']);

export async function getGuildConfig(guildId) {
    return GuildConfig.findOneAndUpdate(
        { guildId },
        { $setOnInsert: { guildId } },
        {
            upsert: true,
            returnDocument: 'after',
            setDefaultsOnInsert: true
        }
    ).lean();
}

export async function updateGuildConfig(guildId, updates) {
    return GuildConfig.findOneAndUpdate(
        { guildId },
        { $set: updates },
        {
            upsert: true,
            returnDocument: 'after',
            setDefaultsOnInsert: true,
            runValidators: true
        }
    ).lean();
}

export async function toggleGuildModules(guildId, moduleName) {
    if (!ALLOWED_GUILD_MODULES.has(moduleName)) {
        throw new AppError(`Unknown module: "${moduleName}"`, 'INVALID_MODULE');
    }

    const current = await getGuildConfig(guildId);
    const nextState = !current[moduleName]?.enabled;

    return updateGuildConfig(guildId, {
        [`{moduleName}.enabled`]: nextState
    });
}