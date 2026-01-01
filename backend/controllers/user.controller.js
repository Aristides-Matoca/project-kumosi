import User from "../models/User.js";

// Todos usuários
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update the checkExistingUser function in user.controller.js

export const checkExistingUser =  (email) => {
  try {
    // Use an object as the filter parameter
    
    let existingUser = new User()
    existingUser =  User.findOne({ email });

    return existingUser;
  } catch (error) {
    console.error(error);
    throw new Error('Error checking existing user');
  }
};

export const checkExistingPhone =  (phone) => {
  try {
    // Use an object as the filter parameter
    
    let existingUser = new User()
    existingUser =  User.findOne({ phone });

    return existingUser;
  } catch (error) {
    console.error(error);
    throw new Error('Error checking existing user');
  }
};

// Criar usuário
export const createUser = async (userData) => {

  const { name, apelido, email, phone, cargo, password, otp, otp_expiry } = userData;

  const user = new User({
    name, 
    apelido, 
    email, 
    phone, 
    cargo, 
    password, 
    otp, 
    otp_expiry
  });

  user.save();

  try {
    return user;
  } catch (err) {
    throw new Error(err.message);
  }

};

// Actualizar username
export const updateUser = async (req, res) => {
  if (req.body.name != null) {
    res.user.name = req.body.name;
  }

  if (req.body.apelido != null) {
    res.user.apelido = req.body.apelido;
  }

  if (req.body.cargo != null) {
    res.user.cargo = req.body.cargo;
  }

  if (req.body.email != null) {
    res.user.email = req.body.email;
  }

  if (req.body.password != null) {
    res.user.password = req.body.password;
  }

  if (req.body.phone != null) {
    res.user.phone = req.body.phone;
  }

  try {
    const updatedUser = await res.user.save();
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Apagar conta
export const deleteUser = async (req, res) => {
  try {
    await res.user.remove();
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};