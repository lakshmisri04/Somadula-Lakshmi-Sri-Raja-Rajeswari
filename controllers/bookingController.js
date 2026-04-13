const db = require('../database');

exports.createBooking = (req, res) => {
  const { userId, tutorId, date } = req.body;
  
  if (!userId || !tutorId || !date) {
    return res.status(400).json({ message: 'User ID, Tutor ID, and Date are required' });
  }

  db.run(
    `INSERT INTO bookings (user_id, tutor_id, date) VALUES (?, ?, ?)`,
    [userId, tutorId, date],
    function (err) {
      if (err) {
        return res.status(500).json({ message: 'Database error while creating booking' });
      }
      res.status(201).json({
        message: 'Booking created successfully',
        bookingId: this.lastID
      });
    }
  );
};
