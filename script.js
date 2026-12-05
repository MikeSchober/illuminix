"use strict"

//class definitions

//matrix entry
class Entry {
    constructor(value, color = undefined) {
        this.value = value;
        this.color = color;
    }
}

//matrices
class Matrix {
    constructor(rows = undefined, cols = undefined) {
        this.rows = rows;
        this.cols = cols;
        this.grid = undefined;
        this.disc = undefined;

        //if rows and cols defined, build random matrix of that size
        //if all args undefined or invalid set of args, build random-sized matrix
        this.genRandom();

    };

    ///////
    //instance methods

    ///
    //methods for use in constructor

    //generates random matix within constructor
    //max two-digit entries
    genRandom() {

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
                let entry = new Entry(Math.floor(Math.random() * 100));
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

        console.log(sumGrid)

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

    //multMatrices


    //end class methods
    ///////

};



const illuminix = (function terraza() {

    ///////
    //global vars

    const opsbox = document.getElementById('ops-box');
    const instbox = document.getElementById('inst-box');
    const ansbox = document.getElementById('ans-div');
    const solutionbox = document.getElementById('solution-div');

    //var holding solution matrix obj
    let solution = undefined;

    //var holding user solution entry
    let userEntry = undefined;

    //vars to hold topic and concept sets for user session
    // let topicSet = undefined;
    // let conceptSet = undefined;

    //var to hold specific problem type for seeAnsCallback
    //needed bc cant add parameter when calling callback from eventlistener
    let specificProblemType = undefined;

    //need to add logic to define these (based on user input before starting...)
    //var holding problem type (matrix, log, graphtrans, etc) (string)
    // let problemType = undefined;
    let generalProblemType = 'matrix';

    //var holding problem-set type (test or not test... bool. false for review, true for test)
    // let testSet = undefined;
    let testSet = true;

    ///////
    //matrix-specific vars

    //vars holding matrix objs
    let mOne = undefined;
    let mTwo = undefined;

    //end matrix-specific vars
    ///////

    //end global vars
    ///////

    ///////
    //functions scoped to the iife

    ///////
    //utility functions

    //seeAnswer btn evtlistener callback function
    function seeSolution() {

        if (specificProblemType === 'matrixadd') {
            solution = Matrix.addMatrices(mOne, mTwo);
        };

        const solutionCard = document.createElement('div');
        solutionCard.id = 'solution-card';

        const sign = document.createElement('span');
        sign.innerText = '=';
        sign.classList.add('sign');

        solutionCard.append(sign, solution.domPrint());
        solutionbox.append(solutionCard);
        clearDisplay(ansbox);

    };

    //input answer evtlistener callback function
    function inputAnswer() {

        if (generalProblemType === 'matrix') {
            buildMatrixAns();
        };

    };

    //function to clear the input dom element of all child elements (used for problem display, answer display, and ans-div)
    //takes are arg the parent DOM element to be cleared
    function clearDisplay(domEl) {

        while (domEl.firstChild) {
            domEl.removeChild(domEl.lastChild);
        };

    };

    //function to display checkAns result
    //takes args... c (bool... true if user answer correct, false if not), d (bool... true to display user answer, false to not);
    //if true, displays text that answer correct; if false, displays user's answer with incorrect part highlighted;
    function displayCheckAns(c, d = true) {

        const solutionCard = document.createElement('div');
        solutionCard.id = 'solution-card';

        const result = document.createElement('div');
        result.classList.add('result');

        if (c) {
            result.innerText = 'Correct!'
            solutionCard.append(result);

        } else {
            result.innerText = 'Incorrect answer';

            const tryagainButton = document.createElement('button');
            tryagainButton.innerText = "Try again!";
            tryagainButton.id = "tryagainbtn";

            solutionCard.append(result, tryagainButton);
        };

        if (generalProblemType = 'matrix') {
            if (d) solutionCard.append(userEntry.domPrint());
        };

        solutionbox.append(solutionCard);
        clearDisplay(ansbox);

        if (document.getElementById('tryagainbtn')) document.getElementById('tryagainbtn').addEventListener('click', tryAgain);


    };

    //callback function for not psbl button
    function opNotPsbl() {

        if (specificProblemType === 'matrixadd') {
            solution = Matrix.addMatrices(mOne, mTwo);
        };

        (solution === undefined) ? displayCheckAns(true, false) : displayCheckAns(false, false);

    };

    //function to generate buttons for the problem ui
    //takes as args: bool for disp of "not psbl"btn, global var for type of problem set (boolean... true for test, false for review), global var for problem type (matrix, log, etc) (string)
    function generateButtons(npBtn, testSet, problemType) {

        //button generation
        if (npBtn) {
            const notPsbl = document.createElement('button');
            notPsbl.innerText = "Operation not possible!";
            notPsbl.id = "not-psbl";
            ansbox.append(notPsbl);

            //assign eventlistener
            notPsbl.addEventListener('click', opNotPsbl);
        };

        if (testSet) {
            const inputAns = document.createElement('button');
            inputAns.innerText = "Input answer";
            inputAns.id = "input-ans";
            ansbox.append(inputAns);

            inputAns.addEventListener('click', inputAnswer);

        } else {
            const seeAns = document.createElement('button');
            seeAns.innerText = "See answer";
            seeAns.id = "see-ans";
            ansbox.append(seeAns);

            seeAns.addEventListener('click', seeSolution);
        };

    };

    //callback function to handle try again button
    function tryAgain() {

        clearDisplay(solutionbox);
        clearDisplay(ansbox);

        inputAnswer();

    };


    //callback function to handle user answer submit
    //resolves answer to boolean, calling displayCheckAns() to display result
    function answerSubmit() {

        if (specificProblemType === 'matrixadd') {
            solution = Matrix.addMatrices(mOne, mTwo);

            let f = document.getElementById('matrix-form');

            let a = [];
            for (let r of f.children) {
                let row = [];
                for (let i of r.querySelectorAll('.form-entry')) {
                    row.push(Number(i.value));
                }
                a.push(row);
            };

            userEntry = new Matrix();
            userEntry.gridToMatrix(a);

            displayCheckAns(Matrix.compareMatrices(solution, userEntry));
        };


    };

    //function to reset the dom and all vars
    function resetAll() {

        clearDisplay(opsbox);
        clearDisplay(instbox);
        clearDisplay(ansbox);
        clearDisplay(solutionbox);

        if (generalProblemType === 'matrix') {
            mOne = undefined;
            mTwo = undefined;
        };

        solution = undefined;
        userEntry = undefined;
        generalProblemType = undefined;
        specificProblemType = undefined;
        testSet = undefined;

    };

    //function to handle skip problem/new problem/reset

    //function to handle solution demonstrate logic

    //end utility functions
    ///////


    ///////
    //matrix-specific functions

    //function to generate matrix addition problem and display it in dom
    function generateMatrixAdd() {

        specificProblemType = 'matrixadd';

        mOne = new Matrix();
        mTwo = mOne.buildSameSize();

        let inst = document.createElement('div');
        inst.innerText = 'Add the following matrices:';
        inst.classList.add('inst');

        let sign = document.createElement('span');
        sign.innerText = '+';
        sign.classList.add('sign');

        // console.log(mOne.domPrint());

        instbox.append(inst);
        opsbox.append(mOne.domPrint(), sign, mTwo.domPrint());
        generateButtons(true, testSet, generalProblemType);
    };


    //callback function for change events on the matrix form size seletcs
    function ansSizeAdj(e) {

        const mForm = document.getElementById('matrix-form');
        const rowSelect = document.getElementById('answer-rows');
        const colSelect = document.getElementById('answer-cols');

        clearDisplay(mForm);

        for (let i = 0; i < Number(rowSelect.value); i++) {

            const formRowDiv = document.createElement('div');
            formRowDiv.classList.add('form-row');

            for (let c = 0; c < Number(colSelect.value); c++) {

                const formInput = document.createElement('input');
                formInput.classList.add('form-entry');
                formInput.type = 'number';
                formInput.required;
                formRowDiv.append(formInput);

            };

            mForm.append(formRowDiv);

        };

        // if (e.target.id === 'answer-rows') {
        //     colSelect.focus()
        // } else {
        //     mForm.querySelector('.form-row').firstChild.focus()
        // };


    };


    //function to allow user to build matrix answer
    //builds blank matrix form in the dom (builds it into ans-div below the problem display)
    function buildMatrixAns() {

        //logic to remove all ans-div content
        clearDisplay(ansbox);

        const formContent = document.createElement('div');
        formContent.id = "form-content";

        const instDiv = document.createElement('div');
        instDiv.id = "inst-div";
        instDiv.innerText = "Select matrix size for answer."

        //row/col selection ui
        const rowColDiv = document.createElement('div');
        rowColDiv.id = "row-col";

        const labelOne = document.createElement('label');
        const labelTwo = document.createElement('label');

        const selectOne = document.createElement('select');
        const optOne = document.createElement('option');
        optOne.value = "1";
        optOne.innerText = "1";
        const optTwo = document.createElement('option');
        optTwo.value = "2";
        optTwo.innerText = "2";
        const optThree = document.createElement('option');
        optThree.value = "3";
        optThree.innerText = "3";
        const optFour = document.createElement('option');
        optFour.value = "4";
        optFour.innerText = "4";
        selectOne.id = "answer-rows";
        selectOne.append(optOne, optTwo, optThree, optFour);
        labelOne.innerText = "Rows:"
        labelOne.append(selectOne);

        const selectTwo = document.createElement('select');
        const secOptOne = document.createElement('option');
        secOptOne.value = "1";
        secOptOne.innerText = "1";
        const secOptTwo = document.createElement('option');
        secOptTwo.value = "2";
        secOptTwo.innerText = "2";
        const secOptThree = document.createElement('option');
        secOptThree.value = "3";
        secOptThree.innerText = "3";
        const secOptFour = document.createElement('option');
        secOptFour.value = "4";
        secOptFour.innerText = "4";
        selectTwo.id = "answer-rows";
        selectTwo.append(secOptOne, secOptTwo, secOptThree, secOptFour);
        selectTwo.id = "answer-cols";
        labelTwo.innerText = "Columns:";
        labelTwo.append(selectTwo);

        rowColDiv.append(labelOne, labelTwo);
        //end row/col selection ui

        //matrix form
        const formDiv = document.createElement('div');
        formDiv.id = 'form-div'
        const sb = document.createElement('span');
        sb.innerText = '[';
        sb.classList.add('form-sb');
        const eb = document.createElement('span');
        eb.innerText = ']';
        eb.classList.add('form-eb');

        const matrixForm = document.createElement('form');
        matrixForm.id = 'matrix-form';
        const formRowDiv = document.createElement('div');
        formRowDiv.classList.add('form-row');
        const formInput = document.createElement('input');
        formInput.classList.add('form-entry');
        formInput.type = 'number';
        formInput.required;
        formRowDiv.append(formInput);
        matrixForm.append(formRowDiv);
        formDiv.append(sb, matrixForm, eb);
        //end matrix form

        const submitButton = document.createElement('button');
        submitButton.innerText = "Submit";
        submitButton.id = "submitbtn";

        formContent.append(instDiv, rowColDiv, formDiv, submitButton);
        ansbox.append(formContent);

        //matrix answer form resize logic
        document.getElementById('answer-rows').addEventListener('change', ansSizeAdj);
        document.getElementById('answer-cols').addEventListener('change', ansSizeAdj);

        document.getElementById('answer-rows').focus();

        document.getElementById('submitbtn').addEventListener('click', answerSubmit);
    };

    //end matrix-specific functions
    ///////

    //end functions scoped to the iife
    ///////


    ///////
    //public methods...
    return {
        //functions for use outside the iife
        generateMatrixAdd,
        buildMatrixAns


    };
    ///////

})()