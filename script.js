const containerDiv = document.querySelector(".container");
const grid = document.querySelector(".container div");

createCanvas();

const btnNewCanvasSize = document.querySelector(".btn-new");

btnNewCanvasSize.addEventListener("click", () => {
    let newCanvasSize;
    do {
        newCanvasSize = parseInt(prompt("Enter canvas size"));

        if (newCanvasSize < 1 || newCanvasSize > 100) {
            alert("Only numerical values 1-100 are supported.");
        }
    } while (newCanvasSize < 1 || newCanvasSize > 100);

    // removes child containers
    while (containerDiv.firstChild) {
        containerDiv.removeChild(containerDiv.firstChild);
    }

    createCanvas(newCanvasSize);
});

function createCanvas(pixels = 16) {
    // aka 16x16 grid
    // should be 256 pixels
    const canvasSize = pixels ** 2;
    const TOTAL_CONTAINER_WIDTH = 512; // Fixed width in pixels

    containerDiv.style.width = `${TOTAL_CONTAINER_WIDTH}px`;
    containerDiv.style.maxWidth = `${TOTAL_CONTAINER_WIDTH}px`;

    for (let index = 0; index < canvasSize; index++) {
        const pixel = document.createElement("div");
        pixel.classList.add("pixel");
        // pixel.style.border = "1px solid black";

        // handles how many items are there per row
        pixel.style.flexBasis = `calc(${TOTAL_CONTAINER_WIDTH}px / ${pixels})`;

        const pixelSize = TOTAL_CONTAINER_WIDTH / pixels;
        pixel.style.width = `${pixelSize}px`;
        pixel.style.height = `${pixelSize}px`;
        containerDiv.appendChild(pixel);
    }

    const pixelContainers = document.querySelectorAll(".pixel");

    // the logic for sketching onto the canvas
    pixelContainers.forEach((pixel) => {
        pixel.addEventListener("mouseover", () => {
            pixel.style.backgroundColor = `${generateRandomHexColor()}`;
        });
    });
}

function generateRandomHexColor() {
    let letters = "0123456789ABCDEF";
    let color = "#";

    // this just appends letters/nums to color
    for (let i = 0; i < 6; i++)
        color += letters[Math.floor(Math.random() * 16)];

    return color;
}
