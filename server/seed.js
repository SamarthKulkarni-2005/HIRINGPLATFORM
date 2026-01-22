import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import User from './models/User.js';
import Student from './models/Student.js';
import Recruiter from './models/Recruiter.js';
import Job from './models/Job.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

// Sample skills pool
const techSkills = [
  'JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js', 'Angular', 'Vue.js',
  'MongoDB', 'MySQL', 'PostgreSQL', 'AWS', 'Azure', 'Docker', 'Kubernetes',
  'Machine Learning', 'Data Science', 'AI', 'Deep Learning', 'TensorFlow',
  'Django', 'Flask', 'Spring Boot', 'Express.js', 'REST API', 'GraphQL',
  'Git', 'CI/CD', 'Agile', 'Scrum', 'HTML', 'CSS', 'TypeScript', 'Redux'
];

// Sample educations
const educations = [
  'Bachelor of Technology in Computer Science - 2024',
  'Bachelor of Engineering in Information Technology - 2023',
  'Master of Science in Computer Science - 2025',
  'Bachelor of Computer Applications - 2024',
  'Bachelor of Science in Software Engineering - 2023',
  'Master of Technology in Data Science - 2025'
];

// Sample experiences
const experiences = [
  'Software Developer Intern at Tech Corp (2023)',
  'Full Stack Developer at StartupXYZ (2022-2023)',
  'Backend Engineer Intern at CloudSystems (2023)',
  'Frontend Developer at WebSolutions (2022)',
  'Data Analyst Intern at DataTech (2023)',
  'Mobile App Developer at AppCraft (2022-2023)'
];

// Sample certifications
const certifications = [
  'AWS Certified Developer',
  'Google Cloud Professional',
  'MongoDB Certified Developer',
  'Oracle Java Certification',
  'Microsoft Azure Fundamentals',
  'Docker Certified Associate'
];

// Sample projects
const projects = [
  'E-commerce Platform with MERN Stack',
  'AI Chatbot using NLP',
  'Social Media Analytics Dashboard',
  'Real-time Chat Application',
  'Task Management System',
  'Food Delivery Mobile App',
  'Weather Forecasting Application',
  'Inventory Management System'
];

// Job titles and descriptions
const jobData = [
  {
    title: 'Full Stack Developer',
    description: 'Looking for a full stack developer with experience in MERN stack. Should be able to build scalable web applications.',
    skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Express.js', 'REST API'],
    location: 'Bangalore, India',
    jobType: 'full-time'
  },
  {
    title: 'Frontend Developer',
    description: 'Seeking a frontend developer skilled in modern JavaScript frameworks and responsive design.',
    skills: ['React', 'JavaScript', 'HTML', 'CSS', 'TypeScript', 'Redux'],
    location: 'Mumbai, India',
    jobType: 'full-time'
  },
  {
    title: 'Backend Developer',
    description: 'Backend developer needed for building RESTful APIs and microservices architecture.',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'Docker', 'AWS'],
    location: 'Hyderabad, India',
    jobType: 'full-time'
  },
  {
    title: 'Python Developer',
    description: 'Python developer for data processing and backend development.',
    skills: ['Python', 'Django', 'Flask', 'PostgreSQL', 'REST API', 'Docker'],
    location: 'Pune, India',
    jobType: 'full-time'
  },
  {
    title: 'Data Scientist',
    description: 'Data scientist with strong background in machine learning and statistical analysis.',
    skills: ['Python', 'Machine Learning', 'Data Science', 'TensorFlow', 'AI', 'Deep Learning'],
    location: 'Bangalore, India',
    jobType: 'full-time'
  },
  {
    title: 'DevOps Engineer',
    description: 'DevOps engineer to manage cloud infrastructure and CI/CD pipelines.',
    skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Git', 'Linux'],
    location: 'Delhi, India',
    jobType: 'full-time'
  },
  {
    title: 'Mobile App Developer',
    description: 'Mobile app developer for building cross-platform applications.',
    skills: ['React', 'JavaScript', 'Mobile Development', 'REST API', 'Git'],
    location: 'Chennai, India',
    jobType: 'full-time'
  },
  {
    title: 'Machine Learning Engineer',
    description: 'ML engineer to develop and deploy machine learning models.',
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'Deep Learning', 'AI', 'Data Science'],
    location: 'Bangalore, India',
    jobType: 'full-time'
  },
  {
    title: 'Cloud Architect',
    description: 'Cloud architect with expertise in AWS/Azure cloud solutions.',
    skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Microservices', 'CI/CD'],
    location: 'Gurgaon, India',
    jobType: 'full-time'
  },
  {
    title: 'UI/UX Developer',
    description: 'UI/UX developer to create beautiful and intuitive user interfaces.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue.js', 'TypeScript'],
    location: 'Noida, India',
    jobType: 'full-time'
  },
  {
    title: 'Java Developer',
    description: 'Java developer for enterprise application development.',
    skills: ['Java', 'Spring Boot', 'MySQL', 'REST API', 'Microservices', 'Git'],
    location: 'Bangalore, India',
    jobType: 'full-time'
  },
  {
    title: 'Software Engineer Intern',
    description: 'Internship opportunity for computer science students.',
    skills: ['JavaScript', 'Python', 'Git', 'HTML', 'CSS', 'React'],
    location: 'Remote',
    jobType: 'internship'
  },
  {
    title: 'Database Administrator',
    description: 'DBA to manage and optimize database systems.',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQL', 'Database Design', 'Performance Tuning'],
    location: 'Mumbai, India',
    jobType: 'full-time'
  },
  {
    title: 'Angular Developer',
    description: 'Angular developer for building enterprise web applications.',
    skills: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'REST API'],
    location: 'Pune, India',
    jobType: 'full-time'
  },
  {
    title: 'React Native Developer',
    description: 'React Native developer for mobile app development.',
    skills: ['React', 'JavaScript', 'React Native', 'Mobile Development', 'REST API'],
    location: 'Hyderabad, India',
    jobType: 'full-time'
  },
  {
    title: 'Blockchain Developer',
    description: 'Blockchain developer for decentralized application development.',
    skills: ['Blockchain', 'Ethereum', 'Solidity', 'Web3', 'JavaScript', 'Node.js'],
    location: 'Bangalore, India',
    jobType: 'contract'
  },
  {
    title: 'QA Automation Engineer',
    description: 'QA engineer to build automated testing frameworks.',
    skills: ['Testing', 'Automation', 'Selenium', 'JavaScript', 'Python', 'CI/CD'],
    location: 'Chennai, India',
    jobType: 'full-time'
  },
  {
    title: 'Security Engineer',
    description: 'Security engineer to ensure application and infrastructure security.',
    skills: ['Security', 'Penetration Testing', 'Cloud Security', 'Cryptography', 'Linux'],
    location: 'Delhi, India',
    jobType: 'full-time'
  },
  {
    title: 'AI Research Scientist',
    description: 'AI research scientist for cutting-edge AI research and development.',
    skills: ['Python', 'AI', 'Deep Learning', 'Machine Learning', 'TensorFlow', 'Research'],
    location: 'Bangalore, India',
    jobType: 'full-time'
  },
  {
    title: 'Systems Engineer',
    description: 'Systems engineer for infrastructure management and automation.',
    skills: ['Linux', 'Python', 'Bash', 'Docker', 'AWS', 'Automation'],
    location: 'Pune, India',
    jobType: 'full-time'
  }
];

// Company names
const companies = [
  'TechCorp India', 'InnovateSoft', 'CloudSystems Pvt Ltd', 'DataTech Solutions',
  'WebCraft Technologies', 'AI Ventures', 'CodeNinja Labs', 'FutureTech Inc',
  'SmartApps Limited', 'DevOps Masters', 'CyberSec Solutions', 'Analytics Pro',
  'Mobile First Tech', 'Enterprise Solutions', 'StartupHub', 'Digital Dynamics',
  'NextGen Systems', 'Quantum Technologies', 'ByteForce', 'Agile Innovations'
];

// Generate random subset of array
const getRandomSubset = (arr, min, max) => {
  const count = Math.floor(Math.random() * (max - min + 1)) + min;
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Student.deleteMany({});
    await Recruiter.deleteMany({});
    await Job.deleteMany({});

    console.log('Creating students...');
    // Create 20 students
    const studentUsers = [];
    const students = [];

    for (let i = 1; i <= 20; i++) {
      // Let the User model handle password hashing via pre('save') hook
      const user = await User.create({
        email: `student${i}@gmail.com`,
        password: 'password123',  // Plain text - will be hashed by the model
        role: 'student'
      });

      studentUsers.push(user);

      const student = await Student.create({
        userId: user._id,
        name: `Student ${i}`,
        email: user.email,
        resume: {
          filename: `resume_student${i}.pdf`,
          path: `/uploads/resumes/resume_student${i}.pdf`,
          uploadedAt: new Date()
        },
        extractedData: {
          skills: getRandomSubset(techSkills, 4, 10),
          education: [educations[Math.floor(Math.random() * educations.length)]],
          experience: getRandomSubset(experiences, 1, 3),
          certifications: getRandomSubset(certifications, 0, 2),
          projects: getRandomSubset(projects, 1, 3)
        },
        resumeImprovements: [
          'Add quantifiable achievements to your experience section',
          'Include more technical skills relevant to your target role',
          'Add project links or GitHub repository URLs',
          'Improve formatting for better readability',
          'Add a professional summary at the top'
        ]
      });

      students.push(student);
      console.log(`Created student${i}@gmail.com`);
    }

    console.log('Creating recruiters and jobs...');
    // Create 20 recruiters with jobs
    for (let i = 1; i <= 20; i++) {
      // Let the User model handle password hashing
      const user = await User.create({
        email: `recruiter${i}@gmail.com`,
        password: 'password123',  // Plain text - will be hashed by the model
        role: 'recruiter'
      });

      const recruiter = await Recruiter.create({
        userId: user._id,
        email: user.email,
        companyName: companies[i - 1]
      });

      // Create job for this recruiter
      const jobInfo = jobData[i - 1];
      await Job.create({
        recruiterId: recruiter._id,
        title: jobInfo.title,
        description: jobInfo.description,
        requiredSkills: jobInfo.skills,
        location: jobInfo.location,
        jobType: jobInfo.jobType,
        isActive: true
      });

      console.log(`Created recruiter${i}@gmail.com with company ${companies[i - 1]}`);
    }

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`- 20 Students created (student1@gmail.com to student20@gmail.com)`);
    console.log(`- 20 Recruiters created (recruiter1@gmail.com to recruiter20@gmail.com)`);
    console.log(`- 20 Jobs posted`);
    console.log(`\n🔑 All passwords: password123`);
    console.log('\n🚀 You can now login and test the platform!');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedDatabase();
