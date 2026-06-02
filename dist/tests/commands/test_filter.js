"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var path = require("path");
var child_process_1 = require("child_process");
var poPath = path.resolve(__dirname, "../fixtures/filterTest/filter.po");
test("filter out fuzzy entries", function () {
    var result = (0, child_process_1.execSync)("ts-node src/index.ts filter --nf ".concat(poPath)).toString();
    expect(result).not.toContain("#, fuzzy");
});
test("filter only fuzzy entries", function () {
    var result = (0, child_process_1.execSync)("ts-node src/index.ts filter -f ".concat(poPath)).toString();
    expect(result).toContain("#, fuzzy");
    expect(result).not.toContain("not_fuzzy");
});
test("filter only translated entries", function () {
    var result = (0, child_process_1.execSync)("ts-node src/index.ts filter -t ".concat(poPath)).toString();
    expect(result).toContain("translated");
    expect(result).not.toContain("not_translated");
});
test("filter only not translated entries", function () {
    var result = (0, child_process_1.execSync)("ts-node src/index.ts filter --nt ".concat(poPath)).toString();
    expect(result).not.toContain("test_translated");
    expect(result).toContain("test_not_translated");
});
test("filter by reference regexp", function () {
    var result = (0, child_process_1.execSync)("ts-node src/index.ts filter ".concat(poPath, " -r check")).toString();
    expect(result).not.toContain("no_ref");
    expect(result).not.toContain("wrong_ref");
    expect(result).toContain("test_fuzzy_ref_check");
});
