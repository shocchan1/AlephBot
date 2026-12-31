export function customIdChecker(components, customId) {
    let handler = null;
    let args = [];
    let key = customId

    if (components.has(customId)) {
        handler = components.get(customId);
    } else {
        const parts = customId.split(':');
        for (let i = parts.length - 1;i >= 1;i--) {
            const prefix = parts.slice(0, i).join(':');
            if (components.has(prefix)) {
                handler = components.get(prefix);
                args = parts.slice(i);
                key = prefix;
                break;
            }
        }
    }

    if (!handler) {
        return { handler, args, key };
    }
}