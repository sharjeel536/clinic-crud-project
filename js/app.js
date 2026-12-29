const cl = console.log;

const appointmentbtn = document.getElementById('appointmentbtn');
const CancelBtn = document.getElementById('CancelBtn');
const backdrop = document.getElementById('backdrop');
const appointmentform = document.getElementById('appointment-form');
const nameControl = document.getElementById('name');
const ageControl = document.getElementById('age');
const contactControl = document.getElementById('contact');
const doctorControl = document.getElementById('doctor');
const dateControl = document.getElementById('date');
const timeControl = document.getElementById('time');
const statusControl = document.getElementById('status');
const notesControl = document.getElementById('notes');


const appointmentcontainer = document.getElementById('appointmentcontainer');
const closeform = [...document.querySelectorAll('.closeform')];


// let appointmentArr = [
//     {
//         patientId: 1101,
//         name: "Arnav Kulkarni",
//         age: 32,
//         contact: "9042521455",
//         doctor: "Dr. Meera Joshi",
//         date: "2026-12-19",
//         time: "10:00",
//         status: "Booked",
//         notes: "Regular Checkup"
//     },
//     {
//         patientId: 1102,
//         name: "Rahul Patil",
//         age: 25,
//         contact: "9876543210",
//         doctor: "Dr. Rohan Nair",
//         date: "2026-12-20",
//         time: "11:00",
//         status: "Visited",
//         notes: "Skin Allergy"
//     },
//     {
//         patientId: 1103,
//         name: "Sneha More",
//         age: 28,
//         contact: "9876543211",
//         doctor: "Dr. Anita Rao",
//         date: "2026-12-21",
//         time: "13:00",
//         status: "Cancelled",
//         notes: "Leg Pain"
//     }
// ];
// localStorage.setItem('AppointmentArr',JSON.stringify(appointmentArr));


let AppointmentArr = [];
if (localStorage.getItem("AppointmentArr")) {
    AppointmentArr = JSON.parse(localStorage.getItem("AppointmentArr"));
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

function timeset(time) {
    const [h, m] = time.split(":");
    hours = h % 12 || 12;
    const ampm = +h >= 12 ? "PM" : "AM";
    return `${hours}:${m} ${ampm}`;
}

function specialization(name) {
    if (name == "Dr. Meera Joshi") {
        return "Genera Medicine";
    } else if (name == "Dr. Rohan Nair") {
        return "Dermatologist";
    } else if (name == "Dr. Anita Rao") {
        return "Orthopedics";
    } else {
        return "Pediatrics"
    }
}


function patientcard(arr) {
    let result = "";
    AppointmentArr.forEach((app, i) => {
        result += `<tr class="all ${app.status.toLowerCase()}" id="${app.patientId}">
                        <td class="primary-cell">P-10${i + 1}</td>
                        <td>
                            <div class="primary-cell">${app.name}</div>
                            <div class="secondary-cell">${app.age} yrs - ${app.contact}</div>
                        </td>
                        <td>
                            <div class="primary-cell">${app.doctor}</div>
                            <div class="secondary-cell">${specialization(app.doctor)}</div>
                        </td>
                        <td>
                            <div class="primary-cell">${app.date}</div>
                            <div class="secondary-cell">${timeset(app.time)}</div>
                        </td>
                        <td>
                            <span class="status-badge status-${app.status.toLowerCase()}">${app.status}</span>
                        </td>
                        <td class="Actions">
                            <button type="button" class="EditBtn" id="EditBtn" onclick="OnEdit(this)">Edit</button>
                            <button type="button" class="RemoveBtn" id="RemoveBtn" onclick="OnRemove(this)">Remove</button>
                        </td>
                    </tr>`
        appointmentcontainer.innerHTML = result;
    })
}
patientcard(AppointmentArr);

function onSubmit(eve) {
    eve.preventDefault();
    OnformShow();
    let newObj = {
        name: nameControl.value,
        age: ageControl.value,
        contact: contactControl.value,
        doctor: doctorControl.value,
        date: dateControl.value,
        time: timeControl.value,
        status: statusControl.value,
        notes: notesControl.value,
        patientId: crypto.randomUUID()
    }
    cl(newObj);
    OnformHide();
    let newtr = document.createElement('tr');
    newtr.className = `all ${app.status.toLowerCase()}`;
    newtr.id = newObj.patientId;
    newtr.innerHTML = `<td class="primary-cell">P-10${AppointmentArr.length + 1}</td>
                        <td>
                            <div class="primary-cell">${newObj.name}</div>
                            <div class="secondary-cell">${newObj.age} yrs - ${newObj.contact}</div>
                        </td>
                        <td>
                            <div class="primary-cell">${newObj.doctor}</div>
                            <div class="secondary-cell">${specialization(newObj.doctor)}</div>
                        </td>
                        <td>
                            <div class="primary-cell">${newObj.date}</div>
                            <div class="secondary-cell">${timeset(newObj.time)}</div>
                        </td>
                        <td>
                            <span class="status-badge status-${newObj.status.toLowerCase()}">${newObj.status}</span>
                        </td>
                        <td class="Actions">
                            <button type="button" class="EditBtn" id="EditBtn" onclick="OnEdit(this)">Edit</button>
                            <button type="button" class="RemoveBtn" id="RemoveBtn" onclick="OnRemove(this)">Remove</button>
                        </td>`;
    appointmentcontainer.append(newtr);
}


appointmentbtn.addEventListener('click', OnformShow);
appointmentform.addEventListener('submit', onSubmit)

