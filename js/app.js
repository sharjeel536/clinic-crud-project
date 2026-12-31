const cl = console.log;

const appointmentbtn = document.getElementById('appointmentbtn');
const CancelBtn = document.getElementById('CancelBtn');
const backdrop = document.getElementById('backdrop');
const appointmentform = document.getElementById('appointment-form');
const closeform = [...document.querySelectorAll('.closeform')];
const clearfilterbtn = document.getElementById('clearfilter');
const statusesfilter = document.getElementById('Statuses');
const doctorcards = [...document.querySelectorAll('.doctor-card')];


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

function OnClearFilter() {
    clearfilterbtn.classList.add('active');
    doctorcards.forEach(ele => {
        ele.classList.remove('active');
    })
    clearfilterbtn.classList.remove('active');
    clearfilterbtn.style.display = "none";
}

// function Ondoctorfilter

doctorcards.forEach(ele => {
    ele.addEventListener('click', () => {
        doctorcards.forEach(button => {
            button.classList.remove('active');
            ele.classList.add('active');
            clearfilterbtn.style.display = "block";
        })
        cl(ele.className);
    });
})
// Meera - Joshi
// Rohan - Nair
// Anita - Rao
// Kabir - Mehta
appointmentbtn.addEventListener('click', OnformShow);
clearfilterbtn.addEventListener('click', OnClearFilter);
statusesfilter.addEventListener("change",()=>{
    cl(statusesfilter.value)
})