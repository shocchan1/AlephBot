import { log } from './log.js';

let isShuttingDown = false;
const logger = log({ system: 'mainSys', service: 'globalCrashHandler' });

export function registerShutdown({ client, server, db } = {}) {
    async function shutdown(reason, exitCode = 0) {
        if (isShuttingDown) return;
        isShuttingDown = true;
        logger.warn({ reason }, 'Shutting down the app...');

        setTimeout(() => {
            logger.error('Timeout! Forcing shutdown immediately.');
            process.exit(1);
        }, 10_000).unref();

        try {
            if (server) {
                await new Promise((resolve) => server.close(resolve));
                logger.info('Successfully closing HTTP server.');
            }

            if (client) {
                await client.destroy();
                logger.info('Successfully closing Discord client.');
            }

            if (db?.connection?.readyState === 1) {
                await db.disconnect();
                logger.info('Successfully closing database.')
            }

            logger.info('Successfully shutting down the bot properly.');
            logger.flush();
            process.exit(exitCode);
        } catch (e) {
            logger.error({ err: e }, 'Something unexpected happened when shutting down the bot.');
            logger.flush();
            process.exit(1);
        }
    }

    process.on('SIGINT', () => shutdown('SIGINT received.'));
    process.on('SIGTERM', () => shutdown('SIGTERM received.'));

    process.on('uncaughtException', (reason) => {
        logger.fatal({ err: reason }, 'Uncaught Exception detected!');
        shutdown('uncaughtException', 1);
    });
    process.on('unhandledRejection', (reason) => {
        logger.fatal({ err: reason }, 'Unhandled Rejection detected!');
        shutdown('unhandledRejection', 1);
    });

    process.on('warning', (warning) => {
        logger.warn({ warn: warning }, 'Node.js process warning');
    });
}