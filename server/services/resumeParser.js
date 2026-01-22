import fs from 'fs';
import pdf from 'pdf-parse';
import { parseResumeWithGemini } from './geminiService.js';

export const extractTextFromPDF = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdf(dataBuffer);
    return data.text;
  } catch (error) {
    console.error('Error extracting text from PDF:', error);
    throw error;
  }
};

export const parseResume = async (filePath) => {
  try {
    // Extract text from PDF
    const resumeText = await extractTextFromPDF(filePath);
    
    // Parse with Gemini
    const extractedData = await parseResumeWithGemini(resumeText);
    
    return extractedData;
  } catch (error) {
    console.error('Error parsing resume:', error);
    throw error;
  }
};
