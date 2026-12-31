import { createChildLogger } from "../utils/log.js";
import mongoose from "mongoose";

const log = createChildLogger({ system: 'mainSys', module: 'ShutdownManager' });

export function gracefulShutdown(client ,db) {
    let isShuttingDown = false;

    async function shutdown({ signal, exitCode = 0, client, db } = {}) {
        if (isShuttingDown) {
            log.info('Shutdown already in progress');
            return;
        }

        log.info({ received: signal }, 'Starting graceful shutdown...');

        isShuttingDown = true;

        const forceTimeout = setTimeout(() => {
            log.info('Forcing remaining connections closed');
            process.exit(1);
        }, 10_000).unref();

        try {
            if (client) {
                await client.destroy();
                log.info({ connection: 'client' }, 'Connection closed');
            }

            if (db?.connection?.readyState === 1) {
                await db.disconnect();
                log.info({ connection: 'database' }, 'Connection closed');
            }

            clearTimeout(forceTimeout);
            log.info('Successfully shutting down the app. See ya later!');
            log.flush();

            process.exit(exitCode);
        } catch (e) {
            log.error({ err: e }, 'Failed to shutdown the app!');

            clearTimeout(forceTimeout);
            process.exit(1);
        }
    }

    process.on('SIGTERM', () => {
        shutdown({ signal: 'SIGTERM' });
    });

    process.on('SIGINT', () => {
        shutdown({ signal: 'SIGINT' });
    });

    process.on('uncaughtException', (err) => {
        log.fatal({ err }, 'Uncaught Exception detected');
        shutdown({ signal: 'uncaughtException', exitCode: 1 });
    });

    process.on('unhandledRejection', (reason) => {
        log.error({ err: reason }, 'Unhandled Rejection detected');
    });
}