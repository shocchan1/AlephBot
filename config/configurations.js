export const config = Object.freeze({
    discord: Object.freeze({
        token: process.env.DISCORD_TOKEN,
        clientId: process.env.CLIENT_ID,
        guildTestId: process.env.GUILD_ID,
        ownerId: process.env.OWNER_ID,
        accentColor: 0xFFA500
    }),
    application: Object.freeze({
        mongoURI: process.env.NODE_ENV === 'development'
            ? process.env.MONGO_URI_DEV
            : process.env.MONGO_URI_PROD,
        logLvl: process.env.LOG_LEVEL ?? 'info',
        environment: process.env.NODE_ENV ?? 'development'
    })
});