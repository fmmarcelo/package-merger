import { XMLParser } from 'fast-xml-parser';
import XMLBuilder from 'fast-xml-builder';
import { readFile, writeFile } from './utils/file.js';

function parseFile(path) {
    const content = readFile(path);
    if (content === null) {
        return { error: 'file' };
    }

    const parserOptions = {
        ignoreAttributes: false
    };
    const parser = new XMLParser(parserOptions);

    try {
        const parsed = parser.parse(content, true);

        // if (Object.entries(parsed).length === 0) {
        //     throw new Error('Empty file or invalid format.');
        // }

        return { data: parsed };
    } catch (e) {
        console.log(e);
        return { error: 'parser' };
    }
}

function buildXml(content) {
    const builderOptions = {
        format: true,
        ignoreAttributes: false,
        indentBy: '	'
    };

    const builder = new XMLBuilder(builderOptions);
    let built = null;
    try {
        built = builder.build(content);
        return { data: built };
    } catch (e) {
        return { error: 'builder' };
    }
}

function buildFile(path, content) {
    const built = buildXml(content);

    if (built?.error) {
        return built;
    }

    if (writeFile(path, built.data)) {
        return {};
    } else {
        return { error: 'file' };
    }
}

export {
    parseFile,
    buildXml,
    buildFile
}