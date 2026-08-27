# Package Merger for Salesforce

Merge entries from one Salesforce package file into another. Aditionally, this tool removes duplicates and sorts entries. The highest version number will be kept.

![Example of a merge result viewed with git diff](/docs/example.png)
## Installation

Install the dependencies
```sh
$ npm install
```
Make the app available on your environment
```sh
$ npm link
```
## Usage

Merge a feature package into your main package:
```sh
$ package-merger package.xml feature.xml
```
Or specify an output file with the -d option:
```sh
$ package-merger package.xml feature.xml -d merged.xml
```
You can also parse a single file to remove duplicates and sort its entries:
```sh
$ package-merger package.xml #-d parsed.xml
```