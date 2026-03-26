const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const nodemailer = require('nodemailer'); // or use SendGrid
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

// Booking Model
const BookingSchema = new mongoose.Schema({
    name: String,
    phone: String,
    email: String,
    date: String,
    time: String,
    service: String,
    message: String,
    status: { type: String, default: 'confirmed' }
});
const Booking = mongoose.model('Booking', BookingSchema);

// Testimonial Model
const TestimonialSchema = new mongoose.Schema({
    text: String,
    author: String,
    rating: Number,
    approved: { type: Boolean, default: false }
});
const Testimonial = mongoose.model('Testimonial', TestimonialSchema);

// Routes
app.post('/api/bookings', async (req, res) => {
    const booking = new Booking(req.body);
    await booking.save();
    
    // Simulate SendGrid confirmation email
    console.log(`📧 Confirmation email sent to ${req.body.email} for booking on ${req.body.date}`);
    
    res.json({ success: true, reference: `GD-${Date.now()}` });
});

app.get('/api/testimonials', async (req, res) => {
    const approved = await Testimonial.find({ approved: true });
    res.json(approved);
});

app.post('/api/testimonials', async (req, res) => {
    const testimonial = new Testimonial({ ...req.body, approved: false });
    await testimonial.save();
    res.json({ message: 'Testimonial received and queued for moderation' });
});

app.listen(5000, () => console.log('✅ Backend running on http://localhost:5000'));