# Aerial Eye

A browser prototype for classifying road photographs with a bundled Teachable Machine image model. The interface shows the highest-scoring label and its model score. A prediction cannot establish that a road is safe.

## Run locally

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000), wait for “Model ready” and choose a JPEG or PNG. TensorFlow.js and Teachable Machine load from a CDN. The application passes the decoded image to the model in the browser.

## Check the interface

Run `node --test test-ui.cjs` for mocked prediction checks. For a manual smoke test, select the same file twice, then try a corrupt PNG. The previous prediction should disappear and the button should become available again.

The exported metadata spells the pothole label `pothhole`. The UI accepts that spelling and `pothole`, and rejects unknown labels.
