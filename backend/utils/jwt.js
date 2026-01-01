import jwt from 'jsonwebtoken';
import crypto from 'node:crypto'

const crpt = crypto;

const accessTokenSecret = crpt.randomBytes(64).toString('hex');
const refreshTokenSecret = crpt.randomBytes(64).toString('hex');

export default {accessTokenSecret, refreshTokenSecret}

// Generate access token
export const generateAccessToken = (user) => {
   const payload = {
      id: user._id,
      email: user.email,
      // Add any other user-related data you want to include
    };
 return jwt.sign(payload, accessTokenSecret, { expiresIn: '30m' });
};

// Generate refresh token
export const generateRefreshToken = (user) => {
   const payload = {
      id: user._id,
      email: user.email,
      // Add any other user-related data you want to include
    };
 return jwt.sign(payload, refreshTokenSecret, { expiresIn: '1d' });
};


// Verify access token
export const verifyAccessToken = (token) => {
 try {
    const decoded = jwt.verify(token, accessTokenSecret);
    return decoded;
 } catch (error) {
    console.log('Error verifying access token:', error);
    return null;
 }
};

// Verify refresh token
export const verifyRefreshToken = (token) => {
 try {
    const decoded = jwt.verify(token, refreshTokenSecret);
    return decoded;
 } catch (error) {
    console.log('Error verifying refresh token:', error);
    return null;
 }
};
