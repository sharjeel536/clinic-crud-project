const cl = console.log;

const appointmentbtn = document.getElementById('appointmentbtn');
const CancelBtn = document.getElementById('CancelBtn');
const backdrop = document.getElementById('backdrop');
const appointmentform = document.getElementById('appointment-form');
const closeform = [...document.querySelectorAll('.closeform')];

const appointmentBody = document.getElementById('appointmentBody');

const nameControl = document.getElementById('name');
const ageControl = document.getElementById('age');
const contactControl = document.getElementById('contact');
const doctorControl = document.getElementById('doctor');
const dateControl = document.getElementById('date');
const timeControl = document.getElementById('time');
const statusControl = document.getElementById('status');
const notesControl = document.getElementById('notes');

const Submitbtn = document.getElementById('Submitbtn');
const Updatebtn = document.getElementById('Updatebtn');
const EditBtns = [...document.querySelectorAll('.EditBtn')];



let appointmentArr = [];
// localStorage.setItem('appointmentInfo', JSON.stringify(appointmentArr));
if (localStorage.getItem('appointmentInfo')) {
    appointmentArr = JSON.parse(localStorage.getItem('appointmentInfo'));
}
// cl(appointmentArr)

function setStatusClass(val) {
    if (val === "Booked") {
        return "status-booked";
    }
    else if (val === "Visited") {
        return "status-visited";
    }
    else if (val === "Cancelled") {
        return "status-cancelled";
    }
}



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

function onEditAppointment(ele) {

    let Edit_Id = ele.closest('tr').id;

    let Edit_Obj = appointmentArr.find(app => {
        return app.patientId === Edit_Id;
    });

    nameControl.value = Edit_Obj.name;
    ageControl.value = Edit_Obj.age;
    contactControl.value = Edit_Obj.contact;
    doctorControl.value = Edit_Obj.doctor;
    dateControl.value = Edit_Obj.date;
    timeControl.value = Edit_Obj.time;
    statusControl.value = Edit_Obj.status;
    notesControl.value = Edit_Obj.notes;

    Submitbtn.classList.add('hide');
    Updatebtn.classList.remove('hide');

    localStorage.setItem('Edit_Id', Edit_Id);

    OnformShow();
}

function OnUpdate() {

    let Update_Id = localStorage.getItem('Edit_Id');

    let Update_Obj = {
        name: nameControl.value,
        age: ageControl.value,
        contact: contactControl.value,
        doctor: doctorControl.value,
        specialization: appointmentArr.find(app => app.patientId === Update_Id).specialization,
        date: dateControl.value,
        time: timeControl.value,
        status: statusControl.value,
        notes: notesControl.value,
        patientId: Update_Id
    };

    let getIndex = appointmentArr.findIndex(app => {
        return app.patientId === Update_Id;
    });

    appointmentArr[getIndex] = Update_Obj;

    localStorage.setItem('appointmentInfo', JSON.stringify(appointmentArr));

    appointmentform.reset();

    Updatebtn.classList.add('hide');
    Submitbtn.classList.remove('hide');

    localStorage.removeItem('Edit_Id');

    renderAppointments();

    OnformHide();
}

function renderAppointments() {
    let result = '';

    appointmentArr.forEach((ele, i) => {
        result += `
            <tr id="${ele.patientId}">
                <td>P-${i + 1}</td>

                <td>
                    <div class="primary-cell">${ele.name}</div>
                    <div class="secondary-cell">${ele.age} yrs - ${ele.contact}</div>
                </td>

                <td>
                    <div class="primary-cell">${ele.doctor}</div>
                    <div class="secondary-cell">${ele.specialization || ''}</div>
                </td>

                <td>
                    <div class="primary-cell">${ele.date}</div>
                    <div class="secondary-cell">${ele.time}</div>
                </td>

                <td>
                    <span class="status-badge ${setStatusClass(ele.status)}">
                      ${ele.status}
                   </span>
                </td>

                <td>
                    <button class="EditBtn" onclick="onEditAppointment(this)">
                        Edit
                    </button>

                    <button class="RemoveBtn" onclick="onRemoveAppointment(this)">
                        Remove
                    </button>
                </td>
            </tr>
        `;
    });

    appointmentBody.innerHTML = result;
}
renderAppointments();

appointmentbtn.addEventListener('click', OnformShow);
Updatebtn.addEventListener('click', OnUpdate);