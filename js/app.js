
const cl = console.log;

const appointmentbtn = document.getElementById('appointmentbtn');
const CancelBtn = document.getElementById('CancelBtn');
const backdrop = document.getElementById('backdrop');
const appointmentform = document.getElementById('appointment-form');
const closeform = [...document.querySelectorAll('.closeform')];

const appointmentContainer = document.getElementById('appointmentContainer');


// SHOW FORM
function OnformShow() {
    backdrop.classList.add('active');
    appointmentform.classList.add('active');
}


// HIDE FORM
function OnformHide() {
    backdrop.classList.remove('active');
    appointmentform.classList.remove('active');
}


closeform.forEach(ele => {
    ele.addEventListener('click', OnformHide);
});

appointmentbtn.addEventListener('click', OnformShow);


// LOCAL STORAGE KEY
const store_Key = 'appointmentArr';

// SAMPLE APPOINTMENT ARRAY
let appointmentArr = [
    {
        patientId: 101,
        name: "Arnav Kulkarni",
        age: 32,
        contact: "9042521455",
        doctor: "Dr. Meera Joshi",
        specialization: "General Medicine",
        date: "2026-12-19",
        time: "10:00 AM",
        status: "Booked",
        notes: "Regular Checkup"
    },
    {
        patientId: 102,
        name: "Rahul Patil",
        age: 25,
        contact: "9876543210",
        doctor: "Dr. Rohan Nair",
        specialization: "Dermatology",
        date: "2026-12-20",
        time: "11:00 AM",
        status: "Visited",
        notes: "Skin Allergy"
    },
    {
        patientId: 103,
        name: "Sneha More",
        age: 28,
        contact: "9876543211",
        doctor: "Dr. Anita Rao",
        specialization: "Orthopedics",
        date: "2026-12-21",
        time: "12:00 PM",
        status: "Cancelled",
        notes: "Leg Pain"
    }
];


// GET DATA FROM LOCAL STORAGE
let appointmentArrLocal = JSON.parse(localStorage.getItem(store_Key)) || appointmentArr;


// SAVE DATA IN LOCAL STORAGE
function saveLocal() {
    localStorage.setItem(store_Key, JSON.stringify(appointmentArrLocal));
}


// READ FUNCTIONALITY
function readAppointment(arr) {

    let result = '';

    arr.forEach((ele, i) => {

        result += `
            <tr id="${ele.patientId}">

                <td class="primary-cell">
                    P-${i + 1}
                </td>

                <td>
                    <div class="primary-cell">${ele.name}</div>
                    <div class="secondary-cell">
                        ${ele.age} yrs - ${ele.contact}
                    </div>
                </td>

                <td>
                    <div class="primary-cell">${ele.doctor}</div>
                    <div class="secondary-cell">
                        ${ele.specialization}
                    </div>
                </td>

                <td>
                    <div class="primary-cell">${ele.date}</div>
                    <div class="secondary-cell">${ele.time}</div>
                </td>

                <td>
                    <span class="status-badge status-${ele.status.toLowerCase()}">
                        ${ele.status}
                    </span>
                </td>

                <td class="Actions">
                    <button type="button" class="EditBtn"
                        onclick="onEdit(this)">Edit</button>

                    <button type="button" class="RemoveBtn"
                        onclick="onDelete(this)">Remove</button>
                </td>

            </tr>
        `;
    });

    appointmentContainer.innerHTML = result;
}

//Delete functionality by JDP
function onDelete(ele) {
    Swal.fire({
        title: "Are you sure",
        text: "Do you want to delete appointment?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete",
        cancelButtonText: "Cancel"
    }).then((result) => {
        if (result.isConfirmed) {
            let removeId = ele.closest('tr').id
            let removeIndex = appointmentArr.findIndex((ele) => ele.patientId == removeId)
            appointmentArr.splice(removeIndex, 1)
            localStorage.setItem('store_Key', JSON.stringify(appointmentArr))
            ele.closest('tr').remove()
        }
    })
}



// SAVE INITIAL DATA
saveLocal();

// DISPLAY DATA
readAppointment(appointmentArrLocal);
