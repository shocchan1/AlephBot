import { GuildConfig } from "../models/GuildConfig.js";
import { AppError } from "../../errors/AppError.js";

export async function getGuildConfig(guildId) {
    return GuildConfig.findOneAndUpdate(
        { guildId },
        { $setOnInsert: { guildId } },
        { returnDocument: 'after', upsert: true, setDefaultsOnInsert: true }
    ).lean();
}

export async function updateGuildConfig(guildId, updateConfig) {
    return GuildConfig.findOneAndUpdate(
        { guildId },
        { $set: updateConfig },
        { returnDocument: 'after', upsert: true, setDefaultsOnInsert: true, runValidators: true }
    );
}

export async function toggleGuildFeature(guildId, featureName, isEnabled) {
    const ALLOWED_FEATURES = new Set([
        'autoRole',
        'auditLog'
    ]);

    if (!ALLOWED_FEATURES.has(featureName)) {
        throw new AppError(`Feature '${featureName}' is not allowed.`, 'INVALID_FEATURE');
    }
    return updateGuildConfig(guildId, {
        [`features.${featureName}.enabled`]: isEnabled
    });
}