import mongoose from "mongoose";
import { config } from "../config/config.js";
import { log } from "../utils/log.js";

const logging = log({ system: 'mainSys', service: 'database' });

export async function connectDB() {
    mongoose.connection.on('connected', () => {
        logging.info('Successfully established database connection.');
    });

    mongoose.connection.on('disconnected', () => {
        logging.warn('Connection to the database is disconnected.');
    });

    mongoose.connection.on('reconnected', () => {
        logging.info('Database has been reconnected.');
    });

    mongoose.connection.on('error', (err) => {
        logging.info({ err }, 'Database runtime error.');
    });

    await mongoose.connect(config.database.uri, {
        serverSelectionTimeoutMS: 5_000,
        maxPoolSize: 10
    });

    return mongoose;
}