let squares_per_side = 4;
const grid_container = document.querySelector(".grid-container");
const customise_grid = document.querySelector(".customise-grid");

function create_grid(square_num) {
    let total_squares = square_num**2
    let width = 100 / square_num;

    for (let i=0; i < total_squares; i++) {
        const square = document.createElement("div");
        square.classList.add("grid-square");

        square.style.flex = `0 0 ${width}%`;
        square.style.maxWidth = `${width}`;

        let opacity = 0.1;

        square.addEventListener("mouseover", () => {
            if (opacity < 1) {
                opacity += 0.1
                const r = Math.floor(Math.random() * 256);
                const g = Math.floor(Math.random() * 256);
                const b = Math.floor(Math.random() * 256);
                square.style.backgroundColor = `rgb(${r},${g},${b},${opacity})`;
            } else {
                square.style.backgroundColor = "black";
            }
        });

        grid_container.appendChild(square);
    };
};

create_grid(squares_per_side);

customise_grid.addEventListener("click", () => {
    running = true;
    while (running) {
        squares_per_side = Number(prompt("Please enter the number of squares per side for a new grid (max 100)", 2));
        if (squares_per_side <= 100) {
            grid_container.replaceChildren();
            create_grid(squares_per_side);
            running = false;
        } else {
            alert("That is too many! Maximum is 100.");
            continue;
        };
    };
});

