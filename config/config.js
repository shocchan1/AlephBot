function requireEnv(key) {
    const value = process.env[key];

    if (!value || value.trim() === '') {
        throw new Error(`Environment variables is empty, please fill it in .env`);
    }

    return value;
}

const mongoUri = config.app.environment === 'development' ? 'MONGO_URI_DEV' : 'MONGO_URI_PROD';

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
    }),
    database: Object.freeze({
        uri: requireEnv(mongoUri)
    })
});