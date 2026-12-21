// First, select the container
const container = document.querySelector("#container");

// Add the change-grid-size button
// to make it functional, first, select it
const resizeButton = document.querySelector("#resize-btn");

// Extra task: Random colors and progressive darkening
// 1. Every interaction generates a random RGB color.
// 2. Every time you revisit a square, it becomes 10% darker.

function randomColor() {
	const red = Math.floor(Math.random() * 256);
	const green = Math.floor(Math.random() * 256);
	const blue = Math.floor(Math.random() * 256);

	return `rgb(${red}, ${green}, ${blue})`;
}

function createGrid(size) {
	// Clear the previous grid
	container.innerHTML = "";
	// set grid size, this updates the CSS variable that determines each square's width
	container.style.setProperty("--grid-size", size);

	// Create the squares, if size = n, the loop executes n * n times
	for (let i = 0; i < size * size; i++) {
		// create new div
		const square = document.createElement("div");
		// add the square class
		square.classList.add("square");

		// Add the Hover Effect
		// This effect change the color of each square when the mouse enters it
		// or hover over it.
		square.addEventListener("mouseenter", () => {
			square.style.backgroundColor = "black";
		});

		// append the div to the container
		container.appendChild(square);

		const shade = document.createElement("div");
		shade.classList.add("shade");
		square.appendChild(shade);

		square.addEventListener("mouseenter", () => {
			square.style.backgroundColor = randomColor();

			let currentOpacity = Number(shade.dataset.opacity || 0);

			currentOpacity = Math.min(currentOpacity + 0.1, 1);

			shade.dataset.opacity = currentOpacity;

			shade.style.opacity = currentOpacity;
		});
	}
}

// then add event listener
resizeButton.addEventListener("click", () => {
	let size = prompt("Enter the number of squares per side (maximum 100): ");

	if (size === null) return;

	size = Number(size);

	if (!Number.isInteger(size) || size < 1 || size > 100) {
		alert("Please enter whole number between 1 to 100.");
		return;
	}

	createGrid(size);
});
