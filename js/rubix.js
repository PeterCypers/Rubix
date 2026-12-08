import { Colors } from "./rubixColors.js";
import { Layers } from "./rubixLayers.js";

// ["", {"color": , "left": "", "right": "", "up": "", "down": "", "clockwise": "", "antiCW": ""}],
class RubixCube {
    /**
     * Map -> Cel-position : Cel-info(color & rotation-neighbors (by user-rotation-direction))
     * note: rubixConfig.A0.left != Layers.BACK.left as Layers location-neighbors are actual layers
     * not color-successors
     */
    rubixConfig = new Map([
        // TODO: clockwise & anti-clockwise rotations
        // Back Layer
        ["A0", {"color": Colors.BLUE, "left": "C6", "right": "D2", "up": "B0", "down": "F0", "clockwise": "", "antiCW": ""}],
        ["A1", {"color": Colors.BLUE, "left": "C3", "right": "D5", "up": "B1", "down": "F1", "clockwise": "", "antiCW": ""}],
        ["A2", {"color": Colors.BLUE, "left": "C0", "right": "D8", "up": "B2", "down": "F2", "clockwise": "", "antiCW": ""}],
        ["A3", {"color": Colors.BLUE, "left": "C7", "right": "D1", "up": "B3", "down": "F3", "clockwise": "", "antiCW": ""}],
        ["A4", {"color": Colors.BLUE, "left": "C4", "right": "D4", "up": "B4", "down": "F4", "clockwise": "", "antiCW": ""}],
        ["A5", {"color": Colors.BLUE, "left": "C1", "right": "D7", "up": "B5", "down": "F5", "clockwise": "", "antiCW": ""}],
        ["A6", {"color": Colors.BLUE, "left": "C8", "right": "D0", "up": "B6", "down": "F6", "clockwise": "", "antiCW": ""}],
        ["A7", {"color": Colors.BLUE, "left": "C5", "right": "D3", "up": "B7", "down": "F7", "clockwise": "", "antiCW": ""}],
        ["A8", {"color": Colors.BLUE, "left": "C2", "right": "D6", "up": "B8", "down": "F8", "clockwise": "", "antiCW": ""}],
        // Top Layer (row-rotation edge-case)
        ["B0", {"color": Colors.YELLOW, "left": "D0", "right": "C0", "up": "E0", "down": "A0", "clockwise": "", "antiCW": ""}],
        ["B1", {"color": Colors.YELLOW, "left": "D1", "right": "C1", "up": "E1", "down": "A1", "clockwise": "", "antiCW": ""}],
        ["B2", {"color": Colors.YELLOW, "left": "D2", "right": "C2", "up": "E2", "down": "A2", "clockwise": "", "antiCW": ""}],
        ["B3", {"color": Colors.YELLOW, "left": "D3", "right": "C3", "up": "E3", "down": "A3", "clockwise": "", "antiCW": ""}],
        ["B4", {"color": Colors.YELLOW, "left": "D4", "right": "C4", "up": "E4", "down": "A4", "clockwise": "", "antiCW": ""}],
        ["B5", {"color": Colors.YELLOW, "left": "D5", "right": "C5", "up": "E5", "down": "A5", "clockwise": "", "antiCW": ""}],
        ["B6", {"color": Colors.YELLOW, "left": "D6", "right": "C6", "up": "E6", "down": "A6", "clockwise": "", "antiCW": ""}],
        ["B7", {"color": Colors.YELLOW, "left": "D7", "right": "C7", "up": "E7", "down": "A7", "clockwise": "", "antiCW": ""}],
        ["B8", {"color": Colors.YELLOW, "left": "D8", "right": "C8", "up": "E8", "down": "A8", "clockwise": "", "antiCW": ""}],
        // Left Layer (column-rotation edge-case)
        ["C0", {"color": Colors.RED, "left": "E6", "right": "A2", "up": "F8", "down": "B0", "clockwise": "", "antiCW": ""}],
        ["C1", {"color": Colors.RED, "left": "E3", "right": "A5", "up": "F7", "down": "B1", "clockwise": "", "antiCW": ""}],
        ["C2", {"color": Colors.RED, "left": "E0", "right": "A8", "up": "F6", "down": "B2", "clockwise": "", "antiCW": ""}],
        ["C3", {"color": Colors.RED, "left": "E7", "right": "A1", "up": "F5", "down": "B3", "clockwise": "", "antiCW": ""}],
        ["C4", {"color": Colors.RED, "left": "E4", "right": "A4", "up": "F4", "down": "B4", "clockwise": "", "antiCW": ""}],
        ["C5", {"color": Colors.RED, "left": "E1", "right": "A7", "up": "F3", "down": "B5", "clockwise": "", "antiCW": ""}],
        ["C6", {"color": Colors.RED, "left": "E8", "right": "A0", "up": "F2", "down": "B6", "clockwise": "", "antiCW": ""}],
        ["C7", {"color": Colors.RED, "left": "E5", "right": "A3", "up": "F1", "down": "B7", "clockwise": "", "antiCW": ""}],
        ["C8", {"color": Colors.RED, "left": "E2", "right": "A6", "up": "F0", "down": "B8", "clockwise": "", "antiCW": ""}],
        // Right Layer (column-rotation edge-case)
        ["D0", {"color": Colors.ORANGE, "left": "A6", "right": "E2", "up": "F8", "down": "B0", "clockwise": "", "antiCW": ""}],
        ["D1", {"color": Colors.ORANGE, "left": "A3", "right": "E5", "up": "F7", "down": "B1", "clockwise": "", "antiCW": ""}],
        ["D2", {"color": Colors.ORANGE, "left": "A0", "right": "E8", "up": "F6", "down": "B2", "clockwise": "", "antiCW": ""}],
        ["D3", {"color": Colors.ORANGE, "left": "A7", "right": "E1", "up": "F5", "down": "B3", "clockwise": "", "antiCW": ""}],
        ["D4", {"color": Colors.ORANGE, "left": "A4", "right": "E4", "up": "F4", "down": "B4", "clockwise": "", "antiCW": ""}],
        ["D5", {"color": Colors.ORANGE, "left": "A1", "right": "E7", "up": "F3", "down": "B5", "clockwise": "", "antiCW": ""}],
        ["D6", {"color": Colors.ORANGE, "left": "A8", "right": "E0", "up": "F2", "down": "B6", "clockwise": "", "antiCW": ""}],
        ["D7", {"color": Colors.ORANGE, "left": "A5", "right": "E3", "up": "F1", "down": "B7", "clockwise": "", "antiCW": ""}],
        ["D8", {"color": Colors.ORANGE, "left": "A2", "right": "E6", "up": "F0", "down": "B8", "clockwise": "", "antiCW": ""}],
        // Front Layer
        ["E0", {"color": Colors.GREEN, "left": "D6", "right": "C2", "up": "F0", "down": "B0", "clockwise": "E6", "antiCW": "E2"}],
        ["E1", {"color": Colors.GREEN, "left": "D3", "right": "C5", "up": "F1", "down": "B1", "clockwise": "E3", "antiCW": "E5"}],
        ["E2", {"color": Colors.GREEN, "left": "D0", "right": "C8", "up": "F2", "down": "B2", "clockwise": "E0", "antiCW": "E8"}],
        ["E3", {"color": Colors.GREEN, "left": "D7", "right": "C1", "up": "F3", "down": "B3", "clockwise": "E7", "antiCW": "E1"}],
        ["E4", {"color": Colors.GREEN, "left": "D4", "right": "C4", "up": "F4", "down": "B4", "clockwise": null, "antiCW": null}],
        ["E5", {"color": Colors.GREEN, "left": "D1", "right": "C7", "up": "F5", "down": "B5", "clockwise": "E1", "antiCW": "E7"}],
        ["E6", {"color": Colors.GREEN, "left": "D8", "right": "C0", "up": "F6", "down": "B6", "clockwise": "E8", "antiCW": "E0"}],
        ["E7", {"color": Colors.GREEN, "left": "D5", "right": "C3", "up": "F7", "down": "B7", "clockwise": "E5", "antiCW": "E3"}],
        ["E8", {"color": Colors.GREEN, "left": "D2", "right": "C6", "up": "F8", "down": "B8", "clockwise": "E2", "antiCW": "E6"}],
        // Bottom Layer (row-rotation edge-case)
        ["F0", {"color": Colors.WHITE, "left": "D8", "right": "C8", "up": "A0", "down": "E0", "clockwise": "", "antiCW": ""}],
        ["F1", {"color": Colors.WHITE, "left": "D7", "right": "C7", "up": "A1", "down": "E1", "clockwise": "", "antiCW": ""}],
        ["F2", {"color": Colors.WHITE, "left": "D6", "right": "C6", "up": "A2", "down": "E2", "clockwise": "", "antiCW": ""}],
        ["F3", {"color": Colors.WHITE, "left": "D5", "right": "C5", "up": "A3", "down": "E3", "clockwise": "", "antiCW": ""}],
        ["F4", {"color": Colors.WHITE, "left": "D4", "right": "C4", "up": "A4", "down": "E4", "clockwise": "", "antiCW": ""}],
        ["F5", {"color": Colors.WHITE, "left": "D3", "right": "C3", "up": "A5", "down": "E5", "clockwise": "", "antiCW": ""}],
        ["F6", {"color": Colors.WHITE, "left": "D2", "right": "C2", "up": "A6", "down": "E6", "clockwise": "", "antiCW": ""}],
        ["F7", {"color": Colors.WHITE, "left": "D1", "right": "C1", "up": "A7", "down": "E7", "clockwise": "", "antiCW": ""}],
        ["F8", {"color": Colors.WHITE, "left": "D0", "right": "C0", "up": "A8", "down": "E8", "clockwise": "", "antiCW": ""}],
    ]);
    activeFace = Layers.FRONT;

    constructor(){

    }
    // Color Changing functions
    rowColorShift(rowNr, direction) {
        // if row1(top) -> also rotate activeFace.up (todo:figure out clock or anti-clockwise)
        // if row3(bottom) -> also rotate activeFace.down (todo:figure out clock or anti-clockwise)
    }

    colColorShift(colNr, direction) {
        // if col1(left) -> also rotate activeFace.Left (todo:figure out clock or anti-clockwise)
        // if col3(right) -> also rotate activeFace.right (todo:figure out clock or anti-clockwise)
    }
    /**
     * 
     * @param {string} layerLetter example: E refers to layer containing cells E [0-8]
     * @param {string} direction 
     */
    layerColorRotation(layerLetter, direction) {

    }
    // Player Action Functions
    changeFace(newFace) {
        switch (newFace) {
            case "front": this.activeFace = Layers.FRONT;
                break;
            case "back": this.activeFace = Layers.BACK;
                break;
            case "left": this.activeFace = Layers.LEFT;
                break;
            case "right": this.activeFace = Layers.RIGHT;
                break;
            case "top": this.activeFace = Layers.TOP;
                break;
            case "bottom": this.activeFace = Layers.BOTTOM;
                break;
            default:
                break;
        }
    }
    // player-actions: select face(changeFace) / rowShift(left/right) / colShift(up/down) / rotateFace(clock/anti) / rotateOppositeFace(clock/anti)

    // TODO: tohtml functions
}
