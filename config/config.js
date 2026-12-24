function requireEnv(key) {
    const value = process.env[key];

    if (!value || value.trim() === '') {
        throw new Error(`Environment variables is empty, please fill it in .env`);
    }

    return value;
}

function mongoUriSelection() {
    const env = requireEnv('ENV');

    if (env === 'development') {
        const mongoUriDev = requireEnv('MONGO_URI_DEV');
        return mongoUriDev;
    } else {
        const mongoUriProd = requireEnv('MONGO_URI_PROD');
        return mongoUriProd;
    }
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
    }),
    database: Object.freeze({
        uri: mongoUriSelection()
    })
});