/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/getUrl.js */ \"./node_modules/css-loader/dist/runtime/getUrl.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__);\n// Imports\n\n\n\nvar ___CSS_LOADER_URL_IMPORT_0___ = new URL(/* asset import */ __webpack_require__(/*! ./font/myfont.ttf */ \"./src/font/myfont.ttf\"), __webpack_require__.b);\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\nvar ___CSS_LOADER_URL_REPLACEMENT_0___ = _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_0___);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `:root {\n    --border: #dda256;\n    --cardBG: #f3e6d5;\n    --textColor: #9b2335;\n    --mainBg: #800020;\n}\n\n@font-face {\n    font-family: \"myfont\";\n    src: url(${___CSS_LOADER_URL_REPLACEMENT_0___}) format(\"truetype\");\n    font-weight: normal;\n    font-style: normal;\n}\n\nhtml{\n    scrollbar-width: none;\n\n}\n\nbody {\n    justify-content: center;\n    align-items: center;\n    height: 100vh;\n    box-sizing: border-box;\n    margin: 0;\n    background-color: var(--mainBg);\n    color: var(--textColor);\n    display: grid;\n    grid-template-columns: repeat(5, 1fr);\n    grid-template-rows: repeat(3, 1fr);\n}\n\n.card {\n    width: 450px;\n    height: 510px;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    background-color: var(--cardBG);\n    border-radius: 10px;\n    border: 5px solid var(--border);\n    grid-column: 3;\n    grid-row: 1 / 4;\n    transition: all 0.6s ease;\n    justify-content: center;\n    scrollbar-width: none;\n\n}\n\n\n.Bigcard {\n    padding: 12px;\n    text-wrap: wrap;\n    white-space: pre-wrap;\n    overflow-y: auto;\n    justify-content: flex-start;\n    box-sizing: border-box\n}\n\n.Bigcard p {\n    font-family: \"MyFont\";\n}\n\n.yinyang {\n    width: 220px;\n    height: 140px;\n    grid-column: 1;\n    grid-row: 2;\n    display: grid;\n    transform-origin: 140px 80px;\n    animation: spin 4s linear infinite;\n}\n\n.myPart {\n    max-height: 140px;\n    grid-area: 1 / 1;\n    transform: translateX(97px);\n}\n\n.herPart {\n    max-height: 135px;\n    grid-area: 1 / 2;\n    transform: rotate(-40deg);\n}\n\n.para {\n    font-family: \"Roboto\", sans-serif;\n    font-size: 20px;\n    font-weight: bold;\n    margin-bottom: 20px;\n    color: var(--textColor);\n}\n\n.shackle {\n    width: 100px;\n    height: 100px;\n    border: 10px solid silver;\n    border-radius: 100% 100% 0px 0px;\n    border-bottom: none;\n    margin: -5px;\n}\n\n.lock {\n    width: 170px;\n    height: 135px;\n    display: flex;\n    background-color: black;\n    color: white;\n    justify-content: space-evenly;\n    align-items: end;\n    padding-bottom: 5px;\n    border-radius: 10px;\n}\n\n.padBtn{\n    width: 20px;\n    height: 20px;\n    align-self: end;\n    order: 6;\n}\n\n.wheel {\n    color: black;\n    background-color: gainsboro;\n    padding: 6px;\n    display: flex;\n    justify-content: center;\n    flex-direction: column;\n    height: 55px;\n}\n\n.numWheel {\n    font-family: \"IBM Plex Mono\", monospace;\n}\n.present {\n    max-width: 220px;\n    grid-column: 4 / 6;\n    grid-row: 2;\n    animation: shake 0.4s infinite;\n    justify-self: center;\n}\n\n#heartContainer {\n    position: fixed;\n    inset: 0;\n    pointer-events: none;\n}\n\n.love {\n    position: absolute;\n    color: var(--cardBG);\n    transform-origin: center;\n    white-space: nowrap;\n    font-size: 1.4rem;\n    transform: rotate(-30deg);\n    text-shadow: 0 0 10px #ffffff6d;\n    font-family: \"roboto\";\n}\n\n.gone {\n    transform: translate(-210px, 100px);\n    opacity: 0;\n    pointer-events: none;\n}\n\n.wait {\n    opacity: 0;\n    transform: scale(0.9);\n    pointer-events: none;\n}\n\n.light {\n    position: absolute;\n    max-width: 180px;\n    transform: rotate(-35deg);\n    bottom: 80%;\n    right: -20%;\n}\n\n.frog {\n    position: absolute;\n    top: -11%;\n    left: -7%;\n    max-width: 160px;\n}\n\n.pods{\n    max-width: 50px;\n    grid-column: 2;\n    grid-row: 3;\n}\n\nform {\n    display: flex;\n    flex-direction: column;\n}\n\nlabel {\n    font-family: \"roboto\";\n    font-size: 1.1rem;\n    margin-bottom: 20px;\n    align-items: center;\n    justify-content: center;\n}\n\ninput {\n    background-color: var(--cardBG);\n    border: 1px solid var(--textColor);\n    border-radius: 5px;\n    color: var(--textColor);\n}\n\ninput:focus {\n    outline: none;\n}\n\n.formBtn {\n    width: 150px;\n    align-self: center;\n    background-color: var(--border);\n    border-radius: 3px;\n    border: 1px solid var(--mainBg);\n}\n\n.formBtn:hover {\n    background-color: #ffc36b;\n}\n\n.raspb {\n    max-width: 250px;\n    transform: rotate(-90deg);\n    grid-column: 5;\n    grid-row: 3;\n}\n\n@keyframes spin {\n    0% {\n        transform: rotate(0deg);\n    }\n    100% {\n        transform: rotate(360deg);\n    }\n}\n\n@keyframes shake {\n    0% {\n        transform: rotate(0deg);\n    }\n    25% {\n        transform: rotate(3deg);\n    }\n    50% {\n        transform: rotate(0deg);\n    }\n    75% {\n        transform: rotate(-3deg);\n    }\n    100% {\n        transform: rotate(0deg);\n    }\n}\n\n.firstCard{\n    position: relative;\n    align-self: center;\n}\n`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://for-my-sweetie/./src/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k \u003c this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k \u003c modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://for-my-sweetie/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/getUrl.js"
/*!********************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/getUrl.js ***!
  \********************************************************/
(module) {

eval("{\n\nmodule.exports = function (url, options) {\n  if (!options) {\n    options = {};\n  }\n  if (!url) {\n    return url;\n  }\n  url = String(url.__esModule ? url.default : url);\n\n  // If url is already wrapped in quotes, remove them\n  if (/^['\"].*['\"]$/.test(url)) {\n    url = url.slice(1, -1);\n  }\n  if (options.hash) {\n    url += options.hash;\n  }\n\n  // Should url be wrapped?\n  // See https://drafts.csswg.org/css-values-3/#urls\n  if (/[\"'() \\t\\n]|(%20)/.test(url) || options.needQuotes) {\n    return \"\\\"\".concat(url.replace(/\"/g, '\\\\\"').replace(/\\n/g, \"\\\\n\"), \"\\\"\");\n  }\n  return url;\n};\n\n//# sourceURL=webpack://for-my-sweetie/./node_modules/css-loader/dist/runtime/getUrl.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://for-my-sweetie/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/styles.css"
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://for-my-sweetie/./src/styles.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i \u003c stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i \u003c list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i \u003c lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i \u003c lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://for-my-sweetie/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://for-my-sweetie/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://for-my-sweetie/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://for-my-sweetie/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://for-my-sweetie/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://for-my-sweetie/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/cards.js"
/*!**********************!*\
  !*** ./src/cards.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   CutiestCardEver: () => (/* binding */ CutiestCardEver),\n/* harmony export */   lastCard: () => (/* binding */ lastCard)\n/* harmony export */ });\n/* harmony import */ var _decorations_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./decorations.js */ \"./src/decorations.js\");\n\n\nfunction CutiestCardEver(lockCard) {\n\n  const card = document.createElement(\"div\");\n  card.classList.add(\"card\");\n  card.classList.add(\"Bigcard\");\n  card.classList.add(\"wait\");\n  document.body.appendChild(card);\n  const p = document.createElement(\"p\");\n  p.textContent = `\n    За эти девять месяцев ты меня изменила в лучшую сторону. Если честно, я бы никогда не поверил что могу любить кого-то, так сильно как люблю тебя. Уже больше чем полгода вместо всякого негатива, на уме только ты. Такой кайф на самом деле полдня ожидать твое \"Доброе утро\".\n\n        Я так тебя сильно люблю,что мне просто не хватит памяти на ноуте выписать все в текстовом формате, и в принципе, такое сложно словами передать.\n\n        Я восхищаюсь тобой: твоя доброта и открытость - это что-то неописуемое. Меня поражает твоя любовь ко мне, учитывая то, сколько лет я вел себя как тварь последняя.\n\n        В Апреле этого года, я думал, мне не нужны не то что отношения, даже отношения,к тому же я был уверен, что никогда не найду того человека который меня будет любить. Я бы никогда не подумал что ты меня будешь любить так сильно...\n\n        Реально на бумаге слова передать сложно, вот бы мы уже встретились, и я тебя хорошо расцелую\n\n        В новом году ты сдашь все экзамены и добьешься своей цели!\n    `;\n  const p1 = document.createElement(\"p\");\n  p1.textContent = \"Я так сильно по тебе скучаю...\";\n  p.classList.add(\"para\");\n  p1.classList.add(\"para\");\n  card.appendChild(p);\n  card.appendChild(p1);\n  card.addEventListener(\"click\", () => {\n    card.classList.add(\"gone\");\n    lockCard.classList.remove(\"wait\");\n  });\n\n  card.style.width = \"535px\";\n  card.style.height = \"80vh\";\n  return card;\n}\n\nfunction lastCard(cutiestCard) {\n\n  const card = document.createElement(\"div\");\n  card.classList.add(\"card\");\n  card.classList.add(\"firstCard\");\n  document.body.appendChild(card);\n  card.appendChild(_decorations_js__WEBPACK_IMPORTED_MODULE_0__.whiteFrog);\n  card.appendChild(_decorations_js__WEBPACK_IMPORTED_MODULE_0__.light);\n  const form = document.createElement(\"form\");\n  const btn = document.createElement(\"button\");\n  btn.type = \"submit\";\n  btn.classList.add(\"formBtn\")\n  btn.textContent = \" след. страница\";\n  const label = document.createElement(\"label\");\n  label.htmlFor = \"text\";\n  label.textContent = \"ты знаешь что сюд6 написать)\";\n  const input = document.createElement(\"input\");\n  input.type = \"text\";\n  input.id = \"text\";\n  const pa = document.createElement(\"p\");\n  const para = document.createElement(\"p\");\n  para.textContent = `синхрофазатрон`;\n  para.style.color = \"#faddb7\";\n  form.append(label, input, pa, btn);\n  card.append(form, para);\n\n  const correctAnswer = [\n    \"лгзпкиоъвимкиз\",\n    \"чоуыцфъёнфшцфу\",\n    \"мы\",\n    \"муж и жена\",\n    \"мояшкин\",\n    \"твояшкин\",\n    \"мояшкина\",\n    \"твояшкина\",\n    \"муж\",\n    \"жена\",\n    \"любовь\",\n    \"я тебя люблю\",\n    \"любимый\",\n    \"любимая\",\n  ];\n\n  const youGotItWrongAgain = [\n    \"Ну Аминочка...\",\n    \"сложно да?\",\n    \"арюююю\",\n    \"две минуты на загадку потратил\",\n    \"люблю тебя\",\n    \"лошарик\",\n    \"лошпед\",\n    \"ахахахахахах\",\n    \"баляяяя\",\n  ];\n\n  form.addEventListener(\"submit\", function (event) {\n    event.preventDefault();\n\n    const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];\n    const userAnswer = input.value.trim().toLowerCase();\n\n    if (correctAnswer.includes(userAnswer)) {\n      card.classList.add(\"gone\");\n      cutiestCard.classList.remove(\"wait\");\n    } else {\n      pa.textContent = getRandomItem(youGotItWrongAgain);\n    }\n  });\n\n  return card;\n}\n\n\n//# sourceURL=webpack://for-my-sweetie/./src/cards.js?\n}");

/***/ },

/***/ "./src/decorations.js"
/*!****************************!*\
  !*** ./src/decorations.js ***!
  \****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   light: () => (/* binding */ light),\n/* harmony export */   whiteFrog: () => (/* binding */ whiteFrog)\n/* harmony export */ });\n/* harmony import */ var _img_Amina_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./img/Amina.png */ \"./src/img/Amina.png\");\n/* harmony import */ var _img_Dom_png__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./img/Dom.png */ \"./src/img/Dom.png\");\n/* harmony import */ var _img_bic_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./img/bic.png */ \"./src/img/bic.png\");\n/* harmony import */ var _img_frog_png__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./img/frog.png */ \"./src/img/frog.png\");\n/* harmony import */ var _img_raspberry_png__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./img/raspberry.png */ \"./src/img/raspberry.png\");\n/* harmony import */ var _img_airpods_png__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./img/airpods.png */ \"./src/img/airpods.png\");\n\n\n\n\n\n\n\nconst myPend = document.createElement(\"img\");\nmyPend.src = _img_Dom_png__WEBPACK_IMPORTED_MODULE_1__;\nmyPend.classList.add(\"pendant\");\nmyPend.classList.add(\"myPart\");\n\nconst herPend = document.createElement(\"img\");\nherPend.src = _img_Amina_png__WEBPACK_IMPORTED_MODULE_0__;\nherPend.classList.add(\"pendant\");\nherPend.classList.add(\"herPart\");\n\nconst light = document.createElement(\"img\");\nlight.src = _img_bic_png__WEBPACK_IMPORTED_MODULE_2__;\nlight.classList.add(\"light\");\n\nconst whiteFrog = document.createElement(\"img\");\nwhiteFrog.src = _img_frog_png__WEBPACK_IMPORTED_MODULE_3__;\nwhiteFrog.classList.add(\"frog\");\n\nconst maxJackBerry = document.createElement(\"img\");\nmaxJackBerry.src = _img_raspberry_png__WEBPACK_IMPORTED_MODULE_4__;\nmaxJackBerry.classList.add(\"raspb\");\n\nconst yingAndYang = document.createElement(\"div\");\nyingAndYang.classList.add(\"yinyang\");\nyingAndYang.append(myPend, herPend);\n\nconst pods = document.createElement(\"img\");\npods.src = _img_airpods_png__WEBPACK_IMPORTED_MODULE_5__;\npods.classList.add(\"pods\");\n\ndocument.body.appendChild(pods);\ndocument.body.appendChild(maxJackBerry);\ndocument.body.appendChild(yingAndYang);\n\n\n//# sourceURL=webpack://for-my-sweetie/./src/decorations.js?\n}");

/***/ },

/***/ "./src/heart.js"
/*!**********************!*\
  !*** ./src/heart.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _img_noFilter_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./img/noFilter.png */ \"./src/img/noFilter.png\");\n\n\nconst img = document.createElement(\"img\");\nimg.src = _img_noFilter_png__WEBPACK_IMPORTED_MODULE_0__;\nimg.alt = \"\";\nimg.classList.add(\"present\");\ndocument.body.appendChild(img);\n\nconst heartContainer = document.querySelector(\"#heartContainer\");\ndocument.body.appendChild(heartContainer);\n\nfunction showLove() {\n  const imgLocation = img.getBoundingClientRect();\n  const imgTop = imgLocation.top + imgLocation.height / 2;\n  const imgLeft = imgLocation.left + imgLocation.width / 2;\n  const room = window.innerWidth - imgLeft - 90;\n  const words = [];\n  const count = 45;\n  const size = Math.min(\n    10,\n    room / 16,\n    (imgTop - 30) / 12,\n    (window.innerHeight - imgTop - 30) / 17,\n  );\n  for (let i = 0; i \u003c count; i++) {\n    const heart = document.createElement(\"span\");\n    heart.classList.add(\"love\");\n    heart.textContent = \"Люблю Тебя\";\n    heartContainer.appendChild(heart);\n\n    words.push(heart);\n  }\n  function placeWord(word, t) {\n    const x = 16 * Math.sin(t) ** 3;\n    const y =\n      13 * Math.cos(t) -\n      5 * Math.cos(2 * t) -\n      2 * Math.cos(3 * t) -\n      Math.cos(4 * t);\n    word.style.top = `calc(${imgTop}px + ${-y * size}px)`;\n    word.style.left = `calc(${imgLeft}px + ${x * size}px)`;\n\n    word.style.transform = `translate(-50%, -50%) rotate(30deg)`;\n  }\n  let offset = 0;\n  function animate() {\n    offset += 0.003;\n    words.forEach((word, i) => {\n      const t = (i / count) * 2 * Math.PI + offset;\n      placeWord(word, t);\n    });\n    requestAnimationFrame(animate);\n  }\n  animate();\n}\n\nimg.addEventListener(\n  \"click\",\n  () => {\n    showLove();\n    img.style.visibility = \"hidden\";\n  },\n  { once: true },\n);\n\n\n//# sourceURL=webpack://for-my-sweetie/./src/heart.js?\n}");

/***/ },

/***/ "./src/padlock.js"
/*!************************!*\
  !*** ./src/padlock.js ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   padlock: () => (/* binding */ padlock)\n/* harmony export */ });\n\nfunction padlock() {\n  const lock = document.createElement(\"div\");\n  lock.classList.add(\"lock\");\n  const lockingPart = document.createElement(\"div\");\n  lockingPart.classList.add(\"shackle\");\n  const button = document.createElement(\"button\");\n  button.type = \"button\";\n  button.classList.add(\"padBtn\")\n   const card = document.createElement(\"div\");\n\n  const p = document.createElement(\"p\");\n  p.textContent =\"58923\";\n  p.classList.add(\"para\");\n  card.appendChild(p);\n  card.appendChild(lockingPart);\n  card.appendChild(lock);\n  card.classList.add(\"card\");\n  card.classList.add(\"wait\");\n  lock.appendChild(button);\n\n  document.body.appendChild(card);\n  for (let i = 0; i \u003c 5; i++) {\n    const wheel = document.createElement(\"div\");\n    wheel.classList.add(\"wheel\");\n\n    let middle = 0;\n\n    const top = document.createElement(\"div\");\n    top.classList.add(\"top_wheel\");\n    top.classList.add(\"numWheel\");\n\n    const center = document.createElement(\"div\");\n    center.classList.add(\"center_wheel\");\n    center.classList.add(\"numWheel\");\n\n    const bottom = document.createElement(\"div\");\n    bottom.classList.add(\"bottom_wheel\");\n    bottom.classList.add(\"numWheel\");\n\n    function drawingMiddle() {\n      top.textContent = (middle + 9) % 10;\n      center.textContent = middle;\n      bottom.textContent = (middle + 1) % 10;\n    }\n\n    wheel.appendChild(top);\n    wheel.appendChild(center);\n    wheel.appendChild(bottom);\n\n    lock.appendChild(wheel);\n    drawingMiddle();\n\n    bottom.addEventListener(\"click\", () => {\n      middle = (middle + 1) % 10;\n      drawingMiddle();\n\n    });\n\n    top.addEventListener(\"click\", () => {\n      middle = (middle + 9) % 10;\n      drawingMiddle();\n    });\n  }\n  button.addEventListener(\"click\", () => {\n      const password = document.querySelectorAll(\".center_wheel\");\n      let code = \"\";\n      const secret = \"58293\";\n      password.forEach((item) => (code += item.textContent));\n      console.log(code);\n      if (secret === code) {\n        window.location.href = \"letter.html\";\n      }\n  })\n  return card;\n}\n\n\n//# sourceURL=webpack://for-my-sweetie/./src/padlock.js?\n}");

/***/ },

/***/ "./src/page1.js"
/*!**********************!*\
  !*** ./src/page1.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n/* harmony import */ var _heart_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./heart.js */ \"./src/heart.js\");\n/* harmony import */ var _padlock_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./padlock.js */ \"./src/padlock.js\");\n/* harmony import */ var _cards_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./cards.js */ \"./src/cards.js\");\n\n\n\n\n\nconst lockCard= (0,_padlock_js__WEBPACK_IMPORTED_MODULE_2__.padlock)();\n\nconst cutiest = (0,_cards_js__WEBPACK_IMPORTED_MODULE_3__.CutiestCardEver)(lockCard);\n(0,_cards_js__WEBPACK_IMPORTED_MODULE_3__.lastCard)(cutiest);\n\n\n//# sourceURL=webpack://for-my-sweetie/./src/page1.js?\n}");

/***/ },

/***/ "./src/font/myfont.ttf"
/*!*****************************!*\
  !*** ./src/font/myfont.ttf ***!
  \*****************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"b79f26a73e13cca777fc.ttf\";\n\n//# sourceURL=webpack://for-my-sweetie/./src/font/myfont.ttf?\n}");

/***/ },

/***/ "./src/img/Amina.png"
/*!***************************!*\
  !*** ./src/img/Amina.png ***!
  \***************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"1bccfa45906fe47d6e5f.png\";\n\n//# sourceURL=webpack://for-my-sweetie/./src/img/Amina.png?\n}");

/***/ },

/***/ "./src/img/Dom.png"
/*!*************************!*\
  !*** ./src/img/Dom.png ***!
  \*************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"ada56c908a18f1c06ea3.png\";\n\n//# sourceURL=webpack://for-my-sweetie/./src/img/Dom.png?\n}");

/***/ },

/***/ "./src/img/airpods.png"
/*!*****************************!*\
  !*** ./src/img/airpods.png ***!
  \*****************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"59bc303dbe945249abc1.png\";\n\n//# sourceURL=webpack://for-my-sweetie/./src/img/airpods.png?\n}");

/***/ },

/***/ "./src/img/bic.png"
/*!*************************!*\
  !*** ./src/img/bic.png ***!
  \*************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"1c4ff16c9432b5396981.png\";\n\n//# sourceURL=webpack://for-my-sweetie/./src/img/bic.png?\n}");

/***/ },

/***/ "./src/img/frog.png"
/*!**************************!*\
  !*** ./src/img/frog.png ***!
  \**************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"288006676092c4a55e87.png\";\n\n//# sourceURL=webpack://for-my-sweetie/./src/img/frog.png?\n}");

/***/ },

/***/ "./src/img/noFilter.png"
/*!******************************!*\
  !*** ./src/img/noFilter.png ***!
  \******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"0ec44e1c622d28989554.png\";\n\n//# sourceURL=webpack://for-my-sweetie/./src/img/noFilter.png?\n}");

/***/ },

/***/ "./src/img/raspberry.png"
/*!*******************************!*\
  !*** ./src/img/raspberry.png ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"36590aafcc98c0286d43.png\";\n\n//# sourceURL=webpack://for-my-sweetie/./src/img/raspberry.png?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		var getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => (Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } }));
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (typeof document !== "undefined") {
/******/ 			var currentScript = document.currentScript;
/******/ 			scriptUrl = currentScript && /^script$/i.test(currentScript.tagName) && currentScript.src || document.baseURI;
/******/ 		} else if (typeof importScripts !== "undefined") scriptUrl = location + "";
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		__webpack_require__.b = (typeof document !== 'undefined' && typeof document.baseURI === 'string' && document.baseURI) || self.location.href;
/******/ 		
/******/ 		// no installed chunks
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// no jsonp function
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	__webpack_require__.nc = undefined;
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/page1.js");
/******/ 	
/******/ })()
;