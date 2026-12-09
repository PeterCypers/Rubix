import { Colors } from "./rubixColors.js";
import { RubixCube } from "./rubix.js";

function init() {
  console.log(Colors.RED);
  // Colors.RED
  const rubix = new RubixCube();
  console.log(rubix.activeFace);
  rubix.printFace("A");
  rubix.printRubix();
}

window.onload = init;