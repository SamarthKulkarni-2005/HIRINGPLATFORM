import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = 'AIzaSyCNS7tAVciiQA8O0Y7-AyJlQ5IIKFJk8BE';

console.log('Testing with key:', API_KEY);

const genAI = new GoogleGenerativeAI(API_KEY);

async function test() {
  try {
    // CHANGED TO gemini-2.0-flash
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const result = await model.generateContent('Say hello');
    const response = await result.response;
    console.log('✅ Success:', response.text());
  } catch (error) {
    console.error('❌ Failed:', error.message);
  }
}

test();
