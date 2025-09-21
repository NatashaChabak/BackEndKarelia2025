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
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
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
var container = document.getElementById("array-container");
var array = [];
var stopRequested = false;
var arraySize = 25;
function generateArray() {
    array = Array.from({ length: arraySize }, function () { return Math.floor(Math.random() * 300); });
    renderArray();
}
function renderArray(highlight) {
    if (highlight === void 0) { highlight = {}; }
    container.innerHTML = "";
    array.forEach(function (value, index) {
        var _a, _b, _c;
        var barWrapper = document.createElement("div");
        barWrapper.classList.add("bar-wrapper");
        var label = document.createElement("div");
        label.classList.add("bar-label");
        label.textContent = value.toString();
        var bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = "".concat(value, "px");
        if ((_a = highlight.comparing) === null || _a === void 0 ? void 0 : _a.includes(index)) {
            bar.classList.add("comparing");
        }
        else if ((_b = highlight.swapping) === null || _b === void 0 ? void 0 : _b.includes(index)) {
            bar.classList.add("swapping");
        }
        else if ((_c = highlight.sorted) === null || _c === void 0 ? void 0 : _c.includes(index)) {
            bar.classList.add("sorted");
        }
        barWrapper.appendChild(label);
        barWrapper.appendChild(bar);
        container.appendChild(barWrapper);
    });
}
function v0_renderArray(highlight) {
    if (highlight === void 0) { highlight = {}; }
    container.innerHTML = "";
    array.forEach(function (value, index) {
        var _a, _b, _c;
        var bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = "".concat(value, "px");
        if ((_a = highlight.comparing) === null || _a === void 0 ? void 0 : _a.includes(index)) {
            bar.classList.add("comparing");
        }
        else if ((_b = highlight.swapping) === null || _b === void 0 ? void 0 : _b.includes(index)) {
            bar.classList.add("swapping");
        }
        else if ((_c = highlight.sorted) === null || _c === void 0 ? void 0 : _c.includes(index)) {
            bar.classList.add("sorted");
        }
        container.appendChild(bar);
    });
}
function bubbleSort() {
    return __awaiter(this, void 0, void 0, function () {
        var i, j;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    stopRequested = false;
                    i = 0;
                    _b.label = 1;
                case 1:
                    if (!(i < array.length)) return [3 /*break*/, 8];
                    j = 0;
                    _b.label = 2;
                case 2:
                    if (!(j < array.length - i - 1)) return [3 /*break*/, 6];
                    if (stopRequested)
                        return [2 /*return*/];
                    renderArray({ comparing: [j, j + 1] });
                    return [4 /*yield*/, new Promise(function (r) { return setTimeout(r, 100); })];
                case 3:
                    _b.sent();
                    if (!(array[j] > array[j + 1])) return [3 /*break*/, 5];
                    _a = [array[j + 1], array[j]], array[j] = _a[0], array[j + 1] = _a[1];
                    renderArray({ swapping: [j, j + 1] });
                    return [4 /*yield*/, new Promise(function (r) { return setTimeout(r, 100); })];
                case 4:
                    _b.sent();
                    _b.label = 5;
                case 5:
                    j++;
                    return [3 /*break*/, 2];
                case 6:
                    renderArray({ sorted: [array.length - i - 1] });
                    renderArray({ sorted: array.map(function (_, i) { return i; }) });
                    _b.label = 7;
                case 7:
                    i++;
                    return [3 /*break*/, 1];
                case 8: return [2 /*return*/];
            }
        });
    });
}
window.startSort = function () { return bubbleSort(); };
window.restart = function () { return generateArray(); };
window.stopSort = function () {
    stopRequested = true;
};
window.addLenght = function () {
    if (arraySize < 35) {
        arraySize += 1;
        generateArray();
    }
};
window.reduceLenght = function () {
    if (arraySize > 5) {
        arraySize -= 1;
        generateArray();
    }
};
generateArray();
