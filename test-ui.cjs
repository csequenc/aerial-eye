const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");

const elements = {};
const document = {
    getElementById(id) {
        return elements[id] ??= { addEventListener() {}, classList: { remove() {} } };
    },
};
const app = { document, tmImage: { load: async () => ({}) } };
vm.runInNewContext(fs.readFileSync("script.js", "utf8"), app);

test("maps exported labels and chooses the highest score", () => {
    app.showPrediction([{className: "normal", probability: .1},
                        {className: "pothhole", probability: .9}]);
    assert.equal(elements.resultText.textContent, "Possible pothole");
    assert.equal(elements.predictedClass.textContent, "Model score: 90.0%");
});

test("rejects unknown classes", () => {
    assert.throws(() => app.showPrediction([{className: "other", probability: 1}]));
});
