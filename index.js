const rows = 4;
const columns = 4;
const total_squares = rows * columns;


const width = 100 / columns;

for (let i=0; i < total_squares; i++) {
    square = document.createElement("div");
    square.classList.add("grid-square");

    square.style.flex = `0 0 ${width}%`;

    container.appendChild(square);
};

const all_squares = document.querySelectorAll(".grid-square");

all_squares.forEach(square => {
    square.addEventListener("mouseover", () => {
        square.style.backgroundColor = "blue";
    });
})