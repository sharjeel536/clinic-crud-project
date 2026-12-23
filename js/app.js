const cl = console.log;

const appointmentbtn = document.getElementById('appointmentbtn');
const CancelBtn = document.getElementById('CancelBtn');
const backdrop = document.getElementById('backdrop');
const appointmentform = document.getElementById('appointment-form');
const closeform = [...document.querySelectorAll('.closeform')];


function OnformShow() {
    backdrop.classList.add('active');
    appointmentform.classList.add('active');
}

function OnformHide() {
    backdrop.classList.remove('active');
    appointmentform.classList.remove('active');
}

closeform.forEach(ele => {
    ele.addEventListener('click', OnformHide);
})

appointmentbtn.addEventListener('click', OnformShow);