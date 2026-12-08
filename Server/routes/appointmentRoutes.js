const express = require('express');
const { createAppointment, getAppointments, updateAppointment, deleteAppointment } = require('../controllers/appointmentController');
const tokenValidator = require('../middleware/tokenValidator');

const router = express.Router();

//route to create a new appointment
//uses POST request to the /api/appointments endpoint to create a new appointment
router.post("/", tokenValidator, createAppointment);

//route to get appointments
//uses GET request to the /api/appointments/:id endpoint to get appointments for a specific user
router.get("/:id", tokenValidator, getAppointments);

//route to update an appointment
//uses PUT request to the /api/appointments/:id endpoint to update a specific appointment
router.put("/:id", tokenValidator, updateAppointment);

//route to delete an appointment
//uses DELETE request to the /api/appointments/:id endpoint to delete a specific appointment
router.delete("/:id", tokenValidator, deleteAppointment);

module.exports = router; 