import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import User from './models/User.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const testLogin = async () => {
  try {
    console.log('Connecting to MongoDB...');
    console.log('URI:', process.env.MONGODB_URI ? 'Found' : 'NOT FOUND');
    
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected\n');

    console.log('Looking for user...');
    const user = await User.findOne({ email: 'student1@gmail.com' });
    
    if (!user) {
      console.log('❌ User not found');
      await mongoose.connection.close();
      process.exit(1);
    }

    console.log('✅ User found:', user.email);
    console.log('Has matchPassword method?', typeof user.matchPassword === 'function');

    console.log('\nTesting password: password123');
    const isMatch = await user.matchPassword('password123');
    
    console.log('\nResult:', isMatch ? '✅ MATCH' : '❌ NO MATCH');

    await mongoose.connection.close();
    console.log('\nConnection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

console.log('Starting test...');
testLogin();
