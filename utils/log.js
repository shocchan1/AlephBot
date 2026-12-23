import { logger } from './logger.js';

export function log({ system, service, ...message }) {
    return logger.child({
        system,
        service,
        ...message
    });
}