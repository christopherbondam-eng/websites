const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Configure multer for form data
const upload = multer();

// Serve static files
app.use(express.static(path.join(__dirname)));

// Handle booking form submission
app.post('/book', upload.none(), (req, res) => {
  const booking = {
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    tour: req.body.tourSelect,
    travelers: req.body.travelerCount,
    date: req.body.date,
    message: req.body.message,
    timestamp: new Date().toISOString()
  };

  // Save to bookings.json
  const bookingsFile = path.join(__dirname, 'bookings.json');
  let bookings = [];
  if (fs.existsSync(bookingsFile)) {
    try {
      bookings = JSON.parse(fs.readFileSync(bookingsFile, 'utf8'));
    } catch (err) {
      console.error('Error reading bookings file:', err);
    }
  }
  bookings.push(booking);
  fs.writeFileSync(bookingsFile, JSON.stringify(bookings, null, 2));

  console.log('New booking received:', booking);

  res.json({ success: true, message: 'Booking request received!' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});