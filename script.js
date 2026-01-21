const container = document.getElementById("container");
const resetBtn = document.getElementById("resetBtn");

function createGrid(size) {
  container.innerHTML = ""; // clear old grid

  const squareSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.classList.add("square");

    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    square.addEventListener("mouseenter", () => {
      square.style.backgroundColor = "black";
    });

    container.appendChild(square);
  }
}
resetBtn.addEventListener("click", () => {
  let size = prompt("Enter number of squares per side (max 100)");

  size = Number(size);

  if (size > 100 || size <= 0 || isNaN(size)) {
    alert("Please enter a number between 1 and 100");
    return;
  }

  createGrid(size);
});
square.style.backgroundColor =
  `rgb(${Math.random()*255},${Math.random()*255},${Math.random()*255})`;



// default grid
createGrid(16);
