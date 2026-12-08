//uses the appointment model to create, read, update, and delete appointments in the database
const Appointment = require('../models/appointmentModel');
const User = require('../models/userModel');

//function that checks if two time intervals overlap
//returns true if they do, false if they don't
const timesOverlap = (start1, end1, start2, end2) => {
    //converts the time strings into minutes for easier comparison
    const minutes1Start = parseInt(start1.split(':')[0]) * 60 + parseInt(start1.split(':')[1]);
    const minutes1End = parseInt(end1.split(':')[0]) * 60 + parseInt(end1.split(':')[1]);
    const minutes2Start = parseInt(start2.split(':')[0]) * 60 + parseInt(start2.split(':')[1]);
    const minutes2End = parseInt(end2.split(':')[0]) * 60 + parseInt(end2.split(':')[1]);
    //checks if the intervals overlap and returns the result
    return minutes1Start < minutes2End && minutes2Start < minutes1End;
};

//function that checks if a new appointment conflicts with existing appointments for the same stylist on the same date
const checkConflict = async (date, startingTime, endingTime, stylistId, clientId, excludeId) => {
    
    //converts the date string into a Date object and sets the start and end times for the day
    const appointmentDate = new Date(date);
    const startTime = new Date(appointmentDate.setHours(0, 0, 0, 0));
    const endTime = new Date(appointmentDate.setHours(23, 59, 59, 999));

    //loops through the appointments and checks if any of them overlap with the new appointment
    const stylistQuery = {
        stylistId: stylistId,
        date: { $gte: startTime, $lte: endTime }
    };

    //loops through the appointments and checks if any of them overlap with the new appointment
    const clientQuery = {
        clientId: clientId,
        date: { $gte: startTime, $lte: endTime }
    };

    //exclude current appointment from conflict check if updating an existing appointment
    if(excludeId !== null && excludeId !== undefined){
        stylistQuery.id = { $ne: excludeId };
        clientQuery.id = { $ne: excludeId };
    }

    //finds all appointments for the given date and stylist and client
    const [stylistAppointments, clientAppointments] = await Promise.all([
        Appointment.find(stylistQuery),
        Appointment.find(clientQuery)
    ]);

    //checks for conflicts with stylist appointments
    for (const appointment of stylistAppointments) {
        if (timesOverlap(startingTime, endingTime, appointment.startTime, appointment.endTime)) {
            return { conflict: true, message: 'Stylist has a conflicting appointment' };
        }
    }

    //checks for conflicts with client appointments
    for (const appointment of clientAppointments) {
        if (timesOverlap(startingTime, endingTime, appointment.startTime, appointment.endTime)) {
            return { conflict: true, message: 'Client has a conflicting appointment' };
        }
    }

    return { conflict: false };
};

module.exports.createAppointment = async (req, res) => {
    try {
        //gets the appointment details from the request body
        const { date, startTime, endTime, clientId, stylistId } = req.body;

        //checks if all required fields are present
        if(!date || !startTime || !endTime || !clientId || !stylistId) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        //check for time conflicts
        const conflictCheck = await checkConflict(date, startTime, endTime, stylistId, clientId);
        if(conflictCheck.conflict){
            return res.status(400).json({ message: 'Appointment time conflicts with an existing appointment' });
        }

        //create new appoint ID
        const last = await Appointment.findOne().sort({ id: -1 });
        const newId = last ? last.id + 1 : 1;

        const newAppointment = await Appointment.create({
            id: newId,
            date,
            startTime,
            endTime,
            clientId,
            lastUpdated: new Date(),
            stylistId
        });

        //saves the new appointment to the database
        await newAppointment.save();
        res.status(201).json({ message: 'Appointment created successfully', appointment: newAppointment });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error'});
    }
};

module.exports.getAppointments = async (req, res) => {
    try {
        //gets the user id from the request parameters and the role from the token
        const userId = parseInt(req.params.id);
        const role = req.user.role;
        let appointments;

        //checks the role of the user and fetches appointments accordingly
        if (role === 'admin'){
            appointments = await Appointment.find();
            res.status(200).json(appointments);
        }else if(role === 'stylist'){
            appointments = await Appointment.find({ stylistId: userId });
            res.status(200).json(appointments);
        }else if (role === 'client'){
            appointments = await Appointment.find({ clientId: userId });
            res.status(200).json(appointments);
        } else {
            return res.status(403).json({ message: 'You do not have permission to view these appointments' });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

//function to update an appointment in the database
module.exports.updateAppointment = async (req, res) => {
    try {
        //gets the appointment id from the request parameters
        const appointmentId = parseInt(req.params.id);
        //gets the appointment from the database
        const { date, startTime, endTime, clientId, stylistId } = req.body;

        //checks if the appointment exists
        if(date && startTime && endTime && clientId && stylistId){
            //checks for time conflicts
            const conflictCheck = await checkConflict(date, startTime, endTime, stylistId, clientId);
            if(conflictCheck.conflict){
                return res.status(400).json({ message: 'Appointment time conflicts with an existing appointment' });
            }
        }

        //updates the appointment in the database
        const updates = {...req.body, lastUpdated: new Date() };
        //finds the appointment by its id and updates it with the new information, returning the updated appointment
        const updatedAppointment = await Appointment.findOneAndUpdate({ id: appointmentId }, updates, { new: true });
        res.status(200).json({ message: 'Appointment updated successfully', appointment: updatedAppointment });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

//delete an appointment from the database
module.exports.deleteAppointment = async (req, res) => {
    try{
        //gets the appointment id from the request parameters
        const deleted = await Appointment.findOneAndDelete({ id: parseInt(req.params.id) });
        if(!deleted){
            return res.status(404).json({ message: 'Appointment not found' });
        }
        res.status(200).json({ message: 'Appointment deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};