#! /usr/bin/env node
import { parseArguments } from './src/cli.js';
import Package from './src/package.js';

function main(argv) {
    let args;
    try {
        args = parseArguments(argv);
    } catch (e) {
        console.error(e.message);
        process.exit(1);
    }

    const sourcePath = args.source;
    const targetPath = args.target;

    let outPath = args.dir || sourcePath;

    let source;
    try {
        source = Package.parseFile(sourcePath);
    } catch (e) {
        if (e === 'file') {
            console.error('Could not read source file.');
        } else if (e === 'parser') {
            console.error('Error parsing source file.');
        } else {
            console.error(e);
        }
        return;
    }

    if (argv.length < 4) {
        return;
    }

    let target;
    try {
        target = Package.parseFile(targetPath);
    } catch (e) {
        if (e === 'file') {
            console.error('Could not read target file.');
        } else if (e === 'parser') {
            console.error('Error parsing target file.');
        } else {
            console.error(e);
        }
        return;
    }

    Object.entries(target.types).forEach(([ name, members ]) => {
        source.addType(name, members);
    });

    source.setVersionIfHigher(target.version);

    try {
        source.exportFile(outPath);
    } catch (e) {
        if (e === 'builder') {
            console.error('Error building xml output.');
        } else if (e === 'file') {
            console.error('Error writing output.');
        } else {
            console.error(e);
        }
    }
}

main(process.argv);
