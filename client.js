import {
    Client,
    Options,
    ActivityType,
    GatewayIntentBits,
    Collection
} from 'discord.js';

export const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildModeration
    ],
    allowedMentions: {
        parse: ['users'],
        repliedUser: false
    },
    presence: {
        status: 'idle',
        activities: [
            {
                name: 'Developing...',
                type: ActivityType.Listening
            }
        ]
    },
    failIfNotExists: false,
    sweepers: {
        ...Options.DefaultSweeperSettings,
        messages: {
            interval: 3_600,
            lifetime: 3_600
        }
    }
});

client.commands = new Collection();
client.cooldowns = new Collection();
client.components = new Collection();