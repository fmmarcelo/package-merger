import fs from 'node:fs';

function readFile(path) {
    try {
        const buffer = fs.readFileSync(path);
        return buffer.toString();
    } catch (e) {
        return null;
    }
}

function writeFile(path, content) {
    try {
        fs.writeFileSync(path, content);
        return true;
    } catch (e) {
        return null;
    }
}

function withExtension(path, extension) {
    if (!extension.startsWith('.')) {
        extension = '.'.concat(extension);
    }

    if (!path.endsWith(extension)) {
        return path.concat(extension);
    }

    return path;
}

export {
    readFile,
    writeFile,
    withExtension
};