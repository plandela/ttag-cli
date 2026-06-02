"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var path = require("path");
var child_process_1 = require("child_process");
var poPath = path.resolve(__dirname, "../fixtures/po2jsTest/po2js.po");
test("convert po to js", function () {
    var result = (0, child_process_1.execSync)("ts-node src/index.ts po2json ".concat(poPath)).toString();
    expect(result).toMatchSnapshot();
});
test("convert po to js pretty", function () {
    var result = (0, child_process_1.execSync)("ts-node src/index.ts po2json -p ".concat(poPath)).toString();
    expect(result).toMatchSnapshot();
});
test("convert po to js nostrip", function () {
    var result = (0, child_process_1.execSync)("ts-node src/index.ts po2json -n ".concat(poPath)).toString();
    expect(result).toMatchSnapshot();
});
test("should apply compact format", function () {
    var result = (0, child_process_1.execSync)("ts-node src/index.ts po2json --format=compact -n ".concat(poPath)).toString();
    var jsonResult = JSON.parse(result);
    expect(jsonResult).toHaveProperty("contexts");
    expect(result).toMatchSnapshot();
});
var errMessage = 'Duplicate msgid ("test ${ num2 }" and "test ${ num1 }"' +
    ' in the same context will be interpreted as the same key "test ${0}")' +
    " this potentially can lead to translation loss.";
var poPath2 = path.resolve(__dirname, "../fixtures/checkTest/same_key.po");
test("should get exception about same key for compact format", function () {
    try {
        (0, child_process_1.execSync)("ts-node src/index.ts po2json --format=compact -n ".concat(poPath2), {
            stdio: "pipe"
        });
        expect(false).toBe(true); // must fail anyway
    }
    catch (err) {
        expect(err.status).toBe(1);
        expect(err.stderr.toString()).toContain(errMessage);
    }
});
test("should NOT get exception about same key for verbose format", function () {
    var result = (0, child_process_1.spawnSync)("ts-node src/index.ts po2json --format=verbose -n ".concat(poPath2), {
        shell: true,
        encoding: "utf8"
    });
    expect(result.status).toBe(0);
    expect(result.stderr).not.toContain(errMessage);
});
