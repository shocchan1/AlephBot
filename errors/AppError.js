export class AppError extends Error {
    constructor(message, code = 'OPERATIONAL_ERROR') {
        super(message);
        this.code = code;
        this.isOperational = true;
    }
}