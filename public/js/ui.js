"use strict"


export const ui = {

    //matrix ui
    matrixui: {

        //function that builds matrix ui;
        //returns blank matrix form for the dom;
        buildUI: function () {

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
        },

        //function that builds data from the dom into matrix in form of nested array;
        //no args;
        //returns matrix in form of nested array;
        extractAnswer: function () {
            let f = document.getElementById('matrix-form');

            let a = [];
            for (let r of f.children) {
                let row = [];
                for (let i of r.querySelectorAll('.form-entry')) {
                    row.push(Number(i.value));
                }
                a.push(row);
            };

            return a;

        }

    },

    //number entry ui
    numberui: {

        //builds number entry ui;
        buildUI: function () {


        },

        //takes data from the dom and returns as number;
        extractAnswer: function () {
        }

    },


    //multiple choice ui
    multchoiceui: {

        //builds multiple choice ui;
        //takes are args array of four psbl answers,
        buildUI: function () {


        },

        //takes data from the dom and returns either number or string;
        extractAnswer: function () {
        }

    }


};