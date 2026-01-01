import mongoose from 'mongoose';

const MONGODB_URI = 'mongodb+srv://mmakiesse:Madas20190346@cluster0.yjfjsoy.mongodb.net/?retryWrites=true&w=majority';

const connectDB = async () => {
 try {
    const conn = await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB connected: ${conn.connection.host}`);
 } catch (err) {
    console.error(`Error: ${err.message}`);
 }
};

export default connectDB;