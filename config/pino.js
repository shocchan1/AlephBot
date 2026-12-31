import Pino from "pino";
import { config } from "../config/configurations.js";

let targetTransport = {
    target: 'pino-roll',
    options: {
        file: 'logs/aleph-bot.jsonl',
        frequency: 'daily',
        dateFormat: 'yyyy-MM-dd',
        mkdir: true,
        size: '1m',
        extension: '.jsonl',
        limit: {
            count: 6,
            removeOtherLogFiles: true
        }
    }
};

if (config.application.environment === 'development') {
    targetTransport = {
        target: 'pino-pretty',
        options: {
            colorize: true,
            ignore: 'pid,hostname',
            translateTime: 'SYS:yyyy-mm-dd HH:MM:ss',
            minimumLevel: 'debug',
            levelFirst: true
        }
    };
}

export const pino = Pino({
    level: config.application.logLvl ?? 'info',
    redact: {
        paths: ['*.token', '*.mongoURI', 'headers.authorization', 'token', 'mongoURI'],
        remove: true
    },
    base: undefined,
    enabled: true,
    timestamp: Pino.stdTimeFunctions.isoTime,
    errorKey: 'err',
    transport: targetTransport
});