"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = translate;
var browser_1 = require("../lib/browser");
var Application = require("koa");
var Router = require("koa-router");
var koa_body_1 = require("koa-body");
var fs = require("fs");
function editor(ctx) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            ctx.body = "\n    <!doctype html>\n    <html lang=\"en\">\n    <head>\n        <meta charset=\"utf-8\">\n        <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, shrink-to-fit=no\">\n        <meta name=\"theme-color\" content=\"#000000\">\n        <link rel=\"manifest\" href=\"https://unpkg.com/c-3po-editor/public/manifest.json\">\n        <link rel=\"shortcut icon\" href=\"https://unpkg.com/c-3po-editor/public/favicon.ico\">\n        <title>C-3po editor</title>\n    </head>\n    <body>\n        <noscript>\n        You need to enable JavaScript to run this app.\n        </noscript>\n        <div id=\"root\"></div>\n    <script type=text/javascript>\n        window.C3POEDITOR = {\n            source: 'local',\n            load: fetch('/open').then((response) => response.text()),\n            save: function(content){\n                fetch('/save', {\n                    method: 'POST',\n                    headers: {\n                        'Content-Type': 'text/plain',\n                        'Content-Length': content.length.toString(),\n                    },\n                    body: content\n                });\n            }\n        }\n    </script>\n    <script type=\"text/javascript\" src=\"https://unpkg.com/c-3po-editor\"></script></body>\n    </html>";
            return [2 /*return*/];
        });
    });
}
function translate(path) {
    /* define open/save handlers here to capture that path */
    function open(ctx) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                ctx.set("Content-Type", "text/plain");
                ctx.body = fs.readFileSync(path).toString();
                return [2 /*return*/];
            });
        });
    }
    function save(ctx) {
        return __awaiter(this, void 0, void 0, function () {
            var translatedData;
            return __generator(this, function (_a) {
                translatedData = String(ctx.request.body || "");
                fs.writeFileSync(path, translatedData);
                ctx.body = "ok";
                ctx.status = 200;
                return [2 /*return*/];
            });
        });
    }
    var app = new Application();
    var router = new Router();
    router
        .get("/", editor)
        .get("/open", open)
        //debug static serve
        .get("/bundle.js", function (ctx) { return (ctx.body = fs.readFileSync("bundle.js")); })
        .post("/save", save);
    app.use((0, koa_body_1.koaBody)());
    app.use(router.routes());
    app.listen(3000);
    (0, browser_1.default)("http://127.0.0.1:3000/");
}
