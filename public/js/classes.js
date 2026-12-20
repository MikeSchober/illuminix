"use strict"

//class definitions


///////
//challenge
//class definition for objs returned from logic modules

export class Challenge {
    constructor(inst, problem, solution, ui, checkans, psblUndef = true, graded = true) {
        this.inst = inst;
        this.problem = problem;
        this.solution = solution;
        this.ui = ui;
        this.checkans = checkans;
        this.psblUndef = psblUndef;
        this.graded = graded;
    };
};

//end challenge
///////



//////////////
//class definitions for each topic

///////
//matrix

//matrix entry
export class Entry {
    constructor(value, color = undefined) {
        this.value = value;
        this.color = color;
    }
};

//matrices
export class Matrix {
    constructor(maxDigits = 2, rows = undefined, cols = undefined) {
        this.rows = rows;
        this.cols = cols;
        this.grid = undefined;
        this.disc = undefined;

        //if rows and cols defined, build random matrix of that size
        //if all args undefined or invalid set of args, build random-sized matrix
        this.genRandom(maxDigits);

    };

    ///////
    //instance methods

    ///
    //methods for use in constructor

    //generates random matix within constructor
    //takes as arg the max number of digits in each matrix entry;
    genRandom(m) {

        if (!this.rows || !this.cols) {
            //random num 1 to 4
            this.rows = Math.ceil(Math.random() * 4);
            this.cols = Math.ceil(Math.random() * 4);
        };

        this.grid = [];
        for (let r = 0; r < this.rows; r++) {
            let newRow = [];
            for (let c = 0; c < this.cols; c++) {

                //random num 0 to 99 (exclusive of 100)
                let entry = new Entry(Math.floor(Math.random() * (10 ** m)));
                newRow.push(entry);

            };
            this.grid.push(newRow)
        };

    };

    //end methods for use in constructor
    ///

    //method for use when need to build user-input matrix into matrix object (matrix instantiated, then this called with nested arrays as arg)
    //takes nested array and builds it into matrix grid containing Entry objects
    //takes nested array as arg ex: [[1,2,3], [,4,5,6]]
    //also validates input matrix
    gridToMatrix(g) {

        this.grid = [];
        let rowLength = 0;

        for (let r = 0; r < g.length; r++) {
            let newRow = [];

            //validating valid matrix
            if (rowLength === 0) {
                rowLength = g[r].length;
            } else {
                if (rowLength !== g[r].length) throw new Error("Invalid matrix!");
            };

            for (let c = 0; c < g[r].length; c++) {

                let entry = new Entry(g[r][c]);
                newRow.push(entry);

            };
            this.grid.push(newRow)
        };

        //defines grid size
        //assumes all rows are of equal length (already validated)
        this.rows = this.grid.length
        this.cols = this.grid[0].length

    };

    //method to build and return dom element for display in browser
    //adds color class to each entry as it builds the matrix, if defined
    //returns div element (dom obj)
    domPrint() {

        const container = document.createElement('div');
        container.classList.add('outer-matrix');

        let sb = document.createElement('span');
        sb.innerText = '[';
        sb.classList.add('sb');
        let eb = document.createElement('span');
        eb.innerText = ']';
        eb.classList.add('eb');

        const innerContainer = document.createElement('div');
        innerContainer.classList.add('matrix');

        for (let r = 0; r < this.rows; r++) {
            let newRow = document.createElement('div');

            for (let c = 0; c < this.cols; c++) {
                const rowEntry = document.createElement('span');
                let e;
                ((this.grid[r][c].value < 10) && (this.grid[r][c].value >= 0)) ? (e = ` ${this.grid[r][c].value}`) : (e = this.grid[r][c].value)
                rowEntry.innerText = e;
                if (this.grid[r][c].color) rowEntry.classList.add(this.grid[r][c].color);
                newRow.append(rowEntry);
            };
            innerContainer.append(newRow);
        };

        container.append(sb, innerContainer, eb);

        return container;
    };

    //method to build a random matrix of same size as this matrix
    buildSameSize() {

        return new Matrix(this.rows, this.cols);

    };

    //method to handle scalar multiplication
    scalarMult(scalar) {

    };

    //later... methods to handle rows ops (swapping two rows, multiplying single row by constant, adding/subt one row to/from another)

    //end instance methods
    ///////

    ///////
    //class methods

    //method for matrix addition
    //takes matrix objs as args
    //returns the sum as a single matrix obj
    static addMatrices(m1, m2) {

        //validate that the operation can be done, or return undefined;
        if ((m1.rows !== m2.rows) || (m1.cols !== m2.cols)) return undefined;

        const sumGrid = [];
        for (let r = 0; r < m1.rows; r++) {
            const sumRow = [];
            for (let e = 0; e < m1.cols; e++) {
                sumRow.push(((m1.grid[r][e].value) + (m2.grid[r][e].value)));
            };
            sumGrid.push(sumRow);
        };

        console.log(`sumgrid: ${sumGrid}`);

        const sumMatrix = new Matrix();
        sumMatrix.gridToMatrix(sumGrid);
        return sumMatrix;
    };

    //compare matrices
    //takes matrix objs as args (s = solution matrix) (u = user matrix)
    //if there are any mismatch, highlights mismatch in red on user matrix;
    //returns true if matrices match, false is they dont;
    static compareMatrices(s, u) {

        //before iterating, compare solution matrix and user matrix sizes
        if ((s.rows !== u.rows) || (s.cols !== u.cols)) {

            for (let r = 0; r < u.rows; r++) {
                for (let e = 0; e < u.cols; e++) {
                    u.grid[r][e].color = 'red';
                };
            };

            return false;
        };


        let mismatch = false;

        for (let r = 0; r < s.rows; r++) {
            for (let e = 0; e < s.cols; e++) {
                if (s.grid[r][e].value !== u.grid[r][e].value) {
                    u.grid[r][e].color = 'red';
                    mismatch = true;
                };
            };
        };

        if (!mismatch) {
            return true;
        } else {
            return false;
        };

    };

    //subtMatrices

    //method for matrix multiplication
    //takes matrix objs as args
    //returns the product as a single matrix obj
    static multMatrices(m1, m2) {

        //validate that the operation can be done, or return undefined;
        if (m1.cols !== m2.rows) return undefined;

        const prodGrid = [];
        for (let r = 0; r < m1.rows; r++) {
            const prodRow = [];
            for (let x = 0; x < m2.cols; x++) {

                let rowcolProd = 0;
                for (let e = 0; e < m1.cols; e++) {
                    rowcolProd += ((m1.grid[r][e].value) * (m2.grid[e][x].value));
                };
                prodRow.push(rowcolProd);
            }
            prodGrid.push(prodRow);
        };

        console.log(`prodgrid: ${prodGrid}`);

        const prodMatrix = new Matrix();
        prodMatrix.gridToMatrix(prodGrid);
        return prodMatrix;

    };

    //end class methods
    ///////

};

//end matrix
///////



///////
//TEMPLATE CLASS DEFINITION

//RECOMMENDED: USE THE ENTRY CLASS THAT IS ALREADY DEFINED;

//MATH OBJECT CLASS DEFINITION;
export class Mathclass {
    constructor() {

    };

    ///////
    //instance methods

    //METHOD TO BUILD AND RETURN DOM ELEMENT TO DISPLAY EACH INSTANCE OF THE MATH OBJECT IN THE BROWSER
    //ADDS COLOR CLASS TO EACH ENTRY AS IT BUILDS THE DOM OBJECT, IF DEFINED;
    //RETURN DOM ELEMENT (div)
    domPrint() {

        //returns div that contains JavaScript-built HTML rendering of instance of the math object

    };

    //end instance methods
    ///////

    ///////
    //class methods

    //end class methods
    ///////

};

//END TEMPLATE
///////
