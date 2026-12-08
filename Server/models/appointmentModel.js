const mongoose = require("mongoose");

//Allows us to create a schema for the model
const Schema = mongoose.Schema;
const appointmentSchema = new Schema({
    id: Number, 
    date: Date,
    startTime: String,
    endTime: String,
    clientId: Number,
    lastUpdated: {type: Date, default: Date.now},
    stylistId: Number
});

module.exports = mongoose.model("Appointment", appointmentSchema);