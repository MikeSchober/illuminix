'use strict';

const modallogic = (function m() {

    ///////
    //global vars

    //for now.. global var to hold map that contains general problem type name and specific problems types (for diplay in menu on modal)
    //---maybe get these from the classes themselves later
    const allModules = new Map();
    allModules.set('matrix', ['matrixadd']);


    //end global vars
    ///////


    ///////
    //functions scoped to iife

    function closeModal(e) {

        console.log(e.target.id)

        if (e.target.id === 'modal') {
            document.getElementById('modal').remove();
        };

    };

    function buildModal() {

        const modal = document.createElement('div');
        modal.id = 'modal';

        const modalContent = document.createElement('div');
        modalContent.id = 'modal-content';

        const modalInst = document.createElement('div');
        modalInst.id = 'modal-inst';
        modalInst.innerText = 'Select math topic and/or specific concept(s):'

        const menuList = document.createElement('ul');
        menuList.id = 'menulist';

        for (let [k, v] of allModules) {

            const menuitem = document.createElement('li');
            menuitem.classList.add('menuitem');
            menuitem.innerText = k;

            const outerLabel = document.createElement('label');
            outerLabel.classList.add('outer-label');
            const outerCheckbox = document.createElement('input');
            outerCheckbox.classList.add('item-check');
            outerCheckbox.type = 'checkbox';
            outerCheckbox.value = k;
            outerLabel.append(outerCheckbox);
            menuitem.append(outerLabel);

            const subUL = document.createElement('ul');
            subUL.classList.add('sublist');

            for (let s of v) {
                const subitem = document.createElement('li');
                subitem.classList.add('subitem');
                subitem.innerText = s;

                const innerLabel = document.createElement('label');
                innerLabel.classList.add('inner-label');
                const innerCheckbox = document.createElement('input');
                innerCheckbox.classList.add('inner-checkbox');
                innerCheckbox.type = 'checkbox';
                innerCheckbox.value = s;
                innerLabel.append(innerCheckbox);
                subitem.append(innerLabel);

                subUL.append(subitem);
            };

            menuitem.append(subUL);
            menuList.append(menuitem);

        };

        modalContent.append(modalInst, menuList)
        modal.append(modalContent);
        document.querySelector('body').append(modal);

        modal.addEventListener('click', closeModal)

    };


    //end functions scoped to iife
    ///////


    ///////
    //functions for use outside iife

    return {
        buildModal

    };

    //end functions for use outside iife
    ///////


})();

modallogic.buildModal()