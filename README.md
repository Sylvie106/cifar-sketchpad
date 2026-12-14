# CIFAR Sketchpad

What happens when a classifier trained on photographs sees a line drawing? Draw an object and compare your label with the model's guess. The whole experiment runs inside a single HTML file.

## Try it

[Download the sketchpad](https://github.com/Sylvie106/cifar-sketchpad/archive/refs/heads/main.zip), unzip it and open [index.html](index.html) in a browser. You can disconnect from the internet once you have the file.

1. Pick a class above a canvas. Start with **Ship** or **Airplane**.
2. Draw with a mouse, stylus or finger. Try drawing the same object twice, once as an outline and once with shading.
3. Select **Classify**. Only canvases with drawings count toward the score.
4. Use **Save PNG** for one sketch or **Print / Save PDF** for the comparison. Closing the page clears your drawings.

## Reading the result

The percentage beside each prediction is the highest softmax score. A high score can still accompany a wrong answer. The percentage below the canvases counts how many guesses matched your labels.

The two-layer CNN trained for ten epochs on 50,000 [CIFAR-10](https://www.cs.toronto.edu/~kriz/cifar.html) images. Its final epoch classified 7,660 of 10,000 test photographs correctly. See the [training log](history.csv). This benchmark does not measure performance on sketches.

## Inside the file

Each 10 × 10 block of a 320 × 320 canvas becomes one RGB pixel. JavaScript normalizes the channels, applies two convolution, ReLU and pooling stages, then evaluates two dense layers. The trained weights live in a base64 block. The page makes no network requests.

## Verification

Run `node tests/check.mjs` with Node.js 18 or newer. The checks cover the model checksum, input shape and probability normalization. No npm packages are required.

[MIT license](LICENSE) for the original code. The CIFAR-10 dataset is not included.
