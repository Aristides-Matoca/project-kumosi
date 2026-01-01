import User from '../models/User.js';
import {generateOTP, expired} from '../utils/otp.js';


function formatPhoneNumber(phone, countryCode) {
    if (countryCode === 'AO') {
      // Angola phone number format: +244XXXXXXXXX
      return `+244${phone}`;
    }
  
    return phone;
  }
  
  export const register = async (req, res) => {
    try {
       const { name, apelido, email, phone, cargo, password, otp, otp_expiry } = req.body;
      
       const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
   
       if (existingUser) {
         // Return an error if a user with the same email or phone number already exists
         return res.status(400).json({ message: 'Email or phone number already in use.' });
       }
   
       let newUser = new User({ name, apelido, email, phone, cargo, password, otp, otp_expiry});
       await newUser.save();

       res.status(200).json({ message: `Adicionado com sucesso.` }); 
   
       } catch (error) {
         if (error.code === 11000 && error.keyPattern && error.keyValue) {
           // Duplicate key error (E11000) handling
           console.error(`Duplicate key error for ${JSON.stringify(error.keyValue)}`);
           res.status(400).json({ message: 'Duplicate key error', error: error.message });
        } else {
           // Other errors
           console.error('Error during registration:', error.message);
           res.status(500).json({ message: `Internal Server Error ${error.message}` });
         }
       }
   }

export const verifyOTP = async (req, res) => {
  try {
    const { phone, otp } = req.body;

    // Find the user by phone number
    const user = await User.findOne({ phone });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if OTP matches and is not expired
    if (user.otp === otp && new Date() < new Date(user.otp_expiry)) {
      // Clear OTP fields
      user.otp = undefined;
      user.otp_expiry = undefined;
      await user.save();

      res.status(200).json({ message: 'OTP verified successfully' });
    } else {
      res.status(401).json({ message: 'Invalid OTP or OTP expired' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const resendOTP = async (req, res) => {
  try {
    const { phone } = req.body;

    // Find the user by phone number
    const user = await User.findOne({ phone });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Generate and save a new OTP
    let codigo = generateOTP();
    user.otp = codigo;
    user.otp_expiry = expired(); // OTP expiration time: 10 minutes
    await user.save();

    let formattedPhoneNumber = formatPhoneNumber(phone, 'AO');

    // Resend OTP via Twilio
    

    res.status(200).json({ message: 'New OTP sent to your phone.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const sendSMS = (number, codigo) => {
  // Send OTP via Twilio
  let formattedPhoneNumber = formatPhoneNumber(number, 'AO');

}

export default { register, verifyOTP };