import path from "path";
import { readdirSync } from "fs";
import { pathToFileURL } from "url";

export function fileReader(dirName) {
    const files = [];
    
    const pathFolder = path.join(import.meta.dirname, dirName);
    const items = readdirSync(pathFolder, {
        withFileTypes: true,
        recursive: true
    });

    for (const item of items) {
        if (!item.isFile() || path.extname(item.name) !== '.js') continue;

        const direntPath = path.join(item.parentPath, item.name);
        const fullPath = pathToFileURL(direntPath).href;

        files.push(fullPath);
    }

    return files;
}