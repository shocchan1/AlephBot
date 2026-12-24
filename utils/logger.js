import pino from 'pino';
import { config } from '../config/config.js';

const targets = [
    {
        target: 'pino-roll',
        options: {
            file: 'json',
            frequency: 'daily',
            size: '1m',
            dateFormat: 'yyyy-MM-dd',
            mkdir: true,
            limit: {
                count: 7,
                removeOtherLogFiles: true
            }
        }
    }
];

if (config.app.environment !== 'production') {
    targets.push({
        target: 'pino-pretty',
        options: {
            colorize: true,
            translateTime: 'SYS:yyy-mm-dd HH:MM:ss',
            ignore: 'pid,hostname'
        }
    });
}

export const logger = pino({
    level: config.app.logLevel,
    redact: {
        paths: [
            'token',
            'password',
            '*.token',
            '*.password',
            'headers.authorization'
        ],
        censor: '[REDACTED]'
    },
    timestamp: pino.stdTimeFunctions.isoTime,
    base: undefined,
    transport: { targets }
});