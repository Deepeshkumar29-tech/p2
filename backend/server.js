import express from 'express';
import sql from './db.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Book Appointment
app.post('/appointments', async (req, res) => {
    const { patient, doctor, date, slot, username } = req.body;
    try {
        await sql`INSERT INTO appointments (patient, doctor, date, slot, username) VALUES (${patient}, ${doctor}, ${date}, ${slot}, ${username})`;
        res.json({ success: true, message: 'Appointment booked successfully!' });
    } catch (err) {
        res.status(500).send('Error: ' + err.message);
    }
});

// Get User Appointments
app.get('/appointments', async (req, res) => {
    const username = req.query.username;
    try {
        if (username) {
            const appointments = await sql`SELECT patient, doctor, date, slot FROM appointments WHERE username = ${username}`;
            res.json(appointments);
        } else {
            const appointments = await sql`SELECT patient, doctor, date, slot FROM appointments`;
            res.json(appointments);
        }
    } catch (err) {
        res.status(500).send('Error: ' + err.message);
    }
});

const PORT = 3001;
app.listen(PORT, () => console.log(`Appointments server running on http://localhost:${PORT}`));
