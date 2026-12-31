import {
    Client,
    GatewayIntentBits,
    ActivityType,
    Collection
} from "discord.js";

export const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildModeration
    ],
    allowedMentions: {
        parse: ['users', 'roles'],
        repliedUser: false
    },
    closeTimeout: 4_000,
    failIfNotExists: false,
    presence: {
        activities: [{
            name: 'Developing...',
            type: ActivityType.Competing
        }],
        status: 'dnd'
    } 
});

client.commands = new Collection();
client.cooldowns = new Collection();
client.components = new Collection();