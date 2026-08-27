import { asArray } from './utils/array.js';
import { writeFile, withExtension } from './utils/file.js';
import { buildXml, parseFile } from './xml.js';

class Package {
    constructor(xml) {
        this.types = {};

        asArray(xml.Package.types).forEach((type) => {
            this.addType(type.name, new Set());

            asArray(type.members).forEach((member) => {
                this.addMember(type.name, member);
            });
        });

        this.version = xml.Package.version;
    }

    addType(name, members) {
        if (this.types[name]) {
            members.forEach((member) => {
                this.types[name].add(member);
            })
        } else {
            this.types[name] = members;
        }
    }

    addMember(type, member) {
        if (this.types[type] === undefined) {
            this.types[type] = new Set([member]);
        } else {
            this.types[type].add(member);
        }
    }

    setVersionIfHigher(version) {
        if (version > this.version) {
            this.version = version;
        }
    }

    buildXml() {
        const sortedTypeNames = Object.keys(this.types).toSorted();
        const types = [];
        sortedTypeNames.forEach((typeName) => {
            const membersArray = Array.from(this.types[typeName]);
            const sortedMembers = membersArray.toSorted();
            types.push({
                members: sortedMembers,
                name: typeName
            })
        });

        const output = {
            '?xml': {
                '@_version': '1.0',
                '@_encoding': 'UTF-8',
                '@_standalone': 'yes'
            },
            Package: {
                types,
                version: this.version.toFixed(1),
                '@_xmlns': 'http://soap.sforce.com/2006/04/metadata'
            }
        };

        // print output
        // asArray(output.Package.types).forEach((type, i) => {
        //     console.log('f', type);
        // });

        return buildXml(output);
    }

    exportFile(path) {
        const xml = this.buildXml();
        if (xml?.error) {
            throw new Error(xml.error);
        }

        if (!writeFile(withExtension(path, 'xml'), xml.data)) {
            throw new Error('file');
        }
    }

    static parseFile(path) {
        const content = parseFile(path);
        if (content?.error) {
            throw new Error(content.error);
        }

        return new Package(content.data);
    }
}

export default Package;