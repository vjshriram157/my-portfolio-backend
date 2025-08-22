const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');

// POST /api/contact
router.post('/', async (req, res) => {
  const { name, email, message } = req.body;
console.log("Contact form submitted:", { name, email, message });
  try {
    // Save contact message to MongoDB
    const newContact = new Contact({ name, email, message });
    await newContact.save();

    // Create Nodemailer transporter using SendGrid SMTP
    let transporter = nodemailer.createTransport({
      host: 'smtp.sendgrid.net',
      port: 587,
      auth: {
        user: process.env.EMAIL_USER,  // This should be 'apikey'
        pass: process.env.SENDGRID_API_KEY, // Your SendGrid API key
      },
    });

    // Email options
    let mailOptions = {
      from: 'vijay.shriram157@gmail.com',     // Replace with your verified sender email
      to: 'vijay.shriram1574@gmail.com',       // Your email to receive messages
      subject: `Portfolio Contact: New message from ${name}`,
      text:
        `You received a new message via your portfolio contact form:\n\n` +
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: 'Thank you for reaching out! Your message has been sent.' });
  } catch (error) {
    console.error('Contact error:', error);
    res.status(500).json({ message: 'There was an error sending your message.' });
  }
});

module.exports = router;
