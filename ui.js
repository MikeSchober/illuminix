"use strict"


const ui = (function u() {

    ///////
    //global vars

    // const ansbox = document.getElementById('ans-div');

    let matrixui = undefined;
    let numberui = undefined;
    let multchoiceui = undefined;

    //end global vars
    ///////

    ///////
    //functions scoped to the iife

    ///////
    //matrix ui

    //callback function for change events on the matrix form size selects;
    //called within buildMatrixUI;
    function ansSizeAdj() {

        const mForm = document.getElementById('matrix-form');
        const rowSelect = document.getElementById('answer-rows');
        const colSelect = document.getElementById('answer-cols');

        while (mForm.firstChild) {
            mForm.removeChild(mForm.lastChild);
        };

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

    };

    //function to allow user to build matrix answer (matrix ui)
    //returns blank matrix form for the dom (for display in ans-div below the problem display)
    function buildMatrixUI() {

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

        selectOne.addEventListener('change', ansSizeAdj);
        selectOne.focus();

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
        selectTwo.append(secOptOne, secOptTwo, secOptThree, secOptFour);
        selectTwo.id = "answer-cols";
        labelTwo.innerText = "Columns:";

        selectTwo.addEventListener('change', ansSizeAdj);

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
        // ansbox.append(formContent);

        return formContent;

        // document.getElementById('submitbtn').addEventListener('click', answerSubmit);
    };

    matrixui = buildMatrixUI();

    //end matrix ui
    ///////

    ///////
    //logic for number-entry ui
    ///////

    ///////
    //logic for mult choice ui
    ///////

    //end functions scoped to the iife
    ///////


    ///////
    //public...
    return {
        matrixui,
        numberui,
        multchoiceui

    };
    ///////

})()