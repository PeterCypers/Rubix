import { Colors } from "./rubixColors.js";
import { RubixCube } from "./rubix.js";

function init() {
  const rubix = new RubixCube();
  // rubix.testShiftRow(1);
  // rubix.testShiftColumn(1);
}

window.onload = init;