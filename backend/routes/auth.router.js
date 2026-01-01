import express from 'express';
import { loginController, logoutController, registerController, refreshTokenController } from '../controllers/auth.controller.js';

// Initialize the app
const authRoutes = express();

authRoutes.get('/logout', logoutController);
// Register route
authRoutes.post('/register', registerController);

// Login route
authRoutes.post('/login', loginController);

// Refresh token route
authRoutes.post('/refresh-token', refreshTokenController);

// Export the router
export default authRoutes;