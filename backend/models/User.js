import mongoose from 'mongoose';
import bcrypt from 'bcryptjs'
const pkg = bcrypt.hashSync;

const saltRounds = 10;

const UserSchema = new mongoose.Schema({
   name: { 
      type: String, 
      required: true 
   },
   apelido: { 
      type: String, 
      required: true 
   },
   phone: { 
      type: String, 
      unique: true 
   },
   email: {
      type: String,
      required: true,
      unique: true
   },
   password: {
      type: String,
      required: true
   },
   cargo: { 
     type: String, 
     required: true 
   },
   otp: String,
   otp_expiry: Date,
   verification_code: String,
   bio: String,
   profilePicture: String
});

UserSchema.pre('save', async function (next) {
 if (!this.isModified('password')) return next();
 this.password = await pkg(this.password, saltRounds);
 next();
});

const User = mongoose.model('User', UserSchema);

export default User;