"use strict"

//takes obj returned from logic module as arg and renders the problem;
export function render(challengeObj) {

    const opsbox = document.getElementById('ops-box');
    const instbox = document.getElementById('inst-box');
    const ansbox = document.getElementById('ans-div');
    const solutionbox = document.getElementById('solution-div');

    //var holding boolean as to whether or not user submitted solution;
    let userEntry = true;


    ///////
    //utility functions

    //function to clear the input dom element of all child elements (used for problem display, answer display, and ans-div)
    //takes are arg the parent DOM element to be cleared
    function clearDisplay(domEl) {

        while (domEl.firstChild) {
            domEl.lastChild.remove();
        };

    };

    //function to reset the dom;
    //called each time, before the rest of the logic in this function executes;
    function resetAll() {

        clearDisplay(opsbox);
        clearDisplay(instbox);
        clearDisplay(ansbox);
        clearDisplay(solutionbox);

    };

    //seeAnswer btn evtlistener callback function
    function seeSolution() {

        const solutionCard = document.createElement('div');
        solutionCard.id = 'solution-card';

        const sign = document.createElement('span');
        sign.innerText = '=';
        sign.classList.add('sign');

        const tsDiv = document.createElement('div');
        tsDiv.id = 'ts-div';

        const nextButton = document.createElement('button');
        nextButton.innerText = "Next challenge!";
        nextButton.id = "nextbtn";

        tsDiv.classList.add('next-only');
        tsDiv.append(nextButton);

        //handles undefined solutions
        if (challengeObj.solution) {
            solutionCard.append(sign, challengeObj.solution.domPrint(), tsDiv);

        } else {

            const solUndef = document.createElement('div');
            solUndef.innerText = 'Solution undefined';
            solUndef.id = 'solution-undef';

            solutionCard.append(sign, solUndef, tsDiv);

        };

        solutionbox.append(solutionCard);
        clearDisplay(ansbox);

    };

    //callback function for user answer submit;
    //displays result in the dom;
    function displayCheckAns() {

        let c = undefined;
        let a = undefined;

        //for op not psbl submit...
        if ((userEntry === false)) {

            (challengeObj.solution === undefined) ? (c = true) : (c = false);

        } else {

            const userAnswer = challengeObj.ui.extractAnswer();

            //function from obj that checks answer (returns obj {correct: boolean (correct/incorrect), answer: Matrix obj});
            const r = challengeObj.checkans(userAnswer);
            c = r['correct'];
            a = r['answer'];

            // c = challengeObj.checkans()['correct'];
            // a = challengeObj.checkans()['answer'];

        };


        //if userEntry === false, dont display the user answer
        const displayAnswer = (userEntry !== false);


        const solutionCard = document.createElement('div');
        solutionCard.id = 'solution-card';

        const result = document.createElement('div');
        result.id = 'result';

        const tsDiv = document.createElement('div');
        tsDiv.id = 'ts-div';

        if (c) {
            result.innerText = 'Correct!'

            const nextButton = document.createElement('button');
            nextButton.innerText = "Next challenge!";
            nextButton.id = "nextbtn";

            tsDiv.classList.add('next-only');
            tsDiv.append(nextButton);

            solutionCard.append(result, tsDiv);

            //add next button

        } else {
            result.innerText = 'Incorrect answer';

            const tryagainButton = document.createElement('button');
            tryagainButton.innerText = "Try again!";
            tryagainButton.id = "tryagainbtn";

            tryagainButton.addEventListener('click', tryAgain);

            const nextButton = document.createElement('button');
            nextButton.innerText = "Skip to next";
            nextButton.id = "nextbtn";

            tsDiv.append(tryagainButton, nextButton);

            solutionCard.append(result, tsDiv);
        };

        //displays answer if userEntry !== undefined;
        if ((displayAnswer) && (a)) {
            solutionCard.append(a.domPrint());
            // result.classList.add('shift-right');
        };

        solutionbox.append(solutionCard);
        clearDisplay(ansbox);

        // if (document.getElementById('tryagainbtn')) {
        //     document.getElementById('tryagainbtn').addEventListener('click', tryAgain);
        // };


    };

    //input answer evtlistener callback function
    function inputAnswer() {

        //logic to remove all ans-div content
        clearDisplay(ansbox);

        //appends ui component to ans-div;
        ansbox.append(challengeObj.ui.buildUI());

        //add eventlistener to submit button on problem ui
        document.getElementById('submitbtn').addEventListener('click', displayCheckAns);

    };

    //callback function to handle try again button
    function tryAgain() {

        userEntry = true;

        clearDisplay(solutionbox);
        clearDisplay(ansbox);

        // inputAnswer();
        generateButtons(challengeObj.psblUndef, challengeObj.graded);

    };

    //can likely delete... refactored to one function that works for all solution submit...
    //callback function for not psbl button
    function opNotPsbl() {

        userEntry = false;
        displayCheckAns();

    };


    //function to generate buttons for the problem ui
    //takes as args: bool for disp of "not psbl"btn (boolean), bool for graded or not (boolean)
    //returns undefined; side effect of building buttons;
    function generateButtons(np, graded) {

        if (np) {
            const notPsbl = document.createElement('button');
            notPsbl.innerText = "Operation not possible!";
            notPsbl.id = "not-psbl";
            ansbox.append(notPsbl);

            //assign eventlistener
            notPsbl.addEventListener('click', opNotPsbl);
        };

        if (graded) {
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

    //function to display challenge
    function displayChallenge() {

        instbox.append(challengeObj.inst);
        opsbox.append(challengeObj.problem);
        generateButtons(challengeObj.psblUndef, challengeObj.graded);

    };

    //begins the generated problem in the ui;
    resetAll()
    displayChallenge();

    //function to handle solution demonstrate logic (later)

    //end utility functions
    ///////

};