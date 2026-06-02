"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = merge;
var fs = require("fs");
var serializer_1 = require("../lib/serializer");
var merge_1 = require("../lib/merge");
var parser_1 = require("../lib/parser");
/* Read and parse file path into poData */
function read(path) {
    return (0, parser_1.parse)(fs.readFileSync(path).toString());
}
/* Entry point */
function merge(paths) {
    process.stdout.write((0, serializer_1.serialize)(paths.map(read).reduce(merge_1.mergePo)));
}
