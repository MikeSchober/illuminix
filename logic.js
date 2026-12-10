"use strict"


const illuminixlogic = {

    //returns object that is passed into renderproblem function to render the problem, etc.;
    //takes topic as arg (string) and graded or not (bool);
    //returns obj that contains all data needed for render() to render and handle the problem;
    matrix: function (topic, g = true) {

        //vars holding matrix objs (not needed outside this function)
        let mOne = undefined;
        let mTwo = undefined;

        ///////
        //vars for use in building the returned obj

        //var to hold problem, once generated
        let generatedProblem = undefined;

        //var to hold solution
        let solution = undefined;

        //var to hold function that checks user's answer
        let checkans = undefined;

        //var to hold bool as to whether or not solution psbly undefined;
        let psblUndef = true;

        //var to hold bool for graded or not (tenary to prevent not-bool entry)
        let graded = undefined;
        (g !== true) ? (graded = false) : (graded = true);

        //end vars for use in building the returned obj
        ///////


        ///////
        //general functions

        //function to generate instructions for generated problem;
        //takes topic string as arg;
        //returns dom obj for display;
        function genInst(t) {

            let inst = document.createElement('div');

            if (t === 'addition') {
                inst.innerText = 'Add the following matrices:';
                inst.classList.add('inst');
            };

            return inst;

        };

        //end general functions
        ///////


        ///////
        //functions specific to matrix addition

        //function to generate matrix addition problem to display in dom;
        //returns dom obj to display;
        function generateMatrixAdd() {

            // specificProblemType = 'matrixadd';

            mOne = new Matrix();
            mTwo = mOne.buildSameSize();

            let sign = document.createElement('span');
            sign.innerText = '+';
            sign.classList.add('sign');

            // console.log(mOne.domPrint());

            // instbox.append(inst);
            const returnedDiv = document.createElement('div');
            returnedDiv.id = 'chall-div';
            returnedDiv.append(mOne.domPrint(), sign, mTwo.domPrint());
            // generateButtons(true, testSet, generalProblemType);

            return returnedDiv;
        };

        //function that checks user's answer for addition problem
        //takes no args; accesses the dom to build user answer into Matrix obj and check it;
        //returns obj {correct: boolean (correct/incorrect), answer: Matrix obj} 
        function checkAdd() {

            solution = Matrix.addMatrices(mOne, mTwo);

            if (solution !== undefined) {
                let f = document.getElementById('matrix-form');

                let a = [];
                for (let r of f.children) {
                    let row = [];
                    for (let i of r.querySelectorAll('.form-entry')) {
                        row.push(Number(i.value));
                    }
                    a.push(row);
                };

                const userE = new Matrix();
                userE.gridToMatrix(a);

                console.log('userE:')
                console.log(userE);

                return {
                    correct: Matrix.compareMatrices(solution, userE),
                    answer: userE
                };

            } else {

                //if solution is undefined and this function is run, the user is incorrect;
                return {
                    correct: false,
                    answer: userE
                };

            };

        };

        //end functions specific to matrix addition
        ///////


        ///////
        //logic specific to each challenge type (add, etc)

        if (topic === 'addition') {
            generatedProblem = generateMatrixAdd();
            solution = Matrix.addMatrices(mOne, mTwo);
            checkans = checkAdd;
        };

        //end logic specific to each challenge type (add, etc)
        ///////


        //returns obj to be passed-in to render()
        return new Challenge(
            genInst(topic),
            generatedProblem,
            solution,
            ui['matrixui'],
            checkans,
            psblUndef,
            graded
        );

    },

    //next logic module goes here





};