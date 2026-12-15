import { Colors } from "./rubixColors.js";
import { Layers } from "./rubixLayers.js";
import { Directions } from "./directions.js";

// ["", {"color": , "left": "", "right": "", "up": "", "down": "", "clockwise": "", "antiCW": ""}],
export class RubixCube {
    /**
     * Map -> Cel-position : Cel-info(color & rotation-neighbors (by user-rotation-direction))
     * note: rubixConfig.A0.left != Layers.BACK.left as Layers location-neighbors are actual layers
     * not color-successors
     */
    rubixConfig = new Map([
        // TODO: clockwise & anti-clockwise rotations
        // Back Layer (edge-case col-rotation is reversed as visually this layer is upside down)
        ["A0", {"color": Colors.BLUE, "left": ["A0","C6","E8","D2"], "right": ["A0","D2","E8","C6"], "up": ["A0","F0","E0","B0"], "down": ["A0","B0","E0","F0"], "clockwise": ["A0","A6","A8","A2"], "antiCW": ["A0","A2","A8","A6"]}],
        ["A1", {"color": Colors.BLUE, "left": ["A1","C3","E7","D5"], "right": ["A1","D5","E7","C3"], "up": ["A1","F1","E1","B1"], "down": ["A1","B1","E1","F1"], "clockwise": ["A1","A3","A7","A5"], "antiCW": ["A1","A5","A7","A3"]}],
        ["A2", {"color": Colors.BLUE, "left": ["A2","C0","E6","D8"], "right": ["A2","D8","E6","C0"], "up": ["A2","F2","E2","B2"], "down": ["A2","B2","E2","F2"], "clockwise": ["A","A0","A","A"], "antiCW": ["","A8","",""]}],
        ["A3", {"color": Colors.BLUE, "left": ["A3","C7","E5","D1"], "right": ["A3","D1","E5","C7"], "up": ["A3","F3","E3","B3"], "down": ["A3","B3","E3","F3"], "clockwise": ["A","A7","A","A"], "antiCW": ["","A1","",""]}],
        ["A4", {"color": Colors.BLUE, "left": ["A4","C4","E4","D4"], "right": ["A4","D4","E4","C4"], "up": ["A4","F4","E4","B4"], "down": ["A4","B4","E4","F4"], "clockwise": ["A","A4","A","A"], "antiCW": ["","A4","",""]}],
        ["A5", {"color": Colors.BLUE, "left": ["A5","C1","E3","D7"], "right": ["A5","D7","E3","C1"], "up": ["A5","F5","E5","B5"], "down": ["A5","B5","E5","F5"], "clockwise": ["A","A1","A","A"], "antiCW": ["","A7","",""]}],
        ["A6", {"color": Colors.BLUE, "left": ["A6","C8","E2","D0"], "right": ["A6","D0","E2","C8"], "up": ["A6","F6","E6","B6"], "down": ["A6","B6","E6","F6"], "clockwise": ["A","A8","A","A"], "antiCW": ["","A0","",""]}],
        ["A7", {"color": Colors.BLUE, "left": ["A7","C5","E1","D3"], "right": ["A7","D3","E1","C5"], "up": ["A7","F7","E7","B7"], "down": ["A7","B7","E7","F7"], "clockwise": ["A","A5","A","A"], "antiCW": ["","A3","",""]}],
        ["A8", {"color": Colors.BLUE, "left": ["A8","C2","E0","D6"], "right": ["A8","D6","E0","C2"], "up": ["A8","F8","E8","B8"], "down": ["A8","B8","E8","F8"], "clockwise": ["A","A2","A","A"], "antiCW": ["","A6","",""]}],
        // Top Layer (row-rotation edge-case)
        ["B0", {"color": Colors.YELLOW, "left": ["B0","D0","F8","C0"], "right": ["B0","C0","F8","D0"], "up": ["B0","E0","F0","A0"], "down": ["B0","A0","F0","E0"], "clockwise": ["B0","B6","B8","B2"], "antiCW": ["B0","B2","B8","B6"]}],
        ["B1", {"color": Colors.YELLOW, "left": ["B1","D1","F7","C1"], "right": ["B1","C1","F7","D1"], "up": ["B1","E1","F1","A1"], "down": ["B1","A1","F1","E1"], "clockwise": ["B1","B3","B7","B5"], "antiCW": ["B1","B5","B7","B3"]}],
        ["B2", {"color": Colors.YELLOW, "left": ["B2","D2","F6","C2"], "right": ["B2","C2","F6","D2"], "up": ["B2","E2","F2","A2"], "down": ["B2","A2","F2","E2"], "clockwise": ["","B0","",""], "antiCW": ["","B8","",""]}],
        ["B3", {"color": Colors.YELLOW, "left": ["B3","D3","F5","C3"], "right": ["B3","C3","F5","D3"], "up": ["B3","E3","F3","A3"], "down": ["B3","A3","F3","E3"], "clockwise": ["","B7","",""], "antiCW": ["","B1","",""]}],
        ["B4", {"color": Colors.YELLOW, "left": ["B4","D4","F4","C4"], "right": ["B4","C4","F4","D4"], "up": ["B4","E4","F4","A4"], "down": ["B4","A4","F4","E4"], "clockwise": ["","B4","",""], "antiCW": ["","B4","",""]}],
        ["B5", {"color": Colors.YELLOW, "left": ["B5","D5","F3","C5"], "right": ["B5","C5","F3","D5"], "up": ["B5","E5","F5","A5"], "down": ["B5","A5","F5","E5"], "clockwise": ["","B1","",""], "antiCW": ["","B7","",""]}],
        ["B6", {"color": Colors.YELLOW, "left": ["B6","D6","F2","C6"], "right": ["B6","C6","F2","D6"], "up": ["B6","E6","F6","A6"], "down": ["B6","A6","F6","E6"], "clockwise": ["","B8","",""], "antiCW": ["","B0","",""]}],
        ["B7", {"color": Colors.YELLOW, "left": ["B7","D7","F1","C7"], "right": ["B7","C7","F1","D7"], "up": ["B7","E7","F7","A7"], "down": ["B7","A7","F7","E7"], "clockwise": ["","B5","",""], "antiCW": ["","B3","",""]}],
        ["B8", {"color": Colors.YELLOW, "left": ["B8","D8","F0","C8"], "right": ["B8","C8","F0","D8"], "up": ["B8","E8","F8","A8"], "down": ["B8","A8","F8","E8"], "clockwise": ["","B2","",""], "antiCW": ["","B6","",""]}],
        // Left Layer (column-rotation edge-case)
        ["C0", {"color": Colors.RED, "left": ["C0","E6","D8","A2"], "right": ["C0","A2","D8","E6"], "up": ["C0","F8","D0","B0"], "down": ["C0","B0","D0","F8"], "clockwise": ["C0","C6","C8","C2"], "antiCW": ["C0","C2","C8","C6"]}],
        ["C1", {"color": Colors.RED, "left": ["C1","E3","D7","A5"], "right": ["C1","A5","D7","E3"], "up": ["C1","F7","D1","B1"], "down": ["C1","B1","D1","F7"], "clockwise": ["C1","C3","C7","C5"], "antiCW": ["C1","C5","C7","C3"]}],
        ["C2", {"color": Colors.RED, "left": ["C2","E0","D6","A8"], "right": ["C2","A8","D6","E0"], "up": ["C2","F6","D2","B2"], "down": ["C2","B2","D2","F6"], "clockwise": ["","C0","",""], "antiCW": ["","C8","",""]}],
        ["C3", {"color": Colors.RED, "left": ["C3","E7","D5","A1"], "right": ["C3","A1","D5","E7"], "up": ["C3","F5","D3","B3"], "down": ["C3","B3","D3","F5"], "clockwise": ["","C7","",""], "antiCW": ["","C1","",""]}],
        ["C4", {"color": Colors.RED, "left": ["C4","E4","D4","A4"], "right": ["C4","A4","D4","E4"], "up": ["C4","F4","D4","B4"], "down": ["C4","B4","D4","F4"], "clockwise": ["","C4","",""], "antiCW": ["","C4","",""]}],
        ["C5", {"color": Colors.RED, "left": ["C5","E1","D3","A7"], "right": ["C5","A7","D3","E1"], "up": ["C5","F3","D5","B5"], "down": ["C5","B5","D5","F3"], "clockwise": ["","C1","",""], "antiCW": ["","C7","",""]}],
        ["C6", {"color": Colors.RED, "left": ["C6","E8","D2","A0"], "right": ["C6","A0","D2","E8"], "up": ["C6","F2","D6","B6"], "down": ["C6","B6","D6","F2"], "clockwise": ["","C8","",""], "antiCW": ["","C0","",""]}],
        ["C7", {"color": Colors.RED, "left": ["C7","E5","D1","A3"], "right": ["C7","A3","D1","E5"], "up": ["C7","F1","D7","B7"], "down": ["C7","B7","D7","F1"], "clockwise": ["","C5","",""], "antiCW": ["","C3","",""]}],
        ["C8", {"color": Colors.RED, "left": ["C8","E2","D0","A6"], "right": ["C8","A6","D0","E2"], "up": ["C8","F0","D8","B8"], "down": ["C8","B8","D8","F0"], "clockwise": ["","C2","",""], "antiCW": ["","C6","",""]}],
        // Right Layer (column-rotation edge-case)
        ["D0", {"color": Colors.ORANGE, "left": ["D0","A6","C8","E2"], "right": ["D0","E2","C8","A6"], "up": ["D0","F8","C0","B0"], "down": ["D0","B0","C0","F8"], "clockwise": ["D0","D6","D8","D2"], "antiCW": ["D0","D2","D8","D6"]}],
        ["D1", {"color": Colors.ORANGE, "left": ["D1","A3","C7","E5"], "right": ["D1","E5","C7","A3"], "up": ["D1","F7","C1","B1"], "down": ["D1","B1","C1","F7"], "clockwise": ["D1","D3","D7","D5"], "antiCW": ["D1","D5","D7","D3"]}],
        ["D2", {"color": Colors.ORANGE, "left": ["D2","A0","C6","E8"], "right": ["D2","E8","C6","A0"], "up": ["D2","F6","C2","B2"], "down": ["D2","B2","C2","F6"], "clockwise": ["","D0","",""], "antiCW": ["","D8","",""]}],
        ["D3", {"color": Colors.ORANGE, "left": ["D3","A7","C5","E1"], "right": ["D3","E1","C5","A7"], "up": ["D3","F5","C3","B3"], "down": ["D3","B3","C3","F5"], "clockwise": ["","D7","",""], "antiCW": ["","D1","",""]}],
        ["D4", {"color": Colors.ORANGE, "left": ["D4","A4","C4","E4"], "right": ["D4","E4","C4","A4"], "up": ["D4","F4","C4","B4"], "down": ["D4","B4","C4","F4"], "clockwise": ["","D4","",""], "antiCW": ["","D4","",""]}],
        ["D5", {"color": Colors.ORANGE, "left": ["D5","A1","C3","E7"], "right": ["D5","E7","C3","A1"], "up": ["D5","F3","C5","B5"], "down": ["D5","B5","C5","F3"], "clockwise": ["","D1","",""], "antiCW": ["","D7","",""]}],
        ["D6", {"color": Colors.ORANGE, "left": ["D6","A8","C2","E0"], "right": ["D6","E0","C2","A8"], "up": ["D6","F2","C6","B6"], "down": ["D6","B6","C6","F2"], "clockwise": ["","D8","",""], "antiCW": ["","D0","",""]}],
        ["D7", {"color": Colors.ORANGE, "left": ["D7","A5","C1","E3"], "right": ["D7","E3","C1","A5"], "up": ["D7","F1","C7","B7"], "down": ["D7","B7","C7","F1"], "clockwise": ["","D5","",""], "antiCW": ["","D3","",""]}],
        ["D8", {"color": Colors.ORANGE, "left": ["D8","A2","C0","E6"], "right": ["D8","E6","C0","A2"], "up": ["D8","F0","C8","B8"], "down": ["D8","B8","C8","F0"], "clockwise": ["","D2","",""], "antiCW": ["","D6","",""]}],
        // Front Layer
        ["E0", {"color": Colors.GREEN, "left": ["E0","D6","A8","C2"], "right": ["E0","C2","A8","D6"], "up": ["E0","F0","A0","B0"], "down": ["E0","B0","A0","F0"], "clockwise": ["E0","E6","E8","E2"], "antiCW": ["E0","E2","E8","E6"]}],
        ["E1", {"color": Colors.GREEN, "left": ["E1","D3","A7","C5"], "right": ["E1","C5","A7","D3"], "up": ["E1","F1","A1","B1"], "down": ["E1","B1","A1","F1"], "clockwise": ["E1","E3","E7","E5"], "antiCW": ["E1","E5","E7","E3"]}],
        ["E2", {"color": Colors.GREEN, "left": ["E2","D0","A6","C8"], "right": ["E2","C8","A6","D0"], "up": ["E2","F2","A2","B2"], "down": ["E2","B2","A2","F2"], "clockwise": ["","E0","",""], "antiCW": ["","E8","",""]}],
        ["E3", {"color": Colors.GREEN, "left": ["E3","D7","A5","C1"], "right": ["E3","C1","A5","D7"], "up": ["E3","F3","A3","B3"], "down": ["E3","B3","A3","F3"], "clockwise": ["","E7","",""], "antiCW": ["","E1","",""]}],
        ["E4", {"color": Colors.GREEN, "left": ["E4","D4","A4","C4"], "right": ["E4","C4","A4","D4"], "up": ["E4","F4","A4","B4"], "down": ["E4","B4","A4","F4"], "clockwise": ["","E4","",""], "antiCW": ["","E4","",""]}],
        ["E5", {"color": Colors.GREEN, "left": ["E5","D1","A3","C7"], "right": ["E5","C7","A3","D1"], "up": ["E5","F5","A5","B5"], "down": ["E5","B5","A5","F5"], "clockwise": ["","E1","",""], "antiCW": ["","E7","",""]}],
        ["E6", {"color": Colors.GREEN, "left": ["E6","D8","A2","C0"], "right": ["E6","C0","A2","D8"], "up": ["E6","F6","A6","B6"], "down": ["E6","B6","A6","F6"], "clockwise": ["","E8","",""], "antiCW": ["","E0","",""]}],
        ["E7", {"color": Colors.GREEN, "left": ["E7","D5","A1","C3"], "right": ["E7","C3","A1","D5"], "up": ["E7","F7","A7","B7"], "down": ["E7","B7","A7","F7"], "clockwise": ["","E5","",""], "antiCW": ["","E3","",""]}],
        ["E8", {"color": Colors.GREEN, "left": ["E8","D2","A0","C6"], "right": ["E8","C6","A0","D2"], "up": ["E8","F8","A8","B8"], "down": ["E8","B8","A8","F8"], "clockwise": ["","E2","",""], "antiCW": ["","E6","",""]}],
        // Bottom Layer (row-rotation edge-case)
        ["F0", {"color": Colors.WHITE, "left": ["F0","D8","B8","C8"], "right": ["F0","C8","B8","D8"], "up": ["F0","A0","B0","E0"], "down": ["F0","E0","B0","A0"], "clockwise": ["F0","F6","F8","F2"], "antiCW": ["F0","F2","F8","F6"]}],
        ["F1", {"color": Colors.WHITE, "left": ["F1","D7","B7","C7"], "right": ["F1","C7","B7","D7"], "up": ["F1","A1","B1","E1"], "down": ["F1","E1","B1","A1"], "clockwise": ["F1","F3","F7","F5"], "antiCW": ["F1","F5","F7","F3"]}],
        ["F2", {"color": Colors.WHITE, "left": ["F2","D6","B6","C6"], "right": ["F2","C6","B6","D6"], "up": ["F2","A2","B2","E2"], "down": ["F2","E2","B2","A2"], "clockwise": ["","F0","",""], "antiCW": ["","F8","",""]}],
        ["F3", {"color": Colors.WHITE, "left": ["F3","D5","B5","C5"], "right": ["F3","C5","B5","D5"], "up": ["F3","A3","B3","E3"], "down": ["F3","E3","B3","A3"], "clockwise": ["","F7","",""], "antiCW": ["","F1","",""]}],
        ["F4", {"color": Colors.WHITE, "left": ["F4","D4","B4","C4"], "right": ["F4","C4","B4","D4"], "up": ["F4","A4","B4","E4"], "down": ["F4","E4","B4","A4"], "clockwise": ["","F4","",""], "antiCW": ["","F4","",""]}],
        ["F5", {"color": Colors.WHITE, "left": ["F5","D3","B3","C3"], "right": ["F5","C3","B3","D3"], "up": ["F5","A5","B5","E5"], "down": ["F5","E5","B5","A5"], "clockwise": ["","F1","",""], "antiCW": ["","F7","",""]}],
        ["F6", {"color": Colors.WHITE, "left": ["F6","D2","B2","C2"], "right": ["F6","C2","B2","D2"], "up": ["F6","A6","B6","E6"], "down": ["F6","E6","B6","A6"], "clockwise": ["","F8","",""], "antiCW": ["","F0","",""]}],
        ["F7", {"color": Colors.WHITE, "left": ["F7","D1","B1","C1"], "right": ["F7","C1","B1","D1"], "up": ["F7","A7","B7","E7"], "down": ["F7","E7","B7","A7"], "clockwise": ["","F5","",""], "antiCW": ["","F3","",""]}],
        ["F8", {"color": Colors.WHITE, "left": ["F8","D0","B0","C0"], "right": ["F8","C0","B0","D0"], "up": ["F8","A8","B8","E8"], "down": ["F8","E8","B8","A8"], "clockwise": ["","F2","",""], "antiCW": ["","F6","",""]}],
    ]);
    neighborRotationMap = new Map([
        // Columns
        ["col-1-up", Directions.ANTI_CLOCKWISE],
        ["col-1-down", Directions.CLOCKWISE],
        ["col-3-up", Directions.CLOCKWISE],
        ["col-3-down", Directions.ANTI_CLOCKWISE],
        // Rows
        ["row-1-left", Directions.CLOCKWISE],
        ["row-1-right", Directions.ANTI_CLOCKWISE],
        ["row-3-left", Directions.ANTI_CLOCKWISE],
        ["row-3-right", Directions.CLOCKWISE]
    ]);
    layerRowColMap = new Map([
        ["A", {"row_1": ["A6", "A7", "A8"], "row_2": ["A3", "A4", "A5"], "row_3": ["A0", "A1", "A2"], "col_1": ["A2", "A5", "A8"], "col_2": ["A1", "A4", "A7"], "col_3": ["A0", "A3", "A6"]}],
        ["B", {"row_1": ["B0", "B1", "B2"], "row_2": ["B3", "B4", "B5"], "row_3": ["B6", "B7", "B8"], "col_1": ["B0", "B3", "B6"], "col_2": ["B1", "B4", "B7"], "col_3": ["B2", "B5", "B8"]}],
        ["C", {"row_1": ["C2", "C5", "C8"], "row_2": ["C1", "C4", "C7"], "row_3": ["C0", "C3", "C6"], "col_1": ["C0", "C1", "C2"], "col_2": ["C3", "C4", "C5"], "col_3": ["C6", "C7", "C8"]}],
        ["D", {"row_1": ["D0", "D3", "D6"], "row_2": ["D1", "D4", "D7"], "row_3": ["D2", "D5", "D8"], "col_1": ["D6", "D7", "D8"], "col_2": ["D3", "D4", "D5"], "col_3": ["D0", "D1", "D2"]}],
        ["E", {"row_1": ["E0", "E1", "E2"], "row_2": ["E3", "E4", "E5"], "row_3": ["E6", "E7", "E8"], "col_1": ["E0", "E3", "E6"], "col_2": ["E1", "E4", "E7"], "col_3": ["E2", "E5", "E8"]}],
        ["F", {"row_1": ["F0", "F1", "F2"], "row_2": ["F3", "F4", "F5"], "row_3": ["F6", "F7", "F8"], "col_1": ["F0", "F3", "F6"], "col_2": ["F1", "F4", "F7"], "col_3": ["F2", "F5", "F8"]}],
    ]);
    // extremely bespoke safe rotation rows for layer-rotation (least convoluted solution I could figure out)
    safeRotationMap = new Map([
        ["A", {"clockwise-front": {"faceName": "top", "rowNr": 1, "colNr": null, "direction": "left"}, "anti-clockwise-front": {"faceName": "top", "rowNr": 1, "colNr": null, "direction": "right"}, "clockwise-back": {"faceName": "top", "rowNr": 1, "colNr": null, "direction": "right"}, "anti-clockwise-back": {"faceName": "top", "rowNr": 1, "colNr": null, "direction": "left"}}],
        ["B", {"clockwise-front": {"faceName": "front", "rowNr": 1, "colNr": null, "direction": "left"}, "anti-clockwise-front": {"faceName": "front", "rowNr": 1, "colNr": null, "direction": "right"}, "clockwise-back": {"faceName": "front", "rowNr": 1, "colNr": null, "direction": "right"}, "anti-clockwise-back": {"faceName": "front", "rowNr": 1, "colNr": null, "direction": "left"}}],
        // C & D & F are edge-cases and the reason why this Map is required, and left-neighbor rotation isn't possible (C0,C1,C2 edge not connected to face-B)
        ["C", {"clockwise-front": {"faceName": "top", "rowNr": null, "colNr": 1, "direction": "down"}, "anti-clockwise-front": {"faceName": "top", "rowNr": null, "colNr": 1, "direction": "up"}, "clockwise-back": {"faceName": "top", "rowNr": null, "colNr": 1, "direction": "up"}, "anti-clockwise-back": {"faceName": "top", "rowNr": null, "colNr": 1, "direction": "down"}}],
        ["D", {"clockwise-front": {"faceName": "top", "rowNr": null, "colNr": 3, "direction": "up"}, "anti-clockwise-front": {"faceName": "top", "rowNr": null, "colNr": 3, "direction": "down"}, "clockwise-back": {"faceName": "top", "rowNr": null, "colNr": 3, "direction": "down"}, "anti-clockwise-back": {"faceName": "top", "rowNr": null, "colNr": 3, "direction": "up"}}],
        ["E", {"clockwise-front": {"faceName": "top", "rowNr": 3, "colNr": null, "direction": "right"}, "anti-clockwise-front": {"faceName": "top", "rowNr": 3, "colNr": null, "direction": "left"}, "clockwise-back": {"faceName": "top", "rowNr": 3, "colNr": null, "direction": "left"}, "anti-clockwise-back": {"faceName": "top", "rowNr": 3, "colNr": null, "direction": "right"}}],
        ["F", {"clockwise-front": {"faceName": "front", "rowNr": 3, "colNr": null, "direction": "right"}, "anti-clockwise-front": {"faceName": "front", "rowNr": 3, "colNr": null, "direction": "left"}, "clockwise-back": {"faceName": "front", "rowNr": 3, "colNr": null, "direction": "left"}, "anti-clockwise-back": {"faceName": "front", "rowNr": 3, "colNr": null, "direction": "right"}}]

    ]);
    activeFace = Layers.FRONT;
    previousFace = Layers.FRONT; // needed to toggle off the mini-table border when selecting another face
    /**
     * Effectively a STACK [{face.name, rowNr|colNr, action, direction}]
     * Required for Undo feature => action determines the necesary function-call, direction is the actual direction, undo-funct will swap eg. up=down, left=right,
     * push: on every action, pop on every undo
     */
    movesList = []; // STACK
    undoing = false; // flag so undoing a move doesn't also add itself to the movelist creating an infinite-undo-loop ... a classic

    addMove(faceName, rowOrColNr, functionName, direction) {
        this.movesList.push({faceName, rowOrColNr, functionName, direction});

        // after adding new element, cull old elems
        while (this.movesList.length > 20) {
            this.movesList.shift();
        }
        // console.log(this.movesList); // testing
    }

    undo() {
        const initialActiveFace = this.activeFace.name; // Remember
        const oppositeDirections = new Map([
            ["up", "down"],
            ["down", "up"],
            ["left", "right"],
            ["right", "left"]
            // ["clockwise", "anti-clockwise"], => rotations all call either rowColorShift or colColorShift
        ]);
        // guard, just in case, undo will only work if the list isn't empty
        if (this.movesList.length > 0) {
            this.undoing = true;
            const { faceName, rowOrColNr, functionName, direction } = this.movesList.pop();
            const reverseDirection = oppositeDirections.get(direction);
            // changeFace
            this.changeFace(faceName);
            // call function with the opposite direction
            if (functionName == "colColorShift") {
                this.colColorShift(rowOrColNr, reverseDirection);
            } else { // funct: "rowColorShift"
                this.rowColorShift(rowOrColNr, reverseDirection);
            }
            // return to original rubix-layer
            this.changeFace(initialActiveFace);
            this.undoing = false;
        }
    }

    constructor(){

    }

    reset() {
        for (let i = 0; i < 9; i++) {
            this.rubixConfig.get(`A${i}`).color = Colors.BLUE;
            this.rubixConfig.get(`B${i}`).color = Colors.YELLOW;
            this.rubixConfig.get(`C${i}`).color = Colors.RED;
            this.rubixConfig.get(`D${i}`).color = Colors.ORANGE;
            this.rubixConfig.get(`E${i}`).color = Colors.GREEN;
            this.rubixConfig.get(`F${i}`).color = Colors.WHITE;
        }
    }

    shuffle() {
        // back: A
        // top: B
        // left: C
        // right: D
        // front: E
        // bottom: F
        // Layer-shuffle-sequence:
        const shuffles = ["back", "top", "left", "right", "front", "bottom", "back", "top", "left", "right", "front", "bottom", "back", "top", "left", "right", "front", "bottom", "back", "top", "left", "right", "front", "bottom", "back", "top", "left", "right", "front", "bottom"];

        while (shuffles.length > 0) {
            this.changeFace(shuffles.shift()); // removes 1st element in the list and sets activeFace to that layer
            let colRowSelector = Math.round(Math.random()); // 0 or 1
            let upDownLeftRightRandomIndex = Math.round(Math.random()); // 0 or 1
            let shuffleRowOrColNumber = Math.round(Math.random() * 2) + 1; // 1 or 2 or 3
            let direction;
            // shuffle Row
            if (colRowSelector == 0) {
                direction = ["left", "right"][upDownLeftRightRandomIndex];
                this.rowColorShift(shuffleRowOrColNumber, direction);
            }
            // shuffle Col
            if (colRowSelector == 1) {
                direction = ["up", "down"][upDownLeftRightRandomIndex];
                this.colColorShift(shuffleRowOrColNumber, direction);
            }
        }
    }

    // Color Changing functions
    rowColorShift(rowNr, direction) {
        if (!this.undoing){
            this.addMove(this.activeFace.name, rowNr, "rowColorShift", direction); // for UNDO feature
        }
        // if row1(top) -> also rotate activeFace.up (todo:figure out clock or anti-clockwise)
        // if row3(bottom) -> also rotate activeFace.down (todo:figure out clock or anti-clockwise)
        // ############# Case Edge Rows cause neighbor-layer rotation #############
        let neighborLayerToRotate = null;
        let neighborLayerRotateDirection = null; // clockwise|anti-clockwise
        // Top Row Case -> select upper neighbor
        if (rowNr == 1) {
            neighborLayerToRotate = this.activeFace["up"];
        }
        // Bottom Row Case -> select downward neighbor
        if (rowNr == 3) {
            neighborLayerToRotate = this.activeFace["down"];
        }
        // Determine rotate direction
        if ([1,3].includes(rowNr)) {
            neighborLayerRotateDirection = this.neighborRotationMap.get(`row-${rowNr}-${direction}`);
        }
        // Rotate selected neighbor-layer
        if (neighborLayerToRotate) {
            this.layerColorRotation(neighborLayerToRotate, neighborLayerRotateDirection);
        }
        // ########################################################################
        const cellsInFlux = []; // all cells that will change color
        const activeCells = this.layerRowColMap.get(this.activeFace.letter)[`row_${rowNr}`];
        
        activeCells.forEach((cell) => {
            // these directions can be hardcoded since we're simply going around the rubix and collecting all cells
            cellsInFlux.push(...this.rubixConfig.get(cell)[direction]);
        });
        // new implementation: in-test:
        const x = cellsInFlux.slice(0,4); // shift-successorsList-cell-1
        const y = cellsInFlux.slice(4,8); // shift-successorsList-cell-2
        const z = cellsInFlux.slice(8,12); // shift-successorsList-cell-3

        // To change color an extra buffer-step is required
        // consider: C8(Red) becomes E2(Green) => C8(Green), now A6(Blue) also becomes C8(Green)
        // store all cells in-flux in a newcolormap and change rubixcells after all newcolors are determined
        const newColors = new Map();
        for (let i = 0; i < x.length-1; i++) {
            newColors.set(x[i], this.rubixConfig.get(x[i+1]).color);
            newColors.set(y[i], this.rubixConfig.get(y[i+1]).color);
            newColors.set(z[i], this.rubixConfig.get(z[i+1]).color);
        }
        // handle the last list-elements, last -> first.color
        newColors.set(x[x.length-1], this.rubixConfig.get(x[0]).color);
        newColors.set(y[y.length-1], this.rubixConfig.get(y[0]).color);
        newColors.set(z[z.length-1], this.rubixConfig.get(z[0]).color);
        // finally change colors in the RubixCube
        for (const [cell, newColor] of newColors.entries()) {
            this.rubixConfig.get(cell).color = newColor;
        }
    }

    // this function could be integrated in rowColorShift -> more DRY, less readable
    colColorShift(colNr, direction) {
        if (!this.undoing){
            this.addMove(this.activeFace.name, colNr, "colColorShift", direction); // for UNDO feature
        }
        // if col1(left) -> also rotate activeFace.Left (todo:figure out clock or anti-clockwise)
        // if col3(right) -> also rotate activeFace.right (todo:figure out clock or anti-clockwise)
        // ############# Case Edge Cols cause neighbor-layer rotation #############
        let neighborLayerToRotate = null;
        let neighborLayerRotateDirection = null; // clockwise|anti-clockwise
        // Left Column Case -> select left neighbor
        if (colNr == 1) {
            neighborLayerToRotate = this.activeFace["left"];
        }
        // Right Column Case -> select right neighbor
        if (colNr == 3) {
            neighborLayerToRotate = this.activeFace["right"];
        }
        // Determine rotate direction
        if ([1,3].includes(colNr)) {
            neighborLayerRotateDirection = this.neighborRotationMap.get(`col-${colNr}-${direction}`);
        }
        // Rotate selected neighbor-layer
        if (neighborLayerToRotate) {
            this.layerColorRotation(neighborLayerToRotate, neighborLayerRotateDirection);
        }
        // ########################################################################
        const cellsInFlux = []; // all cells that will change color
        const activeCells = this.layerRowColMap.get(this.activeFace.letter)[`col_${colNr}`];
        
        activeCells.forEach((cell) => {
            // these directions can be hardcoded since we're simply going around the rubix and collecting all cells
            cellsInFlux.push(...this.rubixConfig.get(cell)[direction]);
        });
        const x = cellsInFlux.slice(0,4); // shift-successorsList-cell-1
        const y = cellsInFlux.slice(4,8); // shift-successorsList-cell-2
        const z = cellsInFlux.slice(8,12); // shift-successorsList-cell-3

        // To change color an extra buffer-step is required
        // consider: C8(Red) becomes E2(Green) => C8(Green), now A6(Blue) also becomes C8(Green)
        // store all cells in-flux in a newcolormap and change rubixcells after all newcolors are determined
        const newColors = new Map();
        for (let i = 0; i < x.length-1; i++) {
            newColors.set(x[i], this.rubixConfig.get(x[i+1]).color);
            newColors.set(y[i], this.rubixConfig.get(y[i+1]).color);
            newColors.set(z[i], this.rubixConfig.get(z[i+1]).color);
        }
        // handle the last list-elements, last -> first.color
        newColors.set(x[x.length-1], this.rubixConfig.get(x[0]).color);
        newColors.set(y[y.length-1], this.rubixConfig.get(y[0]).color);
        newColors.set(z[z.length-1], this.rubixConfig.get(z[0]).color);
        // finally change colors in the RubixCube
        for (const [cell, newColor] of newColors.entries()) {
            this.rubixConfig.get(cell).color = newColor;
        }
    }
    /**
     *  For rotations it suffices to get(<layerLetter>0), get(<layerLetter>1) as these 2 lists encompass all rotating layer-cells
     * The Rubix-map doesn't even need completing for that reason
     * @param {string} layerLetter example: E refers to layer containing cells E [0-8]
     * @param {string} direction clockwise | anti-clockwise
     */
    layerColorRotation(layerLetter, direction) {
        // Cells in flux
        const groupOne = this.rubixConfig.get(`${layerLetter}0`)[direction];
        const groupTwo = this.rubixConfig.get(`${layerLetter}1`)[direction];
        // Bufferphase
        const newColors = new Map();
        // Buffer-map
        for (let i = 0; i < groupOne.length-1; i++) {
            newColors.set(groupOne[i], this.rubixConfig.get(groupOne[i+1]).color);
            newColors.set(groupTwo[i], this.rubixConfig.get(groupTwo[i+1]).color);
        }
        // Last list-element handling
        newColors.set(groupOne[groupOne.length-1], this.rubixConfig.get(groupOne[0]).color);
        newColors.set(groupTwo[groupTwo.length-1], this.rubixConfig.get(groupTwo[0]).color);
        // Change color
        for (const [cell, newColor] of newColors.entries()) {
            this.rubixConfig.get(cell).color = newColor;
        }
    }
    // helper to sync rubix with storage
    getColorByName(name) {
        switch (name) {
            case "red":
                return Colors.RED;
            case "blue":
                return Colors.BLUE;
            case "green":
                return Colors.GREEN;
            case "yellow":
                return Colors.YELLOW;
            case "orange":
                return Colors.ORANGE;
            case "white":
                return Colors.WHITE;
            default:
                break;
        }
    }

    // Player Action Functions
    changeFace(newFace) {
        this.previousFace = this.activeFace; // remember previous face for mini-table borders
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
    /**
     * temporarily set the activeFace to currentActiveFace.left and rotate col3 up(if clockwise), down(if anti-clockwise)
     * @param {string} rotation clockwise | anti-clockwise
     */
    // {"faceName": "top", "rowNr": 1, "colNr": null, "direction": "left"}
    rotateFront(rotation){
        const initialActiveFace = this.activeFace.name; // Remember where the player is looking to switch back to after rotation
        const mapKey = this.activeFace.letter;
        const objectKey = `${rotation}-front`;
        const { faceName, rowNr, colNr, direction } = this.safeRotationMap.get(mapKey)[objectKey];
        // temporarily move to ideal Layer
        this.changeFace(faceName);
        // use the ideal row|col rotation to achieve layer-rotation
        if (rowNr) {
            this.rowColorShift(rowNr, direction);
        } else if (colNr) {
            this.colColorShift(colNr, direction);
        }
        // return to original rubix-layer
        this.changeFace(initialActiveFace);
    }
    /**
     *
     * @param {string} rotation clockwise | anti-clockwise
     */
    rotateBack(rotation) {
        const initialActiveFace = this.activeFace.name; // Remember
        // Important step for rotate back, we are currently at front, so the Mapkey is this.activeFace.back
        const mapKey = this.activeFace.back;
        const objectKey = `${rotation}-back`;
        const { faceName, rowNr, colNr, direction } = this.safeRotationMap.get(mapKey)[objectKey];
        // temporarily move to ideal Layer
        this.changeFace(faceName);
        // use the ideal row|col rotation to achieve layer-rotation
        if (rowNr) {
            this.rowColorShift(rowNr, direction);
        } else if (colNr) {
            this.colColorShift(colNr, direction);
        }
        // return to original rubix-layer
        this.changeFace(initialActiveFace);
    }

    // some functions use other functions, toHTML is handled in main
    // various movements need to be made without letting the viewer see the changes (ex. face-change for front/back rotation)
    toHTML() {}

    // I need selectedFace & mini-tables cellcolors
    /**
     * used to set the rubixMap & face to reflect data in storage
     * colorstrings need to be converted to Colors before saving to rubixMap
     * 
     * @param {Map<string,string>} miniTablesColorMap cellName(eg.E0) -> colorName("green")
     */
    syncRubixToStorage(miniTablesColorMap, selectedFace) {
        // set active rubix layer to the layer from storage
        this.changeFace(selectedFace);
        // set every cell's Color to the color from storage
        // example key - value => "A0": "blue"
        for (const [key, value] of miniTablesColorMap.entries()) {
            this.rubixConfig.get(key).color = this.getColorByName(value);
        }
    }

    getCurrentFaceColorMap(){
        const colorMap = new Map();
        for (let i = 0; i < 9; i++) {
            colorMap.set(`cell_${i}`, this.rubixConfig.get(`${this.activeFace.letter}${i}`)["color"]);
        }
        return colorMap;
    }

    getAllColorMap(){
        const colorMap = new Map();
        for (const [key, value] of this.rubixConfig.entries()) {
            colorMap.set(key, value.color);
        }
        return colorMap;
    }

    // ---------------------------------------------------------------------------------------------------------------------
    // --------------- TESTING ---------------------------------------------------------------------------------------------
    // ---------------------------------------------------------------------------------------------------------------------
    // Testing Rotations functions (using another program or a physical rubix as control)

    // Test 1: (Rubix-test-expected-outcome.png) (starts from rubix solved-state)
    testShiftRow(testNr) {
        // test 1: front face (E), row 1, left
        // after test expect Rubix to be:
        //                                A
        //                        [blue, blue, blue]
        //                        [blue, blue, blue]
        //                         [red, red, red]
        //         C                      B                           D
        // [red, red, green]    [yellow, yellow, yellow]    [blue, orange, orange]
        // [red, red, green]    [yellow, yellow, yellow]    [blue, orange, orange]
        // [red, red, green]    [yellow, yellow, yellow]    [blue, orange, orange]
        //                                E
        //                     [orange, orange, orange]
        //                      [green, green, green]
        //                      [green, green, green]
        //                                F
        //                      [white, white, white]
        //                      [white, white, white]
        //                      [white, white, white]
        switch(testNr) {
            case 1:
                // Test-case A (Front)
                this.rowColorShift(1, "left");
                this.printRubix();
                break;
            case 2:
                // Test-case B (Left)
                this.changeFace("left")
                this.rowColorShift(1, "left");
                this.printRubix();
                break;
            case 3:
                // Test-case C (Back)
                this.changeFace("back")
                this.rowColorShift(1, "left");
                this.printRubix();
                break;
            case 4:
                // Test-case D (Top)
                this.changeFace("top")
                this.rowColorShift(1, "left");
                this.printRubix();
                break;
            case 5:
                // Test-case E (Bottom)
                this.changeFace("bottom")
                this.rowColorShift(1, "left");
                this.printRubix();
                break;
            default:
                break;
        }
    }

    // Test 2: (Rubix-test-expected-outcome.png)
    testShiftColumn(testNr) {
        // test 1: after running Test 1 from layer-C shift column 3 up (includes row-rotation)
        // this also should rotate E clockwise (use Layer enum to get relationship info see docs > info.txt)
        // use neighborRotationMap to determine rot-direction for neighbor(E) from above step
        // after test expect Rubix to be:
        //                                A
        //                        [blue, blue, blue]
        //                        [blue, blue, blue]
        //                         [red, red, red]
        //         C                      B                           D
        // [red, red, green]    [yellow, yellow, yellow]    [blue, orange, orange]
        // [red, red, green]    [yellow, yellow, yellow]    [blue, orange, orange]
        // [white, white, white]    [red, red, green]       [yellow, yellow, yellow]
        //                                E
        //                      [green, green, orange]
        //                      [green, green, orange]
        //                      [green, green, orange]
        //                                F
        //                      [orange, orange, blue]
        //                      [white, white, white]
        //                      [white, white, white]

        switch(testNr) {
            case 1:
                // Test-case 1 (Left(C) Col-3 after Front(E) Row-1) -> also tests E-rotation
                // shift E-row1-left (to include testing neighbor layer-rotation)
                this.rowColorShift(1, "left");
                // move to left-face
                this.changeFace("left")
                // shift col-3
                this.colColorShift(3, "up");
                this.printRubix();
                break;
            case 2:
                // Test-case 2 (Left(C) Col-1 after Front(E) Row-1) -> also tests A-rotation
                // shift E-row1-left (to include testing neighbor layer-rotation)
                this.rowColorShift(1, "left");
                // move to left-face
                this.changeFace("left")
                // shift col-1
                this.colColorShift(1, "up");
                this.printRubix();
                break;
            case 3:
                // Test-case 1 bottom(F) Col-3 down -> also tests D-rotation
                // shift E-row1-left (to include testing neighbor layer-rotation)
                this.rowColorShift(1, "left");
                // move to bottom-face
                this.changeFace("bottom")
                // shift col-1
                this.colColorShift(3, "down");
                this.printRubix();
                break;
            default:
                break;
        }
    }

    // happens during Test 2
    // rotate is essentially a helperfunction for shiftRow & shiftCol (used for case rowNr or colNr in (1,3))
    testRotate() {
        // test: test front-face clockwise-rotation automatically during Test 2
    }

    // clockwise|anti-clockwise, in both cases a front-face-row rotation is needed to test rotation
    testRotateFront(testNr) {
        console.log(`Before rotation the current layer is: ${this.activeFace.letter}`);
        switch(testNr) {
            // note: this testcase should yield the same rubix-result as testShiftColumn see: docs > "Rubix-test-expected-outcome.png" 
            case 1:
                this.rowColorShift(1, "left");
                this.rotateFront("clockwise");
                this.printRubix();
                break;
            case 2:
                this.rowColorShift(1, "left");
                this.rotateFront("anti-clockwise");
                this.printRubix();
                break;
            case 3:
                // this test currently fails...
                // expect row-1 left shifted(90°) & row 3 right-shifted(180° -> 2 turns)
                this.rowColorShift(1, "left");
                this.rowColorShift(3, "right");
                console.log("changing layer to F for test 3");
                this.changeFace("bottom");
                this.rotateFront("clockwise");
                this.printRubix();
                break;
        }
        console.log(`After rotation the current layer is: ${this.activeFace.letter}`);
        console.log("if before and after differ, something went wrong...");
    }
    // clockwise|anti-clockwise, in both cases a front-face-row rotation is needed to test rotation
    testRotateBack(testNr){
        console.log(`Before rotation the current layer is: ${this.activeFace.letter}`);
        switch(testNr) {
            case 1:
                this.rowColorShift(1, "left");
                this.rotateBack("clockwise");
                this.printRubix();
                break;
            case 2:
                this.rowColorShift(1, "left");
                this.rotateBack("anti-clockwise");
                this.printRubix();
                break;
        }
        console.log(`After rotation the current layer is: ${this.activeFace.letter}`);
        console.log("if before and after differ, something went wrong...");
    }

    printFace(faceLetter) {
        const colors = [];
        for (let i = 0; i < 9; i++) {
            let color = this.rubixConfig.get(`${faceLetter}${i}`).color;
            colors.push(color.name);
        }
        console.log(`## ${faceLetter} ##`);
        console.log(colors[0], colors[1], colors[2]);
        console.log(colors[3], colors[4], colors[5]);
        console.log(colors[6], colors[7], colors[8]);
    }

    printRubix() {
        const letters = ["A", "B", "C", "D", "E", "F"];
        letters.forEach((letter) => this.printFace(letter));
    }
}
