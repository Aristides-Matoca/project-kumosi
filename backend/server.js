import express from 'express';
import connectDB from './configs/db.configs.js';
import cors from 'cors'
import userRoutes from './routes/user.router.js';
import otpRoutes from './routes/otp.router.js';
import authRoutes from './routes/auth.router.js';
import { web } from './credencial.js';
import mongoose from 'mongoose';
import nodemailer from 'nodemailer';
import crypto from 'crypto'
import { v4 } from 'uuid';


const app = express();

app.use(express.json());
app.use(cors());

connectDB();

app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/otp', otpRoutes);

import axios from 'axios';
import { google } from 'googleapis';

// Your web credentials
const { client_secret, client_id } = web.web;

const FornecedorSchema = new mongoose.Schema({
  nome: String,
  apelido: String,
  email: String,
  password: String,
  otp: String,
});

const Fornecedor = mongoose.model('Fornecedor', FornecedorSchema);

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'kumosi7@gmail.com',
    pass: 'Angola123',
  },
});

const oAuth2Client = new google.auth.OAuth2(
  client_id,
  client_secret,
  'http://127.0.0.1:3000/callback', // Use the correct redirect URI
);

const scopes = [
  'https://www.googleapis.com/auth/gmail.send',
  // Add other scopes as needed
];

app.post('/api/fornecedor/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Fornecedor.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Check if the password is correct (you should use bcrypt for password hashing)
    if (user.password !== password) {
      return res.status(401).json({ error: 'Incorrect password' });
    }

    // Generate OTP
    const otp = crypto.randomBytes(3).toString('hex').toUpperCase(); // 6-digit OTP

    // Save OTP to the database
    user.otp = otp;
    await user.save();

    // Send OTP to the user's email
    const mailOptions = {
      from: 'kumosi7@gmail.com',
      to: user.email,
      subject: 'OTP Verification',
      text: `Your OTP for login is: ${otp}`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error('Email sending failed:', error);
        return res.status(500).json({ error: 'Email sending failed' });
      }

      console.log('Email sent:', info.response);
      res.json({ message: 'OTP sent successfully' });
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

const otpStorage = {};

// Endpoint to generate and send OTP to the provided email
app.post('/api/send-otp', async (req, res) => {
  const { email } = req.body;
  
  // Generate a random OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  // Store OTP with associated email
  otpStorage[email] = otp;


  const mailOptions = {
    from: 'kumosi7@gmail.com',
    to: email,
    subject: 'Verification Code',
    text: `Your verification code is: ${otp}`,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return res.status(500).json({ error: 'Failed to send verification code' });
    }
    res.status(200).json({ message: 'Verification code sent successfully' });
  });
});

// Endpoint to verify the provided OTP
app.post('/api/verify-otp', async (req, res) => {
  const { email, otp } = req.body;

  // Check if OTP matches
  if (otpStorage[email] && otpStorage[email] === otp) {
    delete otpStorage[email]; // Remove used OTP

    // Retrieve data from MongoDB (replace with your actual logic)
    try {
      const user = await Fornecedor.findOne({ email });
      if (user) {
        // Do something with the user data
        console.log('User found:', user);
      } else {
        console.log('User not found');
      }
    } catch (error) {
      console.error('Error retrieving user data:', error.message);
    }

    res.status(200).json({ message: 'Verification successful' });
  } else {
    res.status(400).json({ error: 'Invalid OTP' });
  }
});


app.get('/google', async (req, res) => {
  const authUrl = oAuth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: scopes,
  });
  
  console.log(authUrl);
  //res.redirect(authUrl);
  res.send('Authorization URL opened. Please check your browser.');

});

app.get('/callback', async (req, res) => {
  const { code } = req.query;

  try {
    const { tokens } = await oAuth2Client.getToken(code);
    console.log('Access Token:', tokens.access_token);
    console.log('Refresh Token:', tokens.refresh_token);
    console.log('Expires in:', tokens.expiry_date);

    // Use the access token to send an email
    await sendEmail(tokens.access_token);

    res.send('Authorization complete. You can close this window.');
  } catch (error) {
    console.error('Error retrieving tokens:', error.message);
    res.status(500).send('Internal Server Error');
  }
});


async function sendEmail(accessToken) {

  const to = 'notoiriousartist@gmail.com';
  const subject = 'Test Email';
  const body = 'This is a test email sent from the Gmail API.';
  
  const emailContent = `To: ${to}\r\nSubject: ${subject}\r\n\r\n${body}`;

  const raw = Buffer.from(emailContent).toString('base64');

  try {
    await axios.post(
      'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
      {
        raw: raw,
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      }
    );
    console.log('Email sent via Gmail API.');
  } catch (error) {
    console.error('Error sending email via Gmail API:', error.response.data);
  }
}

// Fornecedor

const espacoSchema = new mongoose.Schema({
  idFornecedor: Number,
  roomTitle: String,
  price: Number,
  quantity: Number,
  maxGuests: Number,
  latitude: Number,
  longitude: Number,
  address: String,
  phone: String,
  email: String,
  category: String,
  amenities: [String],
  summary: String,
  roomDescription: String,
  images: [{ type: String, required: true }],
});

const Espaco = mongoose.model('espaco', espacoSchema);

app.post('/api/fornecedor/saveRecord', async (req, res) => {
  const recordData = req.body;

  try {
    const base64Images = recordData.images.map((image) => {
      const base64Image = Buffer.from(image.buffer).toString('base64');
      return `data:${image.mimetype};base64,${base64Image}`;
    });

    recordData.images = base64Images;

    const newEspaco = new Espaco(recordData);
    await newEspaco.save();
    console.log('Record saved successfully:', recordData);
    res.status(200).send({ message: 'Record saved successfully' });
  } catch (error) {
    console.error('Error saving record:', error);
    res.status(500).send({ error: 'Internal Server Error' });
  }
});

const FornecedorRequestSchema = new mongoose.Schema({
  nome: String,
  apelido: String,
  email: String,
  password: String,
});

const FornecedorRequest = mongoose.model('FornecedorRequest', FornecedorRequestSchema);

app.post('/api/fornecedor/register', async (req, res) => {
  try {
    const { nome, apelido, email, password } = req.body;

    const existingUser = await FornecedorRequest.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    const newUser = new FornecedorRequest({ nome, apelido, email, password });
    await newUser.save();

    res.json({ message: 'Registration successful' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});




const PORT =  3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));