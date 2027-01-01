import mongoose from "mongoose";
import { createChildLogger } from "../utils/log.js";
import { config } from "../config/configurations.js";

const log = createChildLogger({
    system: 'databaseSys',
    module: 'DatabaseConnection'
});

export async function connectToDatabase() {
    mongoose.connection.on('connected', () => {
        log.info('Database connection established');
    });

    mongoose.connection.on('disconnected', () => {
        log.warn('Database connection lost');
    });

    mongoose.connection.on('reconnected', () => {
        log.info('Database connection reestablished');
    });

    mongoose.connection.on('error', (err) => {
        log.error({ err: err }, 'Database connection error');
    });

    try {
        await mongoose.connect(config.application.mongoURI);
        return mongoose;
    } catch (err) {
        log.error({ err: err }, 'Unexpected error occurred while connecting to the database');
        return null;
    }
}