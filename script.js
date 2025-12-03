const containerDiv = document.querySelector(".container");
const grid = document.querySelector(".container div");

// aka 16x16 grid
// should be 256 pixels
const pixels = 16;
const canvasSize = pixels ** 2;
// console.log(canvasSize);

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
        pixel.style.backgroundColor = "#000";
    });
});

// Sets the container size based on the number of items per row
containerDiv.style.maxWidth = `${pixels}rem`;
