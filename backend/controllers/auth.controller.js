import { Util } from 'reactstrap';
import User from '../models/User.js';
import { generateAccessToken, generateRefreshToken, verifyAccessToken } from '../utils/jwt.js';
import { register } from './otp.controller.js';
import bcrypt from 'bcryptjs';
import util from 'util'



export const registerController = async (req, res) => {
    
    try{
        // Create a new user
        await register(req, res);

    }catch (err) {
        res.status(400).json({ message: err.message });
    }

}

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if(email == '' || password == '' || !password || !email){
      return res.status(400).json({ message: 'Email ou palavra-passe incorrectos.' });
    }


    // Find the user in the MongoDB Atlas database
    const user = await User.findOne({ email });

    // Compare the plain password with the hashed password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!user || !isPasswordValid){
      return res.status(400).json({ message: 'Email ou palavra-passe incorrectos.' });
    }

    // If the password is valid, generate tokens and send the response
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    res.cookie('access_token', accessToken, { httpOnly: true });
    res.cookie('refresh_token', refreshToken, { httpOnly: true });
    res.status(200).json({ accessToken, refreshToken });

    // Redirect the user to the authorization URL for the Gmail API
    res.redirect('/gmail');

 } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal Server Error' });
 }
  };

export const refreshTokenController = async (req, res) => {
    const { refreshToken } = req.body;
  
    // Verify the refresh token
    const decoded = verifyAccessToken(refreshToken);
  
    // Find the user by their ID
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).send('Unauthorized.');
  
    // Generate a new access token
    const accessToken = generateAccessToken(user);
  
    // Send the new access token as a response
    res.status(200).json({ accessToken });
}

export const logoutController = async (req, res) => {
    // Log out the user
    req.logout();
    res.redirect('/');
}
