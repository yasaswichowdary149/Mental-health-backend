import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import User from './models/User.js';
import Doctor from './models/Doctor.js';
import Resource from './models/Resource.js';
import SupportGroup from './models/SupportGroup.js';
import connectDB from './config/database.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await Doctor.deleteMany();
    await Resource.deleteMany();
    await SupportGroup.deleteMany();

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@mindfulu.edu',
      password: 'admin123',
      role: 'admin',
    });

    // Create sample student
    const student = await User.create({
      name: 'John Doe',
      email: 'student@mindfulu.edu',
      password: 'student123',
      role: 'student',
    });

    // Create doctors
    const doctors = await Doctor.insertMany([
      {
        name: 'Dr. Sarah Johnson',
        title: 'Clinical Psychologist',
        specialization: 'Anxiety & Depression',
        bio: 'Specialized in cognitive behavioral therapy for anxiety disorders.',
        availability: 'Mon-Fri 9AM-5PM',
        contact: 'sarah@mindfulu.edu',
      },
      {
        name: 'Dr. Michael Chen',
        title: 'Licensed Therapist',
        specialization: 'Stress Management',
        bio: 'Expert in stress reduction techniques and mindfulness practices.',
        availability: 'Tue-Sat 10AM-6PM',
        contact: 'michael@mindfulu.edu',
      },
      {
        name: 'Dr. Emily Rodriguez',
        title: 'Counseling Psychologist',
        specialization: 'Academic Pressure',
        bio: 'Helps students navigate academic challenges and performance anxiety.',
        availability: 'Mon-Thu 8AM-4PM',
        contact: 'emily@mindfulu.edu',
      },
    ]);

    // Create resources
    await Resource.insertMany([
      {
        title: 'Managing Exam Anxiety',
        description: 'Practical strategies to stay calm during test preparation and exams.',
        category: 'guide',
        topic: 'exams',
        causes: 'High expectations, fear of failure, inadequate preparation time.',
        solutions: 'Break study sessions into 25-minute intervals, practice deep breathing, maintain healthy sleep schedule.',
        tips: 'Create a study plan two weeks in advance, take regular breaks, visualize success.',
        author: admin._id,
        url: 'https://mindfulu.edu/exam-anxiety-guide',
        tags: ['exams', 'anxiety', 'study tips'],
        views: 245,
      },
      {
        title: 'Breathing Exercises for Stress Relief',
        description: 'Simple breathing techniques to reduce stress and promote relaxation.',
        category: 'tool',
        topic: 'stress',
        causes: 'Overwhelming workload, time pressure, personal challenges.',
        solutions: 'Practice 4-7-8 breathing: inhale for 4 seconds, hold for 7, exhale for 8.',
        tips: 'Use during breaks, before bed, or when feeling overwhelmed.',
        author: admin._id,
        url: 'https://mindfulu.edu/breathing-exercises',
        tags: ['stress', 'breathing', 'relaxation'],
        views: 189,
      },
      {
        title: 'Building Emotional Resilience',
        description: 'Develop mental strength to handle life\'s challenges effectively.',
        category: 'article',
        topic: 'anxiety',
        causes: 'Negative thinking patterns, lack of coping skills, traumatic experiences.',
        solutions: 'Practice mindfulness meditation, maintain social connections, engage in regular exercise.',
        tips: 'Journal daily gratitudes, challenge negative thoughts, seek professional help when needed.',
        author: admin._id,
        url: 'https://mindfulu.edu/emotional-resilience',
        tags: ['resilience', 'mindfulness', 'coping'],
        views: 156,
      },
      {
        title: 'Sleep Hygiene for Students',
        description: 'Improve sleep quality with these evidence-based habits.',
        category: 'guide',
        topic: 'stress',
        causes: 'Irregular sleep schedule, screen time before bed, caffeine consumption.',
        solutions: 'Maintain consistent sleep/wake times, create a dark cool bedroom, avoid screens 1 hour before bed.',
        tips: 'Limit caffeine after 2PM, establish a bedtime routine, exercise regularly.',
        author: admin._id,
        url: 'https://mindfulu.edu/sleep-hygiene',
        tags: ['sleep', 'habits', 'health'],
        views: 203,
      },
    ]);

    // Create support groups
    await SupportGroup.insertMany([
      {
        name: 'Exam Stress Support',
        description: 'A safe space for students to discuss exam anxiety and share coping strategies.',
        topic: 'Exam Preparation',
        maxMembers: 20,
        phone: '+1-555-0123',
        socialMedia: '@mindfulu_exams',
        members: [student._id],
      },
      {
        name: 'Anxiety Management Group',
        description: 'Weekly discussions on managing anxiety with peer support and professional guidance.',
        topic: 'Mental Health',
        maxMembers: 15,
        phone: '+1-555-0124',
        socialMedia: '@mindfulu_anxiety',
        members: [],
      },
      {
        name: 'Study-Life Balance',
        description: 'Finding harmony between academic demands and personal well-being.',
        topic: 'Work-Life Balance',
        maxMembers: 25,
        phone: '+1-555-0125',
        socialMedia: '@mindfulu_balance',
        members: [],
      },
    ]);

    console.log('✅ Database seeded successfully!');
    console.log('Admin login: admin@mindfulu.edu / admin123');
    console.log('Student login: student@mindfulu.edu / student123');
    process.exit();
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedData();