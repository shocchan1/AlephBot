function requireEnv(key) {
    const value = process.env[key];

    if (!value || value.trim() === '') {
        throw new Error(`Environment variables is empty, please fill it in .env`);
    }

    return value;
}

export const config = Object.freeze({
    discord: Object.freeze({
        token: requireEnv('DISCORD_TOKEN'),
        clientId: requireEnv('CLIENT_ID'),
        devGuildId: requireEnv('GUILD_ID') || null,
        cooldown: 3
    }),
    app: Object.freeze({
        logLevel: requireEnv('LOG_LEVEL') || 'info',
        environment: requireEnv('ENV') || 'development'
    })
});