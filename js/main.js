import { Colors } from "./rubixColors.js";
import { RubixCube } from "./rubix.js";

const STORAGE = localStorage;
const STORAGE_COLOR_KEY = "rubix_colors";
const STORAGE_THEME_KEY = "rubix_theme"; // dark | light(default)
const MINI_TABLES = document.getElementsByClassName("mini-table");
const FACE_MAP = new Map([
  ["A", "back"],
  ["B", "top"],
  ["C", "left"],
  ["D", "right"],
  ["E", "front"],
  ["F", "bottom"]
]);
const THEME_TOGGLE_BTN = document.getElementById("themeToggle");
const THEME_ICON_URL = {
  light: "sun-icon.png",
  dark: "moon-icon.png "
}
const SHARE_ICON_BTN = document.getElementById("shareIconBtn");
const SHUFFLE_BTN = document.getElementById("shuffleBtn");
const SOLVE_BTN = document.getElementById("solve"); // onclick = reset the rubix to a solved position & savetostorage
const ARROW_ID_LIST = ["col_1_down", "col_2_down", "col_3_down", 
                        "col_1_up", "col_2_up", "col_3_up",
                        "row_1_right", "row_2_right", "row_3_right",
                        "row_1_left", "row_2_left", "row_3_left"];
const FRONT_CLOCKWISE_BTN = document.getElementById("clockwise_front");
const FRONT_ANTI_BTN = document.getElementById("anti_clockwise_front");
const BACK_CLOCKWISE_BTN = document.getElementById("clockwise_back");
const BACK_ANTI_BTN = document.getElementById("anti_clockwise_back");
const UNDO_ARROW_BTN = document.getElementById("undoArrow");
const HINT_TOGGLE_CB = document.getElementById("hintcb");
const HINT_SELECT = document.getElementById("hintSelect");
const SHUFFLE_WARNING = "Shuffle Rubix, are you sure?";
const SOLVE_WARNING = "🎉 You found the hidden solution!! 🎉\nSolve Rubix ❓";
const TIP_TEXTS = [
  `<strong>The Daisy:</strong> Yellow with 4 white neighbors (petals).`,
  `<strong>The Easy:</strong> petal-sides seek their center & rotate down to create <strong>White Cross</strong> & <strong>Socks</strong>`,
  `<strong>The 123-Move:</strong> White on side = 123-move: <strong>L</strong><i class="fa-solid fa-up-long"></i><i class="fa-solid fa-right-long"></i><i class="fa-solid fa-down-long"></i> <strong>R</strong><i class="fa-solid fa-up-long"></i><i class="fa-solid fa-left-long"></i><i class="fa-solid fa-down-long"></i> (find center)<br> White on top (above unsolved) = 1223-move: <strong>L</strong><i class="fa-solid fa-up-long"></i><i class="fa-solid fa-right-long"></i><i class="fa-solid fa-right-long"></i><i class="fa-solid fa-down-long"></i> <strong>R</strong><i class="fa-solid fa-up-long"></i><i class="fa-solid fa-left-long"></i><i class="fa-solid fa-left-long"></i><i class="fa-solid fa-down-long"></i>`,
  `<strong>The Middle layer:</strong> petal finds center, slap, <strong>L</strong><i class="fa-solid fa-right-long"></i><i class="fa-solid fa-up-long"></i><i class="fa-solid fa-right-long"></i><i class="fa-solid fa-down-long"></i><br> <strong>R</strong><i class="fa-solid fa-left-long"></i><i class="fa-solid fa-up-long"></i><i class="fa-solid fa-left-long"></i><i class="fa-solid fa-down-long"></i>, then return white corners (123-move).`,
  `<strong>The Yellow cross:</strong><br> <strong>F</strong>(<i class="fa-solid fa-share"></i>) <strong>U</strong>(<i class="fa-solid fa-left-long"></i>) <strong>R</strong>(<i class="fa-solid fa-up-long"></i>) <strong>U'</strong>(<i class="fa-solid fa-right-long"></i>) <strong>R'</strong>(<i class="fa-solid fa-down-long"></i>) <strong>F'</strong>(<i class="fa-solid fa-reply"></i>)<br>(9 o'clock)`,
  `<strong>Yellow Top & Fun Move:</strong> (column 3, row 1): <br> <i class="fa-solid fa-up-long"></i><i class="fa-solid fa-left-long"></i><i class="fa-solid fa-down-long"></i><i class="fa-solid fa-left-long"></i><i class="fa-solid fa-up-long"></i><i class="fa-solid fa-left-long"></i><i class="fa-solid fa-left-long"></i><i class="fa-solid fa-down-long"></i><br>1 corner: ↙️(U), 2+ corners: ↖️(F)`,
  `<strong>Top Corners (R'F):</strong><br> <table class="moveSevenTable"><tr><td><strong>R'</strong></td><td><strong>F</strong></td><td><strong>R'</strong></td><td><strong>B2</strong></td><td><strong>R</strong></td><td><strong>F'</strong></td><td><strong>R'</strong></td><td><strong>B2</strong></td><td><strong>R2</strong></td></tr><tr><td><i class="fa-solid fa-down-long"></i></td><td><i class="fa-solid fa-arrow-rotate-right"></i></td><td><i class="fa-solid fa-down-long"></i></td><td><i class="fa-solid fa-arrow-rotate-right"></i></td><td><i class="fa-solid fa-up-long"></i></td><td><i class="fa-solid fa-arrow-rotate-left"></i></td><td><i class="fa-solid fa-down-long"></i></td><td><i class="fa-solid fa-arrow-rotate-left"></i></td><td><i class="fa-solid fa-up-long"></i></td></tr></table>Matching corners on the back.`,
  `<strong>Top Edges ("FURL"):</strong><br><table class="moveEightTable"><tr><td><strong>F</strong></td><td><strong>F</strong></td><td><strong>U</strong></td><td><strong>R'</strong></td><td><strong>L</strong></td><td><strong>F</strong></td><td><strong>F</strong></td><td><strong>R</strong></td><td><strong>L'</strong></td><td><strong>U</strong></td><td><strong>F</strong></td><td><strong>F</strong></td></tr><tr><td><i class="fa-solid fa-arrow-rotate-right"></i></td><td><i class="fa-solid fa-arrow-rotate-right"></i></td><td><i class="fa-solid fa-left-long"></i></td><td><i class="fa-solid fa-down-long"></i></td><td><i class="fa-solid fa-down-long"></i></td><td><i class="fa-solid fa-arrow-rotate-right"></i></td><td><i class="fa-solid fa-arrow-rotate-right"></i></td><td><i class="fa-solid fa-up-long"></i></td><td><i class="fa-solid fa-up-long"></i></td><td><i class="fa-solid fa-left-long"></i></td><td><i class="fa-solid fa-arrow-rotate-right"></i></td><td><i class="fa-solid fa-arrow-rotate-right"></i></td></tr></table>Pristine side on the back.`
];
const MAIN_FACE_EDGECASE_REMAPPINGS = new Map([
  ["left", {0: 6, 1: 3, 2: 0, 3: 7, 4: 4, 5: 1, 6: 8, 7: 5, 8: 2}],
  ["right", {0: 2, 1: 5, 2: 8, 3: 1, 4: 4, 5: 7, 6: 0, 7: 3, 8: 6}],
  ["back", {0: 8, 1: 7, 2: 6, 3: 5, 4: 4, 5: 3, 6: 2, 7: 1, 8: 0}]
]);
const ACTIVE_FACE_DISPLAY = document.getElementById("activeFace");
const QR_POPUP_CONTAINER = document.getElementById("qrPopup");
const CLOSE_QR_POPUP_BTN = document.getElementById("closePopupBtn");
const COPY_TO_CLIPBOARD_BTN = document.getElementById("copyToClipboardBtn");
const POPUP_COPIED = document.getElementById("copyConfirm");
const COPY_TEXT = document.getElementById("copyURL");

// happens once to set the default-rubix to storage
function initStorage(rubix) {
  toStorage(rubix);
  STORAGE.setItem(STORAGE_THEME_KEY, "light");
}

// on webpage load
function getRubixFromStorage(rubix){
  const theme = STORAGE.getItem(STORAGE_THEME_KEY);
  const storageObject = JSON.parse(STORAGE.getItem(STORAGE_COLOR_KEY));
  const { miniRubixColors, selectedLayer } = storageObject;
  const colorMap = new Map();
  for (let i = 0; i < miniRubixColors.length; i++) {
    const cell = miniRubixColors[i][0];
    const color = miniRubixColors[i][1].name;
    colorMap.set(cell, color);
  }
  rubix.syncRubixToStorage(colorMap, selectedLayer);
  rubixToHTML(rubix);
  // get theme & set theme-toggle checkbox based on light|dark
  // get main-grid-colors from storage 
  // get mini-grids-colors from storage
  // set all the colors in the tables
  // Don't forget: syncRubixToStorage
  setTheme(theme);
}

// set current colors in storage
function toStorage(rubix){
  const mainColorMap = rubix.getCurrentFaceColorMap();
  const miniColorMap = rubix.getAllColorMap();
  const colorObject = {
    "bigRubixColors": [...mainColorMap], // JSON.stringify can't handle Map(), so turn into an array of key-values
    "miniRubixColors": [...miniColorMap],
    "selectedLayer": rubix.activeFace.name
  };
  STORAGE.setItem(STORAGE_COLOR_KEY, JSON.stringify(colorObject));
}

/**
 * 
 * @param {string} theme "light" | "dark"
 */
function setTheme(theme){
  if (theme == "light") {
    document.getElementsByTagName("body")[0].classList.remove("darkmode");
    document.getElementsByTagName("body")[0].classList.add("lightmode");
    THEME_TOGGLE_BTN.setAttribute("src", `img/${THEME_ICON_URL.light}`);
    THEME_TOGGLE_BTN.setAttribute("alt", "light-theme-sun");
    THEME_TOGGLE_BTN.classList.add("light");
    THEME_TOGGLE_BTN.classList.remove("dark");
    SHARE_ICON_BTN.classList.add("light");
    SHARE_ICON_BTN.classList.remove("dark");
  } else {
    document.getElementsByTagName("body")[0].classList.remove("lightmode");
    document.getElementsByTagName("body")[0].classList.add("darkmode");
    THEME_TOGGLE_BTN.setAttribute("src", `img/${THEME_ICON_URL.dark}`);
    THEME_TOGGLE_BTN.setAttribute("alt", "dark-theme-moon");
    THEME_TOGGLE_BTN.classList.add("dark");
    THEME_TOGGLE_BTN.classList.add("light");
    SHARE_ICON_BTN.classList.add("dark");
    SHARE_ICON_BTN.classList.remove("light");
  }
  STORAGE.setItem(STORAGE_THEME_KEY, theme);
}

// now handles the 3 edgecases mentioned at rubixToHTML()
function bigRubixToHTML(rubix) {
  const layer = rubix.activeFace.name; // edgecase: "left"(-90°)|"back"(180°)|"right"(90°)
  // new feature: Facename is visible in the view:
  ACTIVE_FACE_DISPLAY.innerText = layer;
  const colorMap = rubix.getCurrentFaceColorMap();
  let cell;
  // console.log(colorMap);
  for (let i = 0; i < 9; i++) {
    switch(layer){
      case "left":
        cell = document.getElementById(`cell_${MAIN_FACE_EDGECASE_REMAPPINGS.get("left")[i]}`);
        break;
      case "right":
        cell = document.getElementById(`cell_${MAIN_FACE_EDGECASE_REMAPPINGS.get("right")[i]}`);
        break;
      case "back":
        cell = document.getElementById(`cell_${MAIN_FACE_EDGECASE_REMAPPINGS.get("back")[i]}`);
        break;
      default: 
        cell = document.getElementById(`cell_${i}`);
        break;
    }
    const color = colorMap.get(`cell_${i}`)["hex"];
    cell.style.backgroundColor = color;
  }
}

/**
 * note on the bad implementation:
 * Toggling UI-elements based on previousFace - currentFace is a bad implementation,
 * it caused a glitch where on certain user behavior or edgecases (eg. shuffle, select other face, ... (repeat N*))
 * multiple (all) mini-table borders could display at the same time, it would be resolved by clicking on one of the
 * mini-tables with a border and then clicking away removing that border
 */
function miniRubixToHTML(rubix) {
  // selected table-border feature
  // bad:
  // const previousMiniTable = document.getElementById(rubix.previousFace.letter); // remove border from previousFace
  // previousMiniTable.classList.remove("miniTableSelected");

  // good:
  // todo: queryselector minitables class foreach-classlist.remove
  const miniTables = document.getElementsByClassName("mini-table");
  for (const miniTable of miniTables) {
    miniTable.classList.remove("miniTableSelected");
  }

  const selectedMiniTable = document.getElementById(rubix.activeFace.letter); // add border to selected face
  selectedMiniTable.classList.add("miniTableSelected");
  // set all mini-table cell colors based on the rubix
  const colorMap = rubix.getAllColorMap();
  for (const [key, value] of colorMap.entries()) {
    const cell = document.getElementById(key);
    const color = value["hex"];
    cell.style.backgroundColor = color;
  }
}

// ###############################################
// There are 3 edgecases in the player-view
// issue visualisation: case clicked col-1-left
//       C
// red red green
// red red green
// red red green
// 
// behavior is correct, but the view is confusing, the player moves row-1 left, but sees col-3 change
// active-face has to be bespoke-rotated dependant on the 3 edge-case-faces(C,D,A)
// bigRubixToHTML needs to handle the 3 edgecases (E,D -> 90°, A -> 180°)
// run the program, select C and click col-1-left a few times to see the issue
// ###############################################
function rubixToHTML(rubix){
  bigRubixToHTML(rubix);
  miniRubixToHTML(rubix);
  updateUndoArrowState(rubix);
}

function updateUndoArrowState(rubix) {
  const canUndo = rubix.movesList.length > 0;
  if (canUndo) {
    UNDO_ARROW_BTN.classList.remove("undoDisabled");
  } else {
    UNDO_ARROW_BTN.classList.add("undoDisabled");
  }
}


function testRubix(rubix) {
  // rubix.testShiftRow(1);
  // rubix.testShiftColumn(1);
  // rubix.testRotateFront(1) // clockwise front-rotation test
  // rubix.testRotateFront(2) // anti-clockwise front-rotation test
  // rubix.testRotateFront(3) // clockwise front-rotation test from F-perspective
  // rubix.testRotateBack(1) // clockwise back-rotation test
  // rubix.testRotateBack(2) // anti-clockwise back-rotation test
}

function init() {
  const rubix = new RubixCube();
  if (!STORAGE.getItem(STORAGE_COLOR_KEY) || !STORAGE.getItem(STORAGE_THEME_KEY)){
    initStorage(rubix);
  }
  getRubixFromStorage(rubix);
  // loop over the tables, can't use 'this' in arrow-functions
  // however the element-ID is needed for onclick handling
  for (let i = 0; i < MINI_TABLES.length; i++) {
    MINI_TABLES[i].onclick = function (event) {
      rubix.changeFace(FACE_MAP.get(event.currentTarget.id));
      toStorage(rubix);
      rubixToHTML(rubix);
    }
  }
  THEME_TOGGLE_BTN.onclick = function (event)  {
    const currentTheme = event.target.alt.slice(0,5);
    if (currentTheme == "light"){
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }
  SOLVE_BTN.onclick = () => {
    if(confirm(SOLVE_WARNING)) {
      rubix.reset();
      toStorage(rubix);
      rubixToHTML(rubix);
    }
  }
  SHUFFLE_BTN.onclick = () => {
    if (confirm(SHUFFLE_WARNING)){
      rubix.shuffle();
      toStorage(rubix);
      rubixToHTML(rubix);
    }
  }
  // set all arrows onclick
  for (let i = 0; i < ARROW_ID_LIST.length; i++) {
    const id = ARROW_ID_LIST[i];
    const [rowOrCol, numberString, direction] = id.split("_");
    const arrow = document.getElementById(id);
    arrow.onclick = () => {
      if (rowOrCol == "row") {
        rubix.rowColorShift(Number(numberString), direction);
      }
      if (rowOrCol == "col"){
        rubix.colColorShift(Number(numberString), direction);
      }
      toStorage(rubix);
      rubixToHTML(rubix);
    }
  }
  FRONT_CLOCKWISE_BTN.onclick = () => {
    rubix.rotateFront("clockwise");
    toStorage(rubix);
    rubixToHTML(rubix);
  };
  FRONT_ANTI_BTN.onclick = () => { 
    rubix.rotateFront("anti-clockwise");
    toStorage(rubix);
    rubixToHTML(rubix);
  };
  BACK_CLOCKWISE_BTN.onclick = () => { 
    rubix.rotateBack("clockwise");
    toStorage(rubix);
    rubixToHTML(rubix);
  };
  BACK_ANTI_BTN.onclick = () => { 
    rubix.rotateBack("anti-clockwise");
    toStorage(rubix);
    rubixToHTML(rubix);
  };
  // better habbits, suggestion via Claude:
  HINT_TOGGLE_CB.addEventListener("change", (event) => {
    // rubixHintsContainer selectContainer
    if (event.target.checked) {
      document.getElementById("rubixHintsContainer").classList.remove("hidden");
      document.getElementById("selectContainer").classList.remove("hidden");
    } else {
      document.getElementById("rubixHintsContainer").classList.add("hidden");
      document.getElementById("selectContainer").classList.add("hidden");
    }
  });
  HINT_SELECT.addEventListener("change", (event) => {
    const tipIndex = event.target.value -1;
    document.getElementById("rubixHints").innerHTML = TIP_TEXTS[tipIndex];
  });
  UNDO_ARROW_BTN.addEventListener("click", () => {
    rubix.undo();
    toStorage(rubix);
    rubixToHTML(rubix);
  });
  SHARE_ICON_BTN.addEventListener("click", () => {
    QR_POPUP_CONTAINER.classList.remove("hidden");
  });
  CLOSE_QR_POPUP_BTN.addEventListener("click", () => {
    QR_POPUP_CONTAINER.classList.add("hidden");
  });
  COPY_TO_CLIPBOARD_BTN.addEventListener("click", () => {
    POPUP_COPIED.classList.remove("hidden");
    console.log(`Copied to clipboard: ${COPY_TEXT.value}`);
    window.navigator.clipboard.writeText(COPY_TEXT.value);
    // if user feels like spamming the button, it'll show popup again after delay
    setTimeout(() => {
      POPUP_COPIED.classList.add("hidden");
    }, 3000);
  });
}

window.onload = init;