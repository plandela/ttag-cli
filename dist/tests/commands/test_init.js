"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var path = require("path");
var fs = require("fs");
var child_process_1 = require("child_process");
var poPath = path.resolve(__dirname, "../../dist/uk.po");
function cleanup() {
    fs.unlinkSync(poPath);
}
test("should init uk locale", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts init uk ".concat(poPath));
    var result = fs.readFileSync(poPath).toString();
    expect(result).toMatchSnapshot();
    cleanup();
});
test("should init en locale", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts init en ".concat(poPath));
    var result = fs.readFileSync(poPath).toString();
    expect(result).toMatchSnapshot();
    cleanup();
});
test("should handle unknown lang code properly", function () {
    try {
        (0, child_process_1.execSync)("ts-node src/index.ts init enn ".concat(poPath), {
            stdio: "pipe"
        });
    }
    catch (err) {
        expect(err.status).toBe(1);
        expect(err.stderr.toString()).toContain("Unknown lang code");
    }
});
