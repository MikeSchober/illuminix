"use strict"

import * as classDefitions from './classes.js';
import { ui } from './ui.js';

export const illuminixlogic = {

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
            inst.classList.add('inst');

            if (t === 'addition') {
                inst.innerText = 'Add the following matrices:';

            } else if (t === 'multiplication') {
                inst.innerText = 'Multiply the following matrices:';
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

            mOne = new classDefitions.Matrix();
            mTwo = mOne.buildSameSize();

            let sign = document.createElement('span');
            sign.innerText = '+';
            sign.classList.add('sign');

            const returnedDiv = document.createElement('div');
            returnedDiv.id = 'chall-div';
            returnedDiv.append(mOne.domPrint(), sign, mTwo.domPrint());

            return returnedDiv;
        };

        //function that checks user's answer for addition problem
        //takes matrix in form of nested array as arg;
        //returns obj {correct: boolean (correct/incorrect), answer: Matrix obj} 
        function checkAdd(a) {

            solution = classDefitions.Matrix.addMatrices(mOne, mTwo);

            if (solution !== undefined) {

                const userE = new classDefitions.Matrix();
                userE.gridToMatrix(a);

                console.log('userE:')
                console.log(userE);

                return {
                    correct: classDefitions.Matrix.compareMatrices(solution, userE),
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
        //functions specific to matrix mult

        //function to generate matrix addition problem to display in dom;
        //returns dom obj to display;
        function generateMatrixMult() {

            const rOne = Math.floor(Math.random() * 4) + 1;
            const cOne = Math.floor(Math.random() * 4) + 1;

            let rTwo;
            const cTwo = Math.floor(Math.random() * 4) + 1
            if ((cOne % 2) === 0) {
                rTwo = cOne;
            } else {
                rTwo = Math.floor(Math.random() * 4) + 1;
            };

            mOne = new classDefitions.Matrix(1, rOne, cOne);
            mTwo = new classDefitions.Matrix(1, rTwo, cTwo);

            let sign = document.createElement('span');
            sign.innerText = 'x';
            sign.classList.add('sign');

            const returnedDiv = document.createElement('div');
            returnedDiv.id = 'chall-div';
            returnedDiv.append(mOne.domPrint(), sign, mTwo.domPrint());

            return returnedDiv;

        };


        //function that checks user's answer for mult problem
        //takes matrix in form of nested array as arg;
        //returns obj {correct: boolean (correct/incorrect), answer: Matrix obj} 
        function checkMult(a) {

            solution = classDefitions.Matrix.multMatrices(mOne, mTwo);

            if (solution !== undefined) {

                const userE = new classDefitions.Matrix();
                userE.gridToMatrix(a);

                console.log('userE:')
                console.log(userE);

                return {
                    correct: classDefitions.Matrix.compareMatrices(solution, userE),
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

        //end functions specific to matrix mult
        ///////


        ///////
        //logic specific to each challenge type (add, etc)

        if (topic === 'addition') {
            generatedProblem = generateMatrixAdd();
            solution = classDefitions.Matrix.addMatrices(mOne, mTwo);
            checkans = checkAdd;
        } else if (topic === 'multiplication') {
            generatedProblem = generateMatrixMult();
            solution = classDefitions.Matrix.multMatrices(mOne, mTwo);
            checkans = checkMult;
        };

        //end logic specific to each challenge type (add, etc)
        ///////


        //returns obj to be passed-in to render()
        return new classDefitions.Challenge(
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


    //template logic function:
    //args: topic (string), g (bool);
    //returns instance of Challenge class; this is used to render and handle the problem;
    templateFunction: function (topic, g = true) {

        //logic to handle the g arg;
        let graded = undefined;
        (g !== true) ? (graded = false) : (graded = true);



        //////////

        //logic goes here...
        //logic to generate the instance of the Challenge class that is returned to render the math problem;

        //in general, the following logic is needed...

        //FUNCTION TO GENERATE INSTRUCTIONS FOR GENERATED PROBLEM;
        //ARG: topic (string)
        //RETURNS: DOM object;


        ///////
        //FOR EACH CONCEPT INCLUDED IN THE TOPIC... (FOR EXAMPLE: MATRIX ADDITION, MATRIX MULTIPLICATION, ETC.)

        //FUNCTION TO GENERATE A PROBLEM FOR EACH CONCEPT INCLUDED FOR DISPLAY IN THE DOM;
        //RETURNS: DOM object;

        //FUNCTION TO CHECK USER'S ANSWER FOR GENERATED PROBLEM;
        //ARG: data type returned from ui.objectName.extractAnswer() (see corresponding extractAnswer function for data type)
        //RETURNS: obj {correct: boolean (correct/incorrect), answer: class instance of topic-related class (for ex: matrix, etc.)} 

        ///////


        //////////


        //returns instance of Challenge class that is used to render the problem;
        //(placeholders/highlights below for properties... see the contributing document for more detail on the Challenge class);
        return new classDefitions.Challenge(
            //inst, ---function that generates instructions for generated problem. returns DOM element (div)
            //problem, ---DOM element that that displays the problem to the user (div)
            //solution, ---a class instance containing the solution to the generated problem
            //ui, ---reference to object in ui.js that contains function to build user answer UI and function to extract user answer 
            //checkans, ---function that checks user's answer for the generated problem (see contributing doc for more info)
            //psblUndef, ---boolean as to whether or not solution psbly undefined
            graded //boolean as to whether or not the user selected graded experience (passed-through from arg)
        );


    },






};