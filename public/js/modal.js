'use strict';

import { illuminixlogic } from './logic.js';
import { render } from './render.js';

const modallogic = (function m() {

    ///////
    //global vars

    //for now.. global var to hold map that contains general problem type name and specific problem types (for diplay in menu on modal)
    //---maybe get these from the classes themselves later
    const allModules = new Map();
    allModules.set('matrix', ['addition', 'multiplication']);

    //reverse map for use in taking formdata entry and building objs with topic/concept;
    //keys are form names for the concepts, values are objs {topic: topic, concept: concept};
    const reverseMap = new Map();
    reverseMap.set('matrix addition', {
        topic: 'matrix',
        concept: 'addition'
    });
    reverseMap.set('matrix multiplication', {
        topic: 'matrix', concept: 'multiplication'
    });

    //var to hold graded boolean (bool);
    let graded = undefined;

    //var to hold number of user-requested questions (number);
    let numq = undefined;

    //var to hold array of objs that hold user's topic/concept choices [{topic: topic, concept: concept}, {}, ...];
    const allQuestions = [];

    //var to hold index of current question (from allQuestions array);
    let questionNum = 0;

    //end global vars
    ///////


    ///////
    //functions scoped to iife

    function closeModal() {
        document.getElementById('modal').remove();
    };

    //callback function that resets the ui and shows next problem;
    //uses counter to walk through each element in shuffled array...
    //called by click on next/skip button
    //if no next problem, shows summary (later... for now does nothing);
    //returns undefined; side effect;
    function showNext() {

        if (allQuestions[questionNum]) {

            //to render next problem in ui...
            const moduleName = allQuestions[questionNum]['topic'];
            const conceptName = allQuestions[questionNum]['concept'];

            //obj that holds all data needed to render the problem
            //NEED TO ADD GRADED BOOL ONCE UI DONE...
            const logicObj = illuminixlogic[moduleName](conceptName, graded);
            console.log(logicObj);

            //render's the problem and assigns eventlisteners to handle the solution, etc.
            //resets dom as well
            render(logicObj);

            //adds one to questionNum
            questionNum += 1;


        } else {

            //after all problems have been rendered, show summary with eventlistener for callback that resets everything and shows modal
            //for now... does nothing
            console.log('ran out of questions!')
        };

    };


    //need to assign shownext to next/skip button via eventlistener
    //event delegation to add eventlistener to these buttons
    document.getElementById('solution-div').addEventListener('click', (e) => {

        console.log(e.target.id);

        if (e.target.id === "nextbtn") {
            console.log(`next! counter ${questionNum}`);
            showNext();
        };

    });


    //callback function for submit modal selections;
    //starts the problem set as well;
    function chooseSession() {

        const ed = document.getElementById('error-display');

        ed.innerText = "";
        ed.classList.add('hidden');

        let form = document.getElementById('menuform');

        const fd = new FormData(form);

        //returns string value if checked; returns null if not;
        let g = fd.get('graded');
        (g) ? (graded = true) : (graded = false);

        //returns string value if defined; returns null if not;
        let n = fd.get('numq');
        (n) ? (numq = Number(n)) : (numq = 7);

        //array of string values from the concepts that are checked;
        const concepts = fd.getAll('concept');

        //form validation for at least one checked concept and for valid number input
        if ((!concepts.length) || (!Number(n))) {
            console.log('error!');
            if (!concepts.length) {
                ed.innerText = "Please select one or more concept(s)";
                ed.classList.remove('hidden');
                document.getElementById('menulist').classList.add('error-style');
            };
            return;
        };

        //helper function for use in randomizing array;
        //takes array as arg;
        //returns undefined; swap array elements in place;
        function swapRandom(a) {

            const innerSwap = Math.floor(Math.random() * (a.length - 1) + 1);
            let outerSwap = innerSwap;

            while (outerSwap === innerSwap) {
                outerSwap = Math.floor(Math.random() * a.length);
            };

            let temp = a[innerSwap];
            a[innerSwap] = a[outerSwap];
            a[outerSwap] = temp;

        };

        //builds array of objs that hold user's topic/concept choices [{topic: topic, concept: concept}, {}, ...];
        //---shuffles as it builds (free operation)... each time it adds an obj to the array after the first one, it swaps two objects
        //---if number of user-requested questions exceeds number of concepts selected, random concepts (objs) are added to the array of objs; (done by grabbing random index in existing array, duplicating obj, and pushing it on end of array)
        //---if number of user-requested questions in less than number concepts selected, all concepts are generated;

        //populating and shuffling the array;
        for (let c = 0; ((c < numq) || (c < concepts.length)); c++) {

            if (concepts[c]) {
                allQuestions.push((reverseMap.get(concepts[c])));
                if (allQuestions.length > 1) swapRandom(allQuestions);
            } else {
                const r = Math.floor(Math.random() * allQuestions.length);
                const duplicate = { ...allQuestions[r] };
                allQuestions.push(duplicate);
                if (allQuestions.length > 2) swapRandom(allQuestions);
            };

        };

        //closes the modal
        closeModal();

        //shownext to start the problem set;
        showNext();

    };

    function buildModal() {

        const modal = document.createElement('div');
        modal.id = 'modal';

        const modalContent = document.createElement('div');
        modalContent.id = 'modal-content';

        const logoDiv = document.createElement('div');
        logoDiv.id = "mlogo-div";
        const modalLogo = document.createElement('img');
        modalLogo.id = 'modal-logo';
        modalLogo.src = './img/dark.svg'
        logoDiv.append(modalLogo);

        const errorDiv = document.createElement('div');
        errorDiv.id = 'error-display';
        errorDiv.classList.add('hidden');

        const modalInst = document.createElement('div');
        modalInst.id = 'modal-inst';
        modalInst.innerText = 'Select math topic and/or specific concept(s):'

        const menuForm = document.createElement('form');
        menuForm.id = 'menuform';

        const menuList = document.createElement('ul');
        menuList.id = 'menulist';

        for (let [k, v] of allModules) {

            const menuitem = document.createElement('li');
            menuitem.classList.add('menuitem');
            menuitem.innerText = `${k} `;

            const toggleSpan = document.createElement('span');
            toggleSpan.classList.add('ts');
            toggleSpan.innerText = "[+]";

            toggleSpan.addEventListener('click', (e) => {
                (toggleSpan.innerText === "[+]") ? (toggleSpan.innerText = "[-]") : (toggleSpan.innerText = "[+]");
                toggleSpan.parentElement.querySelector('.sublist').classList.toggle('hidden');
            });

            menuitem.append(toggleSpan);

            // const outerLabel = document.createElement('label');
            // outerLabel.classList.add('outer-label');
            // const outerCheckbox = document.createElement('input');
            // outerCheckbox.classList.add('item-check');
            // outerCheckbox.type = 'checkbox';
            // outerCheckbox.value = k;
            // outerCheckbox.name = 'topic';
            // outerLabel.append(outerCheckbox);
            // menuitem.append(outerLabel);

            const subUL = document.createElement('ul');
            subUL.classList.add('sublist', 'hidden');

            for (let s of v) {
                const subitem = document.createElement('li');
                subitem.classList.add('subitem');
                subitem.innerText = s;

                const innerLabel = document.createElement('label');
                innerLabel.classList.add('inner-label');
                const innerCheckbox = document.createElement('input');
                innerCheckbox.classList.add('inner-checkbox');
                innerCheckbox.type = 'checkbox';
                innerCheckbox.value = `${k} ${s}`;
                innerCheckbox.name = 'concept';
                innerLabel.append(innerCheckbox);
                subitem.append(innerLabel);

                subUL.append(subitem);
            };

            menuitem.append(subUL);
            menuList.append(menuitem);

        };

        // menuForm.append(menuList);

        const labelOne = document.createElement('label');
        labelOne.id = 'numq-label';
        const selectOne = document.createElement('select');
        selectOne.id = "numq";
        selectOne.name = "numq";
        for (let i = 1; i < 11; i++) {
            const opt = document.createElement('option');
            opt.value = `${i}`;
            opt.innerText = `${i}`;
            selectOne.append(opt);
        };
        labelOne.innerText = "Number of questions:"
        labelOne.append(selectOne);

        const gradedLabel = document.createElement('label');
        gradedLabel.id = 'graded-label';
        gradedLabel.innerText = 'Graded:'
        const gradedCheck = document.createElement('input');
        gradedCheck.classList.add('graded-check');
        gradedCheck.type = 'checkbox';
        gradedCheck.value = 'true';
        gradedCheck.name = 'graded';
        gradedCheck.id = 'graded';
        gradedLabel.append(gradedCheck);

        menuForm.append(menuList, labelOne, gradedLabel);


        const modalSubmit = document.createElement('button');
        modalSubmit.id = 'session-submit';
        modalSubmit.innerText = 'Start session';
        modalSubmit.addEventListener('click', chooseSession);

        const termsLink = document.createElement('a');
        termsLink.href = "/terms";
        termsLink.target = "_blank";
        termsLink.id = 'terms-link';
        termsLink.innerText = "Terms and Conditions";

        const privLink = document.createElement('a');
        privLink.href = "/privacy";
        privLink.target = "_blank";
        privLink.id = 'priv-link';
        privLink.innerText = "Privacy Policy";

        modalContent.append(logoDiv, errorDiv, modalInst, menuForm, modalSubmit, termsLink, privLink);
        modal.append(modalContent);
        document.querySelector('body').append(modal);

        // document.getElementById('session-submit').addEventListener('click', chooseSession);

    };


    //end functions scoped to iife
    ///////


    ///////
    //functions for use outside iife

    return {
        buildModal,
        allQuestions

    };

    //end functions for use outside iife
    ///////


})();

modallogic.buildModal()