import { Colors } from "./rubixColors.js";
import { RubixCube } from "./rubix.js";

function init() {
  console.log(Colors.RED);
  // Colors.RED
  const rubix = new RubixCube();
  // rubix.testShiftRow();
  rubix.testShiftColumn();
}

window.onload = init;