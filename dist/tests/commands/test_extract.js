"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// import '../fixtures/declarations';
var path = require("path");
var fs = require("fs");
var child_process_1 = require("child_process");
var potPath = path.resolve(__dirname, "../../dist/translation.pot");
var baseTestPath = path.resolve(__dirname, "../fixtures/baseTest");
var baseTestPathGlob = path.resolve(__dirname, "../fixtures/baseTest/**");
var sortByMsgidPath = path.resolve(__dirname, "../fixtures/sortByMsgidTest");
var ukTestPath = path.resolve(__dirname, "../fixtures/ukLocaleTest");
var jsxPath = path.resolve(__dirname, "../fixtures/testJSXParse.jsx");
var decoratorPath = path.resolve(__dirname, "../fixtures/testDecoratorParse.js");
var vuePath = path.resolve(__dirname, "../fixtures/vueTest/testVueParse.vue");
var vuePath2 = path.resolve(__dirname, "../fixtures/vueTest/testVueWithTagInScript.vue");
var sveltePath = path.resolve(__dirname, "../fixtures/testSvelteParse.svelte");
var globalFn = path.resolve(__dirname, "../fixtures/globalFunc.js");
var tsPath = path.resolve(__dirname, "../fixtures/tSParse.ts");
var tsChaning = path.resolve(__dirname, "../fixtures/tsOptionalChaning.ts");
var tsConstEnum = path.resolve(__dirname, "../fixtures/tsConstEnum.ts");
var tsDeclare = path.resolve(__dirname, "../fixtures/tsDeclare.ts");
var tsCoalescing = path.resolve(__dirname, "../fixtures/tsNullishCoalescing.ts");
var tsxPath = path.resolve(__dirname, "../fixtures/tSXParse.tsx");
function cleanup() {
    fs.unlinkSync(potPath);
}
afterEach(function () {
    cleanup();
});
test("extract base case", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract -o ".concat(potPath, " ").concat(baseTestPath));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toMatchSnapshot();
});
test("extract from jsx", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract -o ".concat(potPath, " ").concat(jsxPath));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toMatchSnapshot();
});
test("extract with decorator", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract -o ".concat(potPath, " ").concat(decoratorPath));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toMatchSnapshot();
});
test("extract from vue", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract -o ".concat(potPath, " ").concat(vuePath));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toMatchSnapshot();
});
test("extract from vue with tag inside the script", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract -o ".concat(potPath, " ").concat(vuePath2));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toMatchSnapshot();
});
test("extract from svelte", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract -o ".concat(potPath, " ").concat(sveltePath));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toMatchSnapshot();
});
test("extract from ts", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract -o ".concat(potPath, " ").concat(tsPath));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toMatchSnapshot();
});
test("extract from tsx", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract -o ".concat(potPath, " ").concat(tsxPath));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toMatchSnapshot();
});
test("extract from js with another default locale", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract -l uk -o ".concat(potPath, " ").concat(ukTestPath));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toMatchSnapshot();
});
test("should override babel plugin settings", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract --discover=_ -o ".concat(potPath, " ").concat(globalFn));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toContain('msgid "test _"');
});
test("should extract with numberedExpressions", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract --numberedExpressions -o ".concat(potPath, " ").concat(baseTestPath));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toContain("test translation 2 ${ 0 }");
});
test("should extract with extract.location", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract --extractLocation=never -o ".concat(potPath, " ").concat(baseTestPath));
    var result = fs.readFileSync(potPath).toString();
    expect(result).not.toContain("#: tests/fixtures/baseTest");
});
test("should extract in the alphabetical order (sortByMsgid)", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract --sortByMsgid -o ".concat(potPath, " ").concat(sortByMsgidPath));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toMatchSnapshot();
});
test("extract from ts", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract -o ".concat(potPath, " ").concat(tsChaning));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toMatchSnapshot();
});
test("extract from ts", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract -o ".concat(potPath, " ").concat(tsCoalescing));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toMatchSnapshot();
});
test("extract from ts with const enum", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract -o ".concat(potPath, " ").concat(tsConstEnum));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toMatchSnapshot();
});
test("extract from ts with declare", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract -o ".concat(potPath, " ").concat(tsDeclare));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toMatchSnapshot();
});
test("extract from glob source with filter", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract -o ".concat(potPath, " ").concat(baseTestPathGlob, " -i **/test1.js"));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toMatchSnapshot();
});
test("extract from glob source with filter (ignore all)", function () {
    (0, child_process_1.execSync)("ts-node src/index.ts extract -o ".concat(potPath, " ").concat(baseTestPathGlob, " -i **/*.js"));
    var result = fs.readFileSync(potPath).toString();
    expect(result).toMatchSnapshot();
});
