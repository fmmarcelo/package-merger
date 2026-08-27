function parseArguments(argv) {
    // source [target] [-d dir]

    const description = {
        required: [{ name: 'source' }],
        optional: [
            { name: 'target' },
            { name: 'dir', opt: 'd', input: true }
        ]
    }

    const options = description.optional.filter(o => o.opt != undefined);

    const out = {};
    let n1 = 0;
    let nextRequired = description.required[n1++];
    let i = 2;
    let inputTo = null;
    let n2 = description.optional.findIndex(o => o.input !== true);
    let nextOptional = description.optional[n2++];

    if (i === argv.length) {
        throw new Error(`Expected ${nextRequired.name}.`);
    }

    while (i != argv.length) {
        if (argv[i].startsWith('-')) {
            const optionLetter = argv[i][1];
            const option = options.find(o => o.opt === optionLetter || o.opt === `-${argv[i]}`);            
            if (nextRequired) {
                throw new Error(`Expected ${nextRequired.name}.`);
            }

            if (option == null) {
                throw new Error(`Unexpected option ${argv[i]}.`);
            }

            if (inputTo) {
                throw new Error(`Expected argument for ${inputTo.name}.`);
            }
            
            if (option.input) {
                if ((i + 1) == argv.length) {
                    throw new Error(`Expected argument for ${option.name}.`);
                }
                inputTo = option;
            } else {
                out[option.name] = true;
            }

            i++;
            continue;
        }

        const arg = argv[i];

        if (inputTo) {
            out[inputTo.name] = arg;
        } else if (nextRequired) {
            out[nextRequired.name] = arg;
            nextRequired = description.required[n1++];
        } else if (nextOptional) {
            out[nextOptional.name] = arg;
            if (description.optional.length === n2 || description.optional[n2].opt != undefined) {
                nextOptional = null;
            } else {
                nextOptional = description.optional[n2++];
            }
        } else {
            break;
        }

        i++;
    }

    return out;
}

export {
    parseArguments
};