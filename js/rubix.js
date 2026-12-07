/**
 * a single rubixcube square
 */
class RubixSquare {
    color;
    imageString;

    constructor(color){
        this.color = color;
        this.setImageString(color);
    }

    //TODO if using images instead of backgroundcolor
    setImageString(color){
        this.imageString = ""; 
    }
}

/**
 * 1 of 6 rubixcube faces, 
 * contains 9 RubixSquares
 */
class RubixLayer {
    side;
    layerGrid = [
        [null, null, null],
        [null, null, null],
        [null, null, null]
    ];
    constructor(color, side){
        this.side = side;
        // top-row
        this.layerGrid[0][0] = new RubixSquare(color);
        this.layerGrid[0][1] = new RubixSquare(color);
        this.layerGrid[0][2] = new RubixSquare(color);
        // mid-row
        this.layerGrid[1][0] = new RubixSquare(color);
        this.layerGrid[1][1] = new RubixSquare(color);
        this.layerGrid[1][2] = new RubixSquare(color);
        // bottom-row
        this.layerGrid[2][0] = new RubixSquare(color);
        this.layerGrid[2][1] = new RubixSquare(color);
        this.layerGrid[2][2] = new RubixSquare(color);
    }

    changeSide(){

    }
}

class RubixCube {
    front;
    left;
    right;
    top;
    bottom;
    
}
