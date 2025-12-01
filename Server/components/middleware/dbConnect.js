import mongoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();

const uri = process.env.MONGODB_CONNECTION_URI;

async function dbConnect() {
  mongoose.connect(uri).then(() => {
    console.log('Succesfully connected to MongoDB');
  }).catch((error) => {
    console.log('Unable to connect to MongoDB');
    console.log(error);
  });
}

export default dbConnect;