"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parse = parse;
var gettext_parser_1 = require("gettext-parser");
require("../declarations");
function parse(str) {
    return gettext_parser_1.po.parse(str);
}
