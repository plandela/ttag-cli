"use strict";
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultPresets = exports.defaultPlugins = void 0;
exports.makeBabelConf = makeBabelConf;
require("./declarations");
// presets
var presetEnv = require("@babel/preset-env");
var presetReact = require("@babel/preset-react");
var presetTS = require("@babel/preset-typescript");
var presetFlow = require("@babel/preset-flow");
// plugins
var exportDefaultFromPlugin = require("@babel/plugin-proposal-export-default-from");
var babelTtagPlugin = require("babel-plugin-ttag");
var babelPluginDecorators = require("@babel/plugin-proposal-decorators");
exports.defaultPlugins = [
    [babelPluginDecorators, { version: "2023-11" }],
    exportDefaultFromPlugin,
];
exports.defaultPresets = [
    presetFlow,
    [presetEnv, { loose: true, targets: "node 6.5" }],
    presetReact,
    [presetTS, { allowDeclareFields: true }],
];
function makeBabelConf(ttagOpts, cliOpts) {
    return {
        babelrc: Boolean(cliOpts.useProjectBabelrc),
        configFile: Boolean(cliOpts.useProjectBabelrc) ? undefined : false,
        presets: __spreadArray([], __read(exports.defaultPresets), false),
        plugins: __spreadArray(__spreadArray([], __read(exports.defaultPlugins), false), [[babelTtagPlugin, ttagOpts]], false)
    };
}
