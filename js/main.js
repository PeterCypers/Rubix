import { Colors } from "./rubixColors.js";
import { RubixCube } from "./rubix.js";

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

}

window.onload = init;