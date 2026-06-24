const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');
const nodemailer = require('nodemailer');

router.post('/', async (req, res) => {
  try {
    const { name, company, email, serviceRequested, message } = req.body;

    // Validation
    if (!name || !email || !serviceRequested || !message) {
      return res.status(400).json({ error: 'Please provide all required fields.' });
    }

    const newLead = new Lead({
      name,
      company,
      email,
      serviceRequested,
      message,
    });

    await newLead.save();

    // Send email notification
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: 'blackpearlonlineagency@gmail.com',
        subject: `New Contact Form Submission from ${name}`,
        text: `You have a new contact form submission:\n\nName: ${name}\nCompany: ${company || 'N/A'}\nEmail: ${email}\nService Requested: ${serviceRequested}\nMessage:\n${message}`
      };

      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        await transporter.sendMail(mailOptions);
        console.log('Email notification sent successfully.');
      } else {
        console.warn('Email notification skipped: EMAIL_USER or EMAIL_PASS not set in .env');
      }
    } catch (emailError) {
      console.error('Failed to send email notification:', emailError);
      // We still return success to the user because the lead was saved to the database
    }

    res.status(201).json({ message: 'Thank you for reaching out! We will get back to you shortly.' });
  } catch (error) {
    console.error('Contact submission error:', error);
    res.status(500).json({ error: 'An error occurred while submitting your request.' });
  }
});

module.exports = router;
