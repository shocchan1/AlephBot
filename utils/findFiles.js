import { pathToFileURL } from 'url';
import path from 'path';
import { readdir } from 'fs/promises';

export async function findFiles(dir) {
    const files = [];
    const root = path.join(import.meta.dirname, '..', dir);
    const items = await readdir(root, { withFileTypes: true, recursive: true });
    
    for (const item of items) {
        if (item.isFile() && path.extname(item.name) === '.js') {
            const fullPath = path.join(item.parentPath, item.name);
            files.push(pathToFileURL(fullPath).href);
        }
    }

    return files;
}