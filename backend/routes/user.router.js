import express from 'express';
import * as UserController from '../controllers/user.controller.js';

// Initialize the app
const userRoutes = express();

userRoutes.get('/getAllUsers', UserController.getAllUsers);
userRoutes.put('/updateUser', UserController.updateUser);
userRoutes.delete('/deleteUser', UserController.deleteUser);

export default userRoutes;