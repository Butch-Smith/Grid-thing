const grid = document.getElementById("grid");
const pixelDisplay = document.getElementById("pixelData");
const itemSelector = document.getElementById("itemSelector");
const gridTitle = document.getElementById("gridTitle");
let selectedItem = itemSelector.value;
let isClearable;

const generateGrid = (level) => {
  for (let i = 0; i < 100; i++) {
    const tile = document.createElement("div");
    tile.dataset.state = "empty";
    tile.classList.add("gridPixel");
    grid.appendChild(tile);
  }
};

const setSelectedItem = () => {
  selectedItem = itemSelector.value;
};

//holy shit i actually managed to get this working!!
//this checks if the level is possible or not!!
//this took 4 fucking hours!!!!!!!!!!!!!!!!!!!!!
const checkClearable = (items) => {
  const playerTile = items.find((item) => item.state === "player");
  isClearable = undefined;
  let currentPosition = playerTile;
  while (isClearable == undefined) {
    if (!playerTile) {
      console.log("there's no player item on the grid");
      return;
    }

    const neighbors = [
      items.find(
        (item) =>
          item.xPos == currentPosition.xPos &&
          item.yPos == currentPosition.yPos - 1
      ),
      items.find(
        (item) =>
          item.xPos == currentPosition.xPos + 1 &&
          item.yPos == currentPosition.yPos
      ),
      items.find(
        (item) =>
          item.xPos == currentPosition.xPos &&
          item.yPos == currentPosition.yPos + 1
      ),
      items.find(
        (item) =>
          item.xPos == currentPosition.xPos - 1 &&
          item.yPos == currentPosition.yPos
      ),
    ].filter(Boolean);

    const neighborHasGoal = neighbors.find((n) => n.state == "goal");
    if (neighborHasGoal) {
      isClearable = true;
      break;
    }

    const emptyNeighbors = neighbors.filter((n) => n.state == "empty");
    const junctions = items.filter((n) => n.state == "junction");
    if (emptyNeighbors.length > 1) {
      currentPosition.state = "junction";
      currentPosition = emptyNeighbors[0];
    } else if (emptyNeighbors.length == 1) {
      currentPosition.state = "wall";
      currentPosition = emptyNeighbors[0];
    } else {
      currentPosition.state = "wall";
      if (junctions.length > 0) {
        currentPosition = junctions[0];
      } else {
        isClearable = false;
      }
    }
  }
};

const setTileMap = () => {
  const items = [...document.querySelectorAll(".gridPixel")];
  console.log("gridPixels:", items.length);
  console.log(items.length);
  let itemArray = [];
  let i = 0;
  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
      if (items[i].dataset.state == "empty") {
        itemArray.push({ state: "empty", xPos: x, yPos: y });
      } else if (items[i].dataset.state == "player") {
        itemArray.push({ state: "player", xPos: x, yPos: y });
      } else if (items[i].dataset.state == "wall") {
        itemArray.push({ state: "wall", xPos: x, yPos: y });
      } else if (items[i].dataset.state == "goal") {
        itemArray.push({ state: "goal", xPos: x, yPos: y });
      }
      i++;
    }
  }
  checkClearable(itemArray);
};

const saveGrid = () => {
  const gridItems = [...document.querySelectorAll(".gridPixel")];
  setTileMap();
  const gridData2 = ""
  for(let i = 0; i < gridItems; i++){
    console.log("loop", i)
    const currentItem = gridItems[i].dataset.state
    const firstCharacter = currentItem.charAt(0)
    gridData2 += currentItem.charAt(0)
  }
  const gridData = gridItems.map((item) => item.dataset.state);
  if (
    !document.querySelector("[data-state = 'player']") ||
    !document.querySelector("[data-state = 'goal']")
  ) {
    alert(
      "Please add both a player item and a goal item before saving your level"
    );
    return;
  }
  const dataSheet = {
    title: gridTitle.value,
    clearable: isClearable,
    data: gridData,
  };
  alert(
    "Grid saved!! Please copy the object in the console into the array in grid-game/levels.js"
  );

  //this is here so you can copy the object into the grid game thing
  console.log("fuck ", gridData2)
  console.log(dataSheet);
};

const setItem = (pixel, item) => {
  if (item == "player") {
    const player = document.querySelector("[data-state='player']");
    if (player) {
      player.dataset.state = "empty";
      player.innerHTML = "";
    }
    pixel.dataset.state = "player";
    pixel.innerHTML = `<h2 style="color: #ff85f9">P</h2>`;
  } else if (item == "wall") {
    pixel.dataset.state = "wall";
    pixel.innerHTML = `<h2>W</h2>`;
  } else if (item == "goal") {
    const goal = document.querySelector("[data-state='goal']");
    if (goal) {
      goal.dataset.state = "empty";
      goal.innerHTML = "";
    }
    pixel.dataset.state = "goal";
    pixel.innerHTML = `<h2 style="color: #ffff69">G</h2>`;
  } else if (item == "empty") {
    pixel.dataset.state = "empty";
    pixel.innerHTML = "";
  }
};

grid.addEventListener("click", (e) => {
  const pixel = e.target.closest(".gridPixel");
  if (!pixel) {
    return;
  }
  setItem(pixel, selectedItem);
});

generateGrid();

//i wanted to write a footnote for this too, since the other two files also have one, but i don't really know what to write here
//checkClearable() might genuinely be the most complicated thing i've ever made