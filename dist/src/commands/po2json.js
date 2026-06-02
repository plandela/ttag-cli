"use strict";
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = po2json;
var ora = require("ora");
var parser_1 = require("../lib/parser");
var utils_1 = require("../lib/utils");
var checkDuplicateKeys_1 = require("../lib/checkDuplicateKeys");
var fs = require("fs");
function po2json(path, pretty, nostrip, format) {
    var e_1, _a;
    var progress = ora("[ttag] po2json translation from ".concat(path, " ..."));
    var poData = (0, parser_1.parse)(fs.readFileSync(path).toString());
    if (format === "compact") {
        var errMessage = (0, checkDuplicateKeys_1.checkDuplicateKeys)(poData);
        if (errMessage) {
            progress.fail(errMessage);
            process.exit(1);
        }
    }
    var messages = (0, utils_1.iterateTranslations)(poData.translations);
    if (!nostrip) {
        var header = messages.next().value;
        delete header.comments;
        try {
            for (var messages_1 = __values(messages), messages_1_1 = messages_1.next(); !messages_1_1.done; messages_1_1 = messages_1.next()) {
                var msg = messages_1_1.value;
                delete msg.comments;
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (messages_1_1 && !messages_1_1.done && (_a = messages_1.return)) _a.call(messages_1);
            }
            finally { if (e_1) throw e_1.error; }
        }
    }
    if (format === "compact") {
        poData = (0, utils_1.convert2Compact)(poData);
    }
    process.stdout.write(JSON.stringify(poData, null, pretty ? 2 : 0));
}
