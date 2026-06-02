"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var utils_1 = require("../../src/lib/utils");
var path = require("path");
describe("convert2Compact", function () {
    test("should strip headers except of plural-forms and language", function () {
        var verbose = {
            headers: {
                "plural-forms": "nplurals=2; plural=(n!=1);\n",
                other: "header",
                language: "en"
            },
            translations: {
                "": {}
            }
        };
        var result = (0, utils_1.convert2Compact)(verbose);
        expect(result.headers).not.toHaveProperty("other");
        expect(result.headers).toHaveProperty("plural-forms", "nplurals=2; plural=(n!=1);\n");
        expect(result.headers).toHaveProperty("language", "en");
    });
    test("should omit the empty string translation", function () {
        var verbose = {
            headers: {
                "plural-forms": "nplurals=2; plural=(n!=1);\n",
                other: "header"
            },
            translations: {
                "": {
                    "": {
                        msgid: "",
                        msgstr: [
                            "Content-Type: text/plain; charset=UTF-8\nContent-Transfer-Encoding: 8bit\nProject-Id-Version: protonmail\nPlural-Forms: nplurals=2; plural=(n != 1);\nX-Generator: crowdin.com\nX-Crowdin-Project: protonmail\nX-Crowdin-Language: pt-BR\nX-Crowdin-File: ProtonMail Web Application.pot\nLast-Translator: PMtranslator\nLanguage-Team: Portuguese, Brazilian\nLanguage: pt_BR\nPO-Revision-Date: 2019-04-17 08:44\n"
                        ]
                    }
                }
            }
        };
        var result = (0, utils_1.convert2Compact)(verbose);
        expect(result.contexts[""]).not.toHaveProperty("");
    });
    test("should transform poEntry", function () {
        var verbose = {
            headers: {
                "plural-forms": "nplurals=2; plural=(n!=1);\n",
                other: "header"
            },
            translations: {
                "": {
                    test: {
                        msgid: "test",
                        msgstr: ["test [translation]"]
                    }
                }
            }
        };
        var result = (0, utils_1.convert2Compact)(verbose);
        expect(result.contexts[""]).toHaveProperty("test", [
            "test [translation]"
        ]);
    });
    test("should apply all contexts", function () {
        var verbose = {
            headers: {
                "plural-forms": "nplurals=2; plural=(n!=1);\n",
                other: "header"
            },
            translations: {
                "": {
                    test: {
                        msgid: "test",
                        msgstr: ["test [translation]"]
                    }
                },
                ctx: {
                    "ctx test": {
                        msgid: "ctx test",
                        msgstr: ["ctx test [translation]"]
                    }
                }
            }
        };
        var result = (0, utils_1.convert2Compact)(verbose);
        expect(result.contexts[""]).toHaveProperty("test", [
            "test [translation]"
        ]);
        expect(result.contexts["ctx"]).toHaveProperty("ctx test", [
            "ctx test [translation]"
        ]);
    });
    test("should remove untranslated and fuzzy", function () {
        var verbose = {
            headers: {
                "plural-forms": "nplurals=2; plural=(n!=1);\n",
                other: "header"
            },
            translations: {
                "": {
                    untranslated: {
                        msgid: "test",
                        msgstr: []
                    },
                    fuzzy: {
                        msgid: "test",
                        msgstr: [],
                        comments: {
                            flag: "fuzzy"
                        }
                    },
                    test: {
                        msgid: "test",
                        msgstr: ["test [translation]"]
                    }
                }
            }
        };
        var result = (0, utils_1.convert2Compact)(verbose);
        expect(result.contexts[""]).toHaveProperty("test");
        expect(result.contexts[""]).not.toHaveProperty("untranslated");
        expect(result.contexts[""]).not.toHaveProperty("fuzzy");
    });
});
describe("resolvePaths", function () {
    test("should resolve file paths when non-glob sources are used", function () {
        var src1 = path.resolve(__dirname, "../fixtures/utilsTest/subfolder-1");
        var src2 = path.resolve(__dirname, "../fixtures/utilsTest/subfolder-2");
        var paths = (0, utils_1.resolvePaths)([src1, src2]);
        expect(paths.sort()).toEqual([
            path.resolve(__dirname, "../fixtures/utilsTest/subfolder-1/a.ts"),
            path.resolve(__dirname, "../fixtures/utilsTest/subfolder-1/b.js"),
            path.resolve(__dirname, "../fixtures/utilsTest/subfolder-2/a.ts"),
            path.resolve(__dirname, "../fixtures/utilsTest/subfolder-2/b.js")
        ]);
    });
    test("should resolve file paths when non-glob sources and ignores are used", function () {
        var src1 = path.resolve(__dirname, "../fixtures/utilsTest/subfolder-1");
        var src2 = path.resolve(__dirname, "../fixtures/utilsTest/subfolder-2");
        var ignore1 = src1;
        var paths = (0, utils_1.resolvePaths)([src1, src2], ignore1);
        expect(paths.sort()).toEqual([
            path.resolve(__dirname, "../fixtures/utilsTest/subfolder-2/a.ts"),
            path.resolve(__dirname, "../fixtures/utilsTest/subfolder-2/b.js")
        ]);
    });
    test("should resolve file paths when glob sources are used", function () {
        var src1 = path.resolve(__dirname, "../fixtures/utilsTest/subfolder-1/**");
        var src2 = path.resolve(__dirname, "../fixtures/utilsTest/subfolder-2/**");
        var paths = (0, utils_1.resolvePaths)([src1, src2]);
        expect(paths.sort()).toEqual([
            path.resolve(__dirname, "../fixtures/utilsTest/subfolder-1/a.ts"),
            path.resolve(__dirname, "../fixtures/utilsTest/subfolder-1/b.js"),
            path.resolve(__dirname, "../fixtures/utilsTest/subfolder-2/a.ts"),
            path.resolve(__dirname, "../fixtures/utilsTest/subfolder-2/b.js")
        ]);
    });
    test("should resolve file paths when glob sources and ignores are used", function () {
        var src1 = path.resolve(__dirname, "../fixtures/utilsTest/subfolder-1/**");
        var ignore1 = path.resolve(__dirname, "../fixtures/utilsTest/**/*.ts");
        var paths = (0, utils_1.resolvePaths)([src1], [ignore1]);
        expect(paths.sort()).toEqual([
            path.resolve(__dirname, "../fixtures/utilsTest/subfolder-1/b.js")
        ]);
    });
    test("should resolve file paths when mixin regular and glob paths in source and ignores", function () {
        var srcGlob1 = path.resolve(__dirname, "../fixtures/utilsTest/**"); // glob
        var srcGlob2 = path.resolve(__dirname, "../fixtures/utilsTest/subfolder-1/**" // glob
        );
        var srcRegular = path.resolve(__dirname, "../fixtures/utilsTest/subfolder-2/a.ts" // non-glob
        );
        var ignoreGlob = path.resolve(__dirname, "../fixtures/utilsTest/subfolder-1" // non-glob
        );
        var ignoreRegular = path.resolve(__dirname, "../fixtures/utilsTest/**/*.js" // glob
        );
        var paths = (0, utils_1.resolvePaths)([srcGlob1, srcGlob2, srcRegular], [ignoreRegular, ignoreGlob]);
        expect(paths.sort()).toEqual([
            path.resolve(__dirname, "../fixtures/utilsTest/root.ts"),
            path.resolve(__dirname, "../fixtures/utilsTest/subfolder-2/a.ts")
        ]);
    });
});
