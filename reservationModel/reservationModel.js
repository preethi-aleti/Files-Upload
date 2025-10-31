const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  reservationId: {
    type: String,
    unique: true
  },
  userId: { 
    type: String, 
    required: true 
  },
  slotId: { 
    type: String, 
    required: true 
  },
  vehicleType: {
    type: String,
    enum: ['2W', '4W'],
    required: true
  },
  vehicleNumber: {
    type: String,
    required: true,
    match: /^[A-Z]{2}\d{2}[A-Z]{2}\d{4}$/ 
  },
  EntryDate: { 
    type: String, 
    required: true 
  }, 
  EntryTime: { 
    type: String, 
    required: true 
  }, 
  ExitDate: { 
    type: String, 
    required: true 
  },  
  ExitTime: { 
    type: String, 
    required: true 
  },  
  status: {
    type: String,
    enum: ['Upcoming','Active', 'Cancelled', 'Completed'],
    default: 'Upcoming'
  }
});

module.exports = mongoose.model('Reservation', reservationSchema);

