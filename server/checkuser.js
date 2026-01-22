import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import User from './models/User.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const checkUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    const users = await User.find({}).limit(5);
    console.log('\nFirst 5 users:');
    users.forEach(user => {
      console.log(`- ${user.email} (${user.role})`);
    });

    const student1 = await User.findOne({ email: 'student1@gmail.com' });
    if (student1) {
      console.log('\n✅ student1@gmail.com exists');
      console.log('Password hash:', student1.password.substring(0, 20) + '...');
    } else {
      console.log('\n❌ student1@gmail.com does NOT exist');
    }

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

checkUsers();
