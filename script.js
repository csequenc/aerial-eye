const byId = id => document.getElementById(id);
const choose = byId("choose");
const input = byId("imageInput");
const statusLine = byId("modelStatus");
const result = byId("result");
const preview = byId("preview");
let model;

async function start() {
    try {
        model = await tmImage.load("./model/model.json", "./model/metadata.json");
        statusLine.textContent = "Model ready";
        choose.disabled = false;
    } catch (error) {
        statusLine.textContent = "Model unavailable. Check the connection and reload.";
        console.error(error);
    }
}

function showPrediction(predictions) {
    const [best] = [...predictions].sort((a, b) => b.probability - a.probability);
    const labels = new Map([
        ["pothhole", "Possible pothole"],
        ["pothole", "Possible pothole"],
        ["normal", "No pothole predicted"],
    ]);
    const label = labels.get(best.className.trim().toLowerCase());
    if (!label || !Number.isFinite(best.probability) ||
        best.probability < 0 || best.probability > 1) {
        throw new Error("Unexpected model output");
    }
    byId("resultIcon").textContent = label === "Possible pothole" ? "🚧" : "🛣️";
    byId("resultText").textContent = label;
    byId("predictedClass").textContent = "Model score: " + (100 * best.probability).toFixed(1) + "%";
    result.classList.remove("hidden");
}

choose.addEventListener("click", () => input.click());
input.addEventListener("change", async () => {
    const file = input.files[0];
    if (!file || !model) return;
    input.value = "";
    result.classList.add("hidden");
    preview.replaceChildren();
    if (!["image/jpeg", "image/png"].includes(file.type)) {
        statusLine.textContent = "Choose a JPEG or PNG image.";
        return;
    }

    choose.disabled = true;
    statusLine.textContent = "Analyzing image…";
    const url = URL.createObjectURL(file);
    try {
        const image = new Image();
        image.alt = "Selected road photograph";
        image.src = url;
        await image.decode();
        preview.replaceChildren(image);
        showPrediction(await model.predict(image));
        statusLine.textContent = "Analysis complete";
    } catch (error) {
        statusLine.textContent = "Could not analyze this image. Try another photo.";
        console.error(error);
    } finally {
        URL.revokeObjectURL(url);
        choose.disabled = false;
    }
});

start();
