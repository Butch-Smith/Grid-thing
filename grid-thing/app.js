const grid = document.getElementById("grid");
const pixelDisplay = document.getElementById("pixelData");
let currentColor = "#fc47ff"
let neighbors = [];
let randomColors = true

const generateGrid = () => {
  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
      grid.innerHTML += `<div data-x="${x}" data-y="${y}" class="gridPixel"></div>`;
    }
  }
};

const setColor = (x, y) => {
    document.querySelector(`.gridPixel[data-x="${x}"][data-y="${y}"]`).style.backgroundColor = currentColor
}

const setRandomColor = (x, y) => {
  let code = "";
  for (let i = 0; i < 3; i++) {
    const value = Math.floor(Math.random() * 256);
    const hex = value.toString(16).padStart(2, "0");
    code += hex;
  }
  const hexCode = `#${code}`;
  const pixel = document.querySelector(
    `.gridPixel[data-x="${x}"][data-y="${y}"]`
  );
  pixel.style.backgroundColor = hexCode;
};

const setPixelDisplay = () => {
  pixelDisplay.innerHTML = "";
  for (let pixel of neighbors) {
    if (!pixel) {
      pixelDisplay.innerHTML += `<div class="displayPixel" style="background-color: #000000;"></div>`;
    } else {
      if (!pixel.style.backgroundColor) {
        pixelDisplay.innerHTML += `<div class="displayPixel" style="background-color: rgb(52, 52, 64);;"></div>`;
      } else {
        pixelDisplay.innerHTML += `<div class="displayPixel" style="background-color: ${pixel.style.backgroundColor};"></div>`;
      }
    }
  }
};

const getNeighbors = (x, y) => {
  neighbors = [
    document.querySelector(`.gridPixel[data-x="${x - 1}"][data-y="${y - 1}"]`),
    document.querySelector(`.gridPixel[data-x="${x}"][data-y="${y - 1}"]`),
    document.querySelector(`.gridPixel[data-x="${x + 1}"][data-y="${y - 1}"]`),
    document.querySelector(`.gridPixel[data-x="${x - 1}"][data-y="${y}"]`),
    document.querySelector(`.gridPixel[data-x="${x}"][data-y="${y}"]`),
    document.querySelector(`.gridPixel[data-x="${x + 1}"][data-y="${y}"]`),
    document.querySelector(`.gridPixel[data-x="${x - 1}"][data-y="${y + 1}"]`),
    document.querySelector(`.gridPixel[data-x="${x}"][data-y="${y + 1}"]`),
    document.querySelector(`.gridPixel[data-x="${x + 1}"][data-y="${y + 1}"]`),
  ];
  setPixelDisplay();
};

grid.addEventListener("mouseover", (e) => {
  const pixel = e.target.closest(".gridPixel");
  if (!pixel) {
    return;
  }
  const x = Number(pixel.dataset.x);
  const y = Number(pixel.dataset.y);
  getNeighbors(x, y);
});

grid.addEventListener("click", (e) => {
  const pixel = e.target.closest(".gridPixel");
  if (!pixel) {
    return;
  }
  const x = Number(pixel.dataset.x);
  const y = Number(pixel.dataset.y);
  if(randomColors){
    setRandomColor(x, y);
  } else {
    setColor(x, y)
  }
  
});

generateGrid();
getNeighbors(1, 1)

//this is the thing i made that inspired me to make my grid game thing
//i made this to better understand eventListener, closest(), and dataset
//i love the oxford comma