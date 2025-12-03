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

    for (let index = 0; index < canvasSize; index++) {
        const pixel = document.createElement("div");
        pixel.classList.add("pixel");
        pixel.style.border = "1px solid black";
        // handles how many items are there per row
        pixel.style.flexBasis = `calc(100% / ${pixels})`;

        containerDiv.appendChild(pixel);
    }

    const pixelContainers = document.querySelectorAll(".pixel");

    // the logic for sketching onto the canvas
    pixelContainers.forEach((pixel) => {
        pixel.addEventListener("mouseover", () => {
            pixel.style.backgroundColor = `${generateRandomHexColor()}`;
        });
    });

    // Sets the container size based on the number of items per row
    containerDiv.style.maxWidth = `${pixels}rem`;
}

function generateRandomHexColor() {
    let letters = "0123456789ABCDEF";
    let color = "#";

    // this just appends letters/nums to color
    for (let i = 0; i < 6; i++)
        color += letters[Math.floor(Math.random() * 16)];

    return color;
}
