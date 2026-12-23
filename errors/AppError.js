export class AppError extends Error {
    constructor(message, code = 'OPERATIONAL_ERROR') {
        super(message);
        this.name = 'AppError';
        this.code = code;
        this.isOperate = true;
    }
}