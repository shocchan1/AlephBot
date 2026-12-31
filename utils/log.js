import { pino } from "../config/pino.js";

export function createChildLogger({ system, module, ...message } = {}) {
    return pino.child({ system, module, ...message });
}