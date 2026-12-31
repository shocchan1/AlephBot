import { pino } from "../config/pino.js";

export function createChildLogger({ system, module } = {}) {
    return pino.child({ system, module });
}