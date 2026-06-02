"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var path = require("path");
var fs = require("fs");
var child_process_1 = require("child_process");
var tmp = require("tmp");
var originalPo = "msgid \"\"\nmsgstr \"\"\n\"Content-Type: text/plain; charset=utf-8\n\"\n\"Plural-Forms: nplurals=2; plural=(n!=1);\n\"\n\n\nmsgid \"old\"\nmsgstr \"old trans\"\n\nmsgid \"obsolete\"\nmsgstr \"obsolete trans\"\n";
var srcPath = path.resolve(__dirname, "../fixtures/updateTest/test.js");
var srcPathGlob = path.resolve(__dirname, "../fixtures/updateTest/test.*");
test("test update po", function () {
    var tmpFile = tmp.fileSync();
    fs.writeFileSync(tmpFile.name, originalPo);
    (0, child_process_1.execSync)("ts-node src/index.ts update ".concat(tmpFile.name, " ").concat(srcPath));
    var result = fs.readFileSync(tmpFile.name).toString();
    expect(result).toMatchSnapshot();
    tmpFile.removeCallback();
});
test("test for plugin override", function () {
    var tmpFile = tmp.fileSync();
    fs.writeFileSync(tmpFile.name, originalPo);
    (0, child_process_1.execSync)("ts-node src/index.ts update --discover=_  ".concat(tmpFile.name, " ").concat(srcPath));
    var result = fs.readFileSync(tmpFile.name).toString();
    expect(result).toContain('msgid "discover _ test"');
    tmpFile.removeCallback();
});
test("test update with multiple discover po (plugins settings override test)", function () {
    var tmpFile = tmp.fileSync();
    fs.writeFileSync(tmpFile.name, originalPo);
    (0, child_process_1.execSync)("ts-node src/index.ts update --discover=_ --discover=gettext ".concat(tmpFile.name, " ").concat(srcPath));
    var result = fs.readFileSync(tmpFile.name).toString();
    expect(result).toContain('msgid "discover _ test"');
    tmpFile.removeCallback();
});
test("should sort the output alphabetically (apply sortByMsgid option)", function () {
    var tmpFile = tmp.fileSync();
    fs.writeFileSync(tmpFile.name, originalPo);
    (0, child_process_1.execSync)("ts-node src/index.ts update --sortByMsgid ".concat(tmpFile.name, " ").concat(srcPath));
    var result = fs.readFileSync(tmpFile.name).toString();
    expect(result).toMatchSnapshot();
    tmpFile.removeCallback();
});
var commentsTest = path.resolve(__dirname, "../fixtures/updateTest/comments.jsx");
test("should extract comments by default", function () {
    var tmpFile = tmp.fileSync();
    fs.writeFileSync(tmpFile.name, originalPo);
    (0, child_process_1.execSync)("ts-node src/index.ts update ".concat(tmpFile.name, " ").concat(commentsTest));
    var result = fs.readFileSync(tmpFile.name).toString();
    expect(result).toContain("#. translator: test comment");
    expect(result).toContain("#. translator: jsx test comment");
    tmpFile.removeCallback();
});
var contextTest = path.resolve(__dirname, "../fixtures/updateTest/context.jsx");
test("should extract from context", function () {
    var tmpFile = tmp.fileSync();
    fs.writeFileSync(tmpFile.name, originalPo);
    (0, child_process_1.execSync)("ts-node src/index.ts update ".concat(tmpFile.name, " ").concat(contextTest));
    var result = fs.readFileSync(tmpFile.name).toString();
    expect(result).toContain('msgctxt "email"');
    expect(result).toContain('msgid "context translation"');
    tmpFile.removeCallback();
});
test("should extract context consistently", function () {
    var tmpFile = tmp.fileSync();
    fs.writeFileSync(tmpFile.name, originalPo);
    (0, child_process_1.execSync)("ts-node src/index.ts update ".concat(tmpFile.name, " ").concat(contextTest));
    (0, child_process_1.execSync)("ts-node src/index.ts update ".concat(tmpFile.name, " ").concat(contextTest));
    var result = fs.readFileSync(tmpFile.name).toString();
    expect(result).toContain('msgctxt "email"');
    expect(result).toContain('msgid "context translation"');
    tmpFile.removeCallback();
});
var hoistingTest = path.resolve(__dirname, "../fixtures/updateTest/hoisting.js");
test("should not transpile const to vars (avoid scope hoisting)", function () {
    var tmpFile = tmp.fileSync();
    fs.writeFileSync(tmpFile.name, originalPo);
    (0, child_process_1.execSync)("ts-node src/index.ts update ".concat(tmpFile.name, " ").concat(hoistingTest));
    var result = fs.readFileSync(tmpFile.name).toString();
    expect(result).toContain('msgid "test ${ days }"');
    tmpFile.removeCallback();
});
var poPath2 = path.resolve(__dirname, "../fixtures/checkTest/same_key_update.po");
var checkSameKey = path.resolve(__dirname, "../fixtures/checkTest/check-same-key.js");
var errMessage = 'Duplicate msgid ("test ${ num2 }" and "test ${ num1 }"' +
    ' in the same context will be interpreted as the same key "test ${0}")' +
    " this potentially can lead to translation loss.";
test("Should get exception about same key", function () {
    try {
        (0, child_process_1.execSync)("ts-node src/index.ts update ".concat(poPath2, " ").concat(checkSameKey), {
            stdio: "pipe"
        });
        expect(false).toBe(true); // must fail anyway
    }
    catch (err) {
        expect(err.status).toBe(1);
        expect(err.stderr.toString()).toContain(errMessage);
    }
});
var reactCompilerTest = path.resolve(__dirname, "../fixtures/updateReactCompilerTest/index.tsx");
test("should transpile with react compiler enabled", function () {
    var tmpFile = tmp.fileSync();
    fs.writeFileSync(tmpFile.name, originalPo);
    (0, child_process_1.execSync)("ts-node src/index.ts update --lang ru ".concat(tmpFile.name, " ").concat(reactCompilerTest));
    var result = fs.readFileSync(tmpFile.name).toString();
    expect(result).toContain('msgid_plural "месяца"');
    tmpFile.removeCallback();
});
test("should apply useProjectBabelrc opt and fail with react compiler", function () {
    var tmpFile = tmp.fileSync();
    fs.writeFileSync(tmpFile.name, originalPo);
    try {
        (0, child_process_1.execSync)("ts-node src/index.ts update --useProjectBabelrc --lang ru ".concat(tmpFile.name, " ").concat(reactCompilerTest), { stdio: "pipe" });
        expect(false).toBe(true); // must fail anyway
    }
    catch (err) {
        expect(err.status).toBe(1);
    }
    finally {
        tmpFile.removeCallback();
    }
});
test("test update po with glob", function () {
    var tmpFile = tmp.fileSync();
    fs.writeFileSync(tmpFile.name, originalPo);
    (0, child_process_1.execSync)("ts-node src/index.ts update ".concat(tmpFile.name, " ").concat(srcPathGlob));
    var result = fs.readFileSync(tmpFile.name).toString();
    expect(result).toMatchSnapshot();
    tmpFile.removeCallback();
});
