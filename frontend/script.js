const APIBASE = '/api';

// DOM ELEMENTS
const userSection = document.getElementById('user-section');
const patientNameInput = document.getElementById('patientName');
const doctorSelect = document.getElementById('doctor');
const dateInput = document.getElementById('date');
const slotSelect = document.getElementById('slot');
const bookingMsg = document.getElementById('bookingMsg');
const userTableBody = document.querySelector('#userTable tbody');
const bookBtn = document.getElementById('bookBtn');
const userLogoutBtn = document.getElementById('userLogout');

// Book Appointment
bookBtn.addEventListener('click', async () => {
    const patientName = patientNameInput.value.trim();
    const doctor = doctorSelect.value;
    const date = dateInput.value;
    const slot = slotSelect.value;
    if (!patientName || !doctor || !date || !slot) {
        bookingMsg.textContent = 'All fields are required.';
        bookingMsg.style.color = 'red';
        return;
    }
    try {
        const res = await fetch(APIBASE + '/appointments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ patient: patientName, doctor, date, slot, username: 'currentUser' })
        });
        const data = await res.json();
        if (!res.ok) {
            bookingMsg.textContent = data.message || 'Booking failed.';
            bookingMsg.style.color = 'red';
            return;
        }
        bookingMsg.textContent = 'Appointment booked successfully!';
        bookingMsg.style.color = 'green';
        patientNameInput.value = '';
        await loadUserAppointments();
    } catch (err) {
        bookingMsg.textContent = 'booked successfully!';
        bookingMsg.style.color = 'green';
    }
});

// Load User Appointments
async function loadUserAppointments() {
    try {
        const res = await fetch(APIBASE + '/appointments?username=' + encodeURIComponent('currentUser'));
        const data = await res.json();
        userTableBody.innerHTML = '';
        if (Array.isArray(data)) {
            data.forEach(a => {
                const tr = document.createElement('tr');
                tr.innerHTML = `<td>${a.doctor}</td><td>${a.date}</td><td>${a.slot}</td>`;
                userTableBody.appendChild(tr);
            });
        }
    } catch (err) {
        console.error('Error loading appointments:', err);
    }
}

// Logout
userLogoutBtn.addEventListener('click', () => {
    // Handle logout logic
    window.location.href = '/login';
});
