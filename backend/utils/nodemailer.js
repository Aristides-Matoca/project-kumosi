import express from 'express';
import connectDB from './configs/db.configs.js';
import cors from 'cors'
import userRoutes from './routes/user.router.js';
import otpRoutes from './routes/otp.router.js';
import authRoutes from './routes/auth.router.js';
import { google } from 'googleapis';
import { web } from './credencial.js';


const app = express();

app.use(express.json());
app.use(cors());

connectDB();

app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/otp', otpRoutes);

const { client_secret, client_id } = web.web ;

const auth = new google.auth.OAuth2(
  client_id,
  client_secret,
  'http://127.0.0.1:3000/callback',
);

const scopes = [
  'https://www.googleapis.com/auth/gmail.send',
  // Add other scopes as needed
];

const authUrl = auth.generateAuthUrl({
    access_type: 'offline',
    scope: scopes,
  });

console.log('Authorize this app by visiting this URL:', authUrl,'\n\n');


app.get('/callback', async (req, res) => {
  const { code } = req.query;

  try {
    const { tokens } = await auth.getToken(code);
    auth.setCredentials(tokens);
    console.log('Access Token:', tokens.access_token);
    console.log('Refresh Token:', tokens.refresh_token);
    console.log('Expires in:', tokens.expiry_date);


    // Create Gmail client
    const gmail = google.gmail({ version: 'v1', auth });

    // Example: Send an email
    const raw = makeEmail();
    const response = await gmail.users.messages.send({
      userId: 'me',
      resource: {
        raw: raw,
      },
    });

    console.log('Email sent:', response.data);
    res.send('Authorization complete. You can close this window.');

  } catch (error) {
    console.error('Error retrieving tokens:', error.message);
  }

});

// Function to generate a raw email
function makeEmail() {
    const to = 'notoiriousartist@gmail.com';
    const subject = 'Test Email';
    const body = 'This is a test email sent from the Gmail API.';
    
    const email = `To: ${to}\r\nSubject: ${subject}\r\n\r\n${body}`;
    const base64EncodedEmail = Buffer.from(email).toString('base64');
    
    return base64EncodedEmail;
}
  
const PORT = 3000;
app.listen(PORT, () => {
console.log(`Server is running at http://localhost:${PORT}`);
});
