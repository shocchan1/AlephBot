export function cooldownChecker(cooldowns, scopeKey, userId, cooldownSec) {
    const key = `${scopeKey}:${userId}`;
    const expiresAt = cooldowns.get(key);
    const now = Date.now();
    const durationMs = (cooldownSec ?? 3) * 1_000;

    if (expiresAt && now < expiresAt) {
        const remaining = ((expiresAt - now) / 1_000).toFixed(1);
        return remaining;
    }

    cooldowns.set(key, now + durationMs);
    setTimeout(() => cooldowns.delete(key), durationMs).unref();
}