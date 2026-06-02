"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var path = require("path");
var child_process_1 = require("child_process");
var poPath = path.resolve(__dirname, "../fixtures/checkTest/check.po");
var poPath2 = path.resolve(__dirname, "../fixtures/checkTest/same_key.po");
var checkPass = path.resolve(__dirname, "../fixtures/checkTest/check-trans-exist.js");
var checkNotPass = path.resolve(__dirname, "../fixtures/checkTest/check-trans-not-exist.js");
var checkNotPassGlob = path.resolve(__dirname, "../fixtures/**/check-trans-not-exist.js");
var checkInvalidFormat = path.resolve(__dirname, "../fixtures/checkTest/check-trans-invalid-format.js");
var checkInvalidFormatDiscover = path.resolve(__dirname, "../fixtures/checkTest/check-invalid-format-discover.js");
var checkSameKey = path.resolve(__dirname, "../fixtures/checkTest/check-same-key.js");
var checkPassGlob = path.resolve(__dirname, "../fixtures/**/check-trans-exist.js");
test("check when all string are translated", function () {
    var result = (0, child_process_1.execSync)("ts-node src/index.ts check ".concat(poPath, " ").concat(checkPass));
    expect(result.toString()).toMatchSnapshot();
});
test("check when some translation is missing", function () {
    try {
        (0, child_process_1.execSync)("ts-node src/index.ts check ".concat(poPath, " ").concat(checkNotPass), {
            stdio: "pipe"
        });
        expect(false).toBe(true); // must fail anyway
    }
    catch (err) {
        expect(err.status).toBe(1);
        expect(err.stderr.toString()).toContain("Translation 'test not test' is not found");
        expect(err.stderr.toString()).toContain("[ttag] has found 1 untranslated string(s)");
    }
});
test("should ignore when some translation is missing", function () {
    try {
        (0, child_process_1.execSync)("ts-node src/index.ts check  --skip=translation ".concat(poPath, " ").concat(checkNotPass), { stdio: "pipe" });
        expect(true).toBe(true); // Shouldn't fail
    }
    catch (err) {
        expect(err.status).not.toBe(1);
    }
});
test("validation for translations fromat", function () {
    try {
        (0, child_process_1.execSync)("ts-node src/index.ts check ".concat(poPath, " ").concat(checkInvalidFormat), {
            stdio: "pipe"
        });
        expect(false).toBe(true); // must fail anyway
    }
    catch (err) {
        expect(err.status).toBe(1);
        expect(err.stderr.toString()).toContain("Can not translate '${name}'");
    }
});
test("plugin settings override test", function () {
    try {
        (0, child_process_1.execSync)("ts-node src/index.ts check --discover=_ ".concat(poPath, " ").concat(checkInvalidFormatDiscover), { stdio: "pipe" });
        expect(false).toBe(true); // must fail anyway
    }
    catch (err) {
        expect(err.status).toBe(1);
        expect(err.stderr.toString()).toContain("You can not use Identifier 'name' as an argument to gettext");
    }
});
var errMessage = 'Duplicate msgid ("test ${ num2 }" and "test ${ num1 }"' +
    ' in the same context will be interpreted as the same key "test ${0}")' +
    " this potentially can lead to translation loss.";
test("check same key", function () {
    try {
        (0, child_process_1.execSync)("ts-node src/index.ts check ".concat(poPath2, " ").concat(checkSameKey), {
            stdio: "pipe"
        });
        expect(false).toBe(true); // must fail anyway
    }
    catch (err) {
        expect(err.status).toBe(1);
        expect(err.stderr.toString()).toContain(errMessage);
    }
});
test("check from glob source", function () {
    var result = (0, child_process_1.execSync)("ts-node src/index.ts check ".concat(poPath, " ").concat(checkPassGlob));
    expect(result.toString()).toMatchSnapshot();
});
test("check from glob source with ignore", function () {
    // this check should normally fail, the ignore makes it pass
    var result = (0, child_process_1.execSync)("ts-node src/index.ts check ".concat(poPath, " ").concat(checkNotPassGlob, " --ignore ").concat(checkNotPassGlob));
    expect(result.toString()).toMatchSnapshot();
});
