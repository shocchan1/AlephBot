export function resolveComponent(components, customId) {
    if (components.has(customId)) {
        return { handler: components.get(customId), args: [] };
    }

    const parts = customId.split(':');
    for (let i = parts.length - 1; i >= 1; i--) {
        const key = parts.slice(0, i).join(':');

        if (components.has(key)) {
            return { handler: components.get(key), args: parts.slice(i) };
        }
    }
    return null;
}