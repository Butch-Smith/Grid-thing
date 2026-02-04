import { levels } from "./levels.js";

const grid = document.getElementById("grid");
const pixelDisplay = document.getElementById("pixelData");
const startscreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const levelSelect = document.getElementById("levelSelect");
const levelPreviewContainer = document.getElementById("levelPreviewContainer");
const levelPreview = document.getElementById("levelPreview");
const addWalls = false;
let gameActive = false;
let neighbors = [];

const loadLevelPreview = (level) => {
  levelPreview.innerHTML = "";
  const levelData = levels[level].data;
  for (const item of levelData) {
    const previewTile = document.createElement("div");
    previewTile.classList.add("previewTile");
    if (item == "empty") {
      //this is just here so every empty tile isn't marked as an unknown tile
    } else if (item == "player") {
      const playerImage = document.createElement("img");
      playerImage.src = "woah.png";
      previewTile.appendChild(playerImage);
    } else if (item == "wall") {
      previewTile.style.backgroundColor = "black";
    } else if (item == "goal") {
      const goalSign = document.createElement("h2");
      goalSign.style.color = "#ffff69";
      goalSign.textContent = "G";
      previewTile.appendChild(goalSign);
    } else {
      const unknownItem = document.createElement("h2");
      unknownItem.style.color = "#ff0000";
      unknownItem.textContent = "?";
      previewTile.appendChild(unknownItem);
    }
    levelPreview.appendChild(previewTile);
    levelPreviewContainer.style.display = "block";
  }
};

//this function loads all of the levels in levels.js into the level selector on the start screen. now, i know this might seem very complicated and daunting, kafkaesque, even. but fret not, dear knower-to-be, for i have added comments to each thing this function does to aid your understanding of it. make sure to read each one thoroughly, lest you never understand the true cruciality and functionality of each and every functional function of which this functional functioning function consists of and their true, utter importance to the functioning of this functional functioning function
const loadLevelSelect = () => {
  for (let i = 0; i < levels.length; i++) {
    const level = levels[i];

    //this creates a div for each level in the level select
    const levelBlock = document.createElement("div");
    levelBlock.classList.add("levelBlock");

    //this creates the title text in the div
    const titleContainer = document.createElement("div");
    titleContainer.classList.add("titleContainer");
    levelBlock.appendChild(titleContainer);

    //this creates the title text in the div
    const title = document.createElement("h2");
    title.textContent = level.title;
    titleContainer.appendChild(title);

    //this creates the thing under the word creates in this comment
    const rating = document.createElement("h3");
    if (level.clearable == true) {
      rating.textContent = "Clearable";
      rating.style.color = "#00ff00";
    } else {
      rating.textContent = "Unclearable";
      rating.style.color = "#ff0000";
    }
    titleContainer.appendChild(rating);

    //this creates a containerrrrrrrr for the buttonssssssss in the level blockkkkkkkkkkkkkk
    const buttonContainer = document.createElement("div");
    buttonContainer.classList.add("buttonContainer");
    levelBlock.appendChild(buttonContainer);

    //you're never gonna guess what this one does
    const loadButton = document.createElement("button");
    loadButton.textContent = "Load Level";
    loadButton.addEventListener("click", () => {
      initGame(i);
    });
    buttonContainer.appendChild(loadButton);

    //now this one, this one also does a thing. it surely does do a thing alright, mhm, yup, yeah. it does do that, and by that, haha, well, let's justr say, a thing. it sure does haha
    const previewButton = document.createElement("button");
    previewButton.textContent = "Preview level";
    previewButton.addEventListener("click", () => {
      loadLevelPreview(i);
    });
    buttonContainer.appendChild(previewButton);

    //this pushes all of the level blocks into the level select
    levelSelect.appendChild(levelBlock);

    //doing all of this just using innerHTML would probably look way cleaner
  }
};

//this function loads the level
const initGame = (level) => {
  if (level == undefined) {
    level = 0;
  }
  const levelData = levels[level].data;
  let arrayOfArrays = [];

  gameActive = true;
  startscreen.style.display = "none";
  gameScreen.style.display = "block";

  for (let i = 0; i < 10; i++) {
    let currentArray = [];
    for (let i2 = 0; i2 < 10; i2++) {
      currentArray.push(levelData[i2 + 10 * i]);
    }
    arrayOfArrays.push(currentArray);
  }

  //i know this looks horrible but it works, somehow
  //also don't judge me for my confusing, unreadable iteration variable names, the law allows me to do whatever i please
  //also also i know constantly using grid.innerHTML isn't the best idea ever but i was very tired when i made this function and it works
  //also also also none of this is visible
  for (let i = 0; i < arrayOfArrays.length; i++) {
    for (let i2 = 0; i2 < 10; i2++) {
      const currentArray = arrayOfArrays[i];
      const currentPixel = currentArray[i2];
      if (currentPixel == "empty") {
        grid.innerHTML += `<div data-wall="false" data-x="${i2}" data-y="${i}" class="gridPixel"></div>`;
      } else if (currentPixel == "player") {
        grid.innerHTML += `<div data-wall="false" data-x="${i2}" data-y="${i}" id="player" class="gridPixel"><img src="woah.png"/></div>`;
      } else if (currentPixel == "wall") {
        grid.innerHTML += `<div data-wall="true" data-x="${i2}" style="background-color: black;" data-y="${i}" class="gridPixel"></div>`;
      } else if (currentPixel == "goal") {
        grid.innerHTML += `<div data-wall="false" data-goal="true" data-x="${i2}" data-y="${i}" class="gridPixel"><h2 class="goalTile";">G</h2></div>`;
      }
    }
  }
  getPlayerPosition();
};

//this function isn't used anymore but i'm keeping it in anyway
//it just loads in a level with only a player item in it that i used to test movePlayer()
const generateGrid = () => {
  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
      if (x == 0 && y == 0) {
        grid.innerHTML += `<div data-wall="false" data-x="${x}" data-y="${y}" id="player" class="gridPixel"><img src="woah.png"/></div>`;
      } else {
        grid.innerHTML += `<div data-wall="false" data-x="${x}" data-y="${y}" class="gridPixel"></div>`;
      }
    }
  }
};

//this function sets all of the pixels you can see in the game
const setPixelDisplay = () => {
  pixelDisplay.innerHTML = "";
  for (let pixel of neighbors) {
    let content = "";
    if (!pixel) {
      pixelDisplay.innerHTML += `<div class="displayPixel" style="background-color: black;"></div>`;
    } else {
      content = pixel.firstElementChild;
      if (content) {
        pixelDisplay.innerHTML += `<div class="displayPixel">${content.outerHTML}</div>`;
      } else if (!pixel.style.backgroundColor) {
        pixelDisplay.innerHTML += `<div class="displayPixel" style="background-color: rgb(52, 52, 64);;"></div>`;
      } else {
        pixelDisplay.innerHTML += `<div class="displayPixel" style="background-color: ${pixel.style.backgroundColor};"></div>`;
      }
    }
  }
};

//this function doesn't do anything unless addWalls is set to true
const setWall = (x, y) => {
  const pixel = document.querySelector(
    `.gridPixel[data-x="${x}"][data-y="${y}"]`
  );
  const content = pixel.firstElementChild;

  if (content) {
    return;
  }

  pixel.dataset.wall = "true";
  pixel.style.backgroundColor = "black";
};

//this function gets all of the information of the pixels around the player item
const getNeighbors = (x, y) => {
  neighbors = [];
  for (let yi = -2; yi < 3; yi++) {
    for (let xi = -2; xi < 3; xi++) {
      neighbors.push(
        document.querySelector(
          `.gridPixel[data-x="${x + xi}"][data-y="${y + yi}"]`
        )
      );
    }
  }
  setPixelDisplay();
};

//i wonder what this function does
const getPlayerPosition = () => {
  const pixel = document.querySelector("#player");
  if (!pixel) {
    return;
  }

  const x = Number(pixel.dataset.x);
  const y = Number(pixel.dataset.y);
  getNeighbors(x, y);
};

//same with this one, i haven't a clue
const movePlayer = (direction) => {
  if (!gameActive) {
    return;
  }
  const playerCharacter = document.querySelector("#player");
  const x = Number(playerCharacter.dataset.x);
  const y = Number(playerCharacter.dataset.y);
  let newX = x;
  let newY = y;

  if (direction == "up") {
    newY--;
  } else if (direction == "right") {
    newX++;
  } else if (direction == "down") {
    newY++;
  } else if (direction == "left") {
    newX--;
  }

  const targetPixel = document.querySelector(
    `.gridPixel[data-x="${newX}"][data-y="${newY}"]`
  );

  //this checks if the player item is going to move onto a wall or out of bounds and stops them if they do
  if (!targetPixel || targetPixel.dataset.wall == "true") {
    return;
  }

  targetPixel.innerHTML = playerCharacter.innerHTML;
  playerCharacter.innerHTML = "";
  playerCharacter.removeAttribute("id");
  targetPixel.id = "player";
  getPlayerPosition(newX, newY);
  setTimeout(() => {
    if (targetPixel == document.querySelector("[data-goal='true']")) {
      alert("Good job!!");
      location.reload();
    }
  }, 0);
};

window.addEventListener("keypress", (e) => {
  if (e.key.toLowerCase() == "w") {
    movePlayer("up");
  } else if (e.key.toLowerCase() == "a") {
    movePlayer("left");
  } else if (e.key.toLowerCase() == "s") {
    movePlayer("down");
  } else if (e.key.toLowerCase() == "d") {
    movePlayer("right");
  }
});

//this also isn't used anymore but i'm also keeping it in
//it makes it so you can click tiles on the grid to make them walls and was only used for testing collision
//if you still want to use this for some reason, you can set the addWalls variable at the top to true
//also make sure to set the display of .gridContainer in style.css to true so you can actually see the grid
grid.addEventListener("click", (e) => {
  if (!addWalls) {
    return;
  }
  const pixel = e.target.closest(".gridPixel");
  if (!pixel) {
    return;
  }
  const x = Number(pixel.dataset.x);
  const y = Number(pixel.dataset.y);
  setWall(x, y);
  setPixelDisplay();
});

loadLevelSelect();

//thanks for checking out my grid game thing!!
//don't forget you can make your own levels by using the grid maker included in the folder!!
