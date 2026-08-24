/*
========================================================

                AERIAL EYE
        Road Condition Classification

========================================================

YOUR TEACHABLE MACHINE MODEL MUST BE HERE:

    model/
        model.json
        metadata.json
        weights.bin

========================================================
*/


/* =====================================================
   MODEL LOCATION
   ===================================================== */

const MODEL_PATH = "./model/";


let model = null;


/* =====================================================
   LOAD MODEL
   ===================================================== */

async function loadModel() {

    const status =
        document.getElementById("modelStatus");


    try {

        status.innerText =
            "Loading Aerial Eye AI model...";


        /*
        Teachable Machine loads:

            model.json
            metadata.json
            weights.bin

        from the model folder.
        */

        model = await tmImage.load(

            MODEL_PATH + "model.json",

            MODEL_PATH + "metadata.json"

        );


        status.innerText =
            "✓ Aerial Eye AI model ready";

        status.classList.add(
            "model-ready"
        );


        console.log(
            "Aerial Eye model loaded successfully."
        );

    }

    catch (error) {

        console.error(
            "MODEL LOADING ERROR:",
            error
        );


        status.innerText =
            "✕ Model could not be loaded";


        status.classList.add(
            "model-error"
        );


        alert(
            "The AI model could not be loaded.\n\n" +

            "Make sure model.json, metadata.json " +
            "and the weights file are inside the " +
            "'model' folder."
        );

    }

}


/* Load model when page starts */

loadModel();


/* =====================================================
   IMAGE UPLOAD
   ===================================================== */

const imageInput =
    document.getElementById(
        "imageInput"
    );


imageInput.addEventListener(
    "change",
    handleImage
);


/* =====================================================
   HANDLE IMAGE
   ===================================================== */

function handleImage(event) {

    const file =
        event.target.files[0];


    if (!file) {
        return;
    }


    /*
    Check that the uploaded
    file is actually an image.
    */

    if (!file.type.startsWith("image/")) {

        alert(
            "Please upload an image file."
        );

        return;
    }


    const image =
        document.createElement("img");


    image.src =
        URL.createObjectURL(file);


    image.onload = async function () {

        displayImage(image);

        await classifyImage(image);

    };

}


/* =====================================================
   DISPLAY IMAGE
   ===================================================== */

function displayImage(image) {

    const preview =
        document.getElementById(
            "preview"
        );


    preview.innerHTML = "";

    preview.appendChild(image);

}


/* =====================================================
   CLASSIFY IMAGE
   ===================================================== */

async function classifyImage(image) {

    const status =
        document.getElementById(
            "modelStatus"
        );


    /*
    Prevent prediction before
    the model has finished loading.
    */

    if (!model) {

        status.innerText =
            "AI model is still loading...";

        return;

    }


    status.innerText =
        "Analyzing image...";


    try {

        /*
        Teachable Machine returns
        predictions for every class.
        */

        const predictions =
            await model.predict(image);


        console.log(
            "Predictions:",
            predictions
        );


        /*
        Find class with highest
        probability.
        */

        predictions.sort(
            (a, b) =>
                b.probability -
                a.probability
        );


        const bestPrediction =
            predictions[0];


        const className =
            bestPrediction.className;


        console.log(
            "Detected:",
            className
        );


        showResult(
            className
        );


        status.innerText =
            "Analysis complete";

    }

    catch (error) {

        console.error(error);

        status.innerText =
            "Error analyzing image.";

    }

}


/* =====================================================
   SHOW RESULT
   ===================================================== */

function showResult(className) {

    const result =
        document.getElementById(
            "result"
        );


    const icon =
        document.getElementById(
            "resultIcon"
        );


    const resultText =
        document.getElementById(
            "resultText"
        );


    const predictedClass =
        document.getElementById(
            "predictedClass"
        );


    /*
    Convert class name to lowercase
    so comparisons are easier.
    */

    const normalized =
        className
            .toLowerCase()
            .trim();


    /*
    IMPORTANT:

    If your Teachable Machine
    classes are:

        Pothole
        Normal

    this works automatically.

    If your class names are different,
    change this condition.
    */

    const potholeDetected =
        normalized.includes("pothole") ||
        normalized.includes("pothhole");


    if (potholeDetected) {

        icon.innerText = "🚧";

        resultText.innerText =
            "POTHOLE DETECTED";

        resultText.style.color =
            "#dc2626";

    }

    else {

        icon.innerText = "🛣️";

        resultText.innerText =
            "ROAD LOOKS CLEAR";

        resultText.style.color =
            "#16a34a";

    }


    predictedClass.innerText =
        "Classification: " +
        className;


    result.classList.remove(
        "hidden"
    );

}