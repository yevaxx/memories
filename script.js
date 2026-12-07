console.log('hellooooo')

const orb1 = document.querySelector('.orb-1');
const orb1Text = document.querySelector('.orb-1-text');
let orb1TextOn = false;

function onClickOrb1() {
    if (orb1TextOn == false) {
        orb1Text.classList.add('visible');
        orb1TextOn = true;
    } else {
        orb1Text.classList.remove('visible');
        orb1TextOn = false;
    }
}

orb1.addEventListener('click', onClickOrb1)





const orb2 = document.querySelector('.orb-2');
const orb2Text = document.querySelector('.orb-2-text');
let orb2TextOn = false;

function onClickOrb2() {
    if (orb2TextOn == false) {
        orb2Text.classList.add('visible');
        orb2TextOn = true;
    } else {
        orb2Text.classList.remove('visible');
        orb2TextOn = false;
    }
}

orb2.addEventListener('click', onClickOrb2)





const orb3 = document.querySelector('.orb-3');
const orb3Text = document.querySelector('.orb-3-text');
let orb3TextOn = false;

function onClickOrb3() {
    if (orb3TextOn == false) {
        orb3Text.classList.add('visible');
        orb3TextOn = true;
    } else {
        orb3Text.classList.remove('visible');
        orb3TextOn = false;
    }
}

orb3.addEventListener('click', onClickOrb3)





const orb4 = document.querySelector('.orb-4');
const orb4Text = document.querySelector('.orb-4-text');
let orb4TextOn = false;

function onClickOrb4() {
    if (orb4TextOn == false) {
        orb4Text.classList.add('visible');
        orb4TextOn = true;
    } else {
        orb4Text.classList.remove('visible');
        orb4TextOn = false;
    }
}

orb4.addEventListener('click', onClickOrb4)




const orb5 = document.querySelector('.orb-5');
const orb5Text = document.querySelector('.orb-5-text');
let orb5TextOn = false;

function onClickOrb5() {
    if (orb5TextOn == false) {
        orb5Text.classList.add('visible');
        orb5TextOn = true;
    } else {
        orb5Text.classList.remove('visible');
        orb5TextOn = false;
    }
}

orb5.addEventListener('click', onClickOrb5)