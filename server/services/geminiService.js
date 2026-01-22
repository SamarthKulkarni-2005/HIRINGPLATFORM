import { getGeminiModel } from '../config/gemini.js';

export const parseResumeWithGemini = async (resumeText) => {
  try {
    const model = getGeminiModel();
    
    const prompt = `
You are a resume parser. Extract the following merit-based fields from this resume and return ONLY a valid JSON object with no additional text:

{
  "skills": ["skill1", "skill2", ...],
  "education": ["degree1", "degree2", ...],
  "experience": ["job title and company", ...],
  "certifications": ["cert1", "cert2", ...],
  "projects": ["project1", "project2", ...]
}

Focus only on technical skills, educational qualifications, work experience, certifications, and notable projects. Ignore personal information like address, phone number, etc.

Resume text:
${resumeText}

Return only the JSON object:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    throw new Error('Failed to parse JSON from Gemini response');
  } catch (error) {
    console.error('Error parsing resume with Gemini:', error);
    throw error;
  }
};

export const getResumeImprovements = async (extractedData) => {
  try {
    const model = getGeminiModel();
    
    const prompt = `
You are a resume improvement expert. Based on the following extracted resume data, provide 5-7 specific, actionable suggestions to improve the resume. Focus on:
- Skill presentation and keywords
- Experience descriptions
- Achievement quantification
- Overall structure and formatting
- Missing important skills or certifications

Extracted Data:
${JSON.stringify(extractedData, null, 2)}

Return ONLY a valid JSON array of improvement suggestions:
["suggestion1", "suggestion2", ...]
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON array from response
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    throw new Error('Failed to parse improvements from Gemini response');
  } catch (error) {
    console.error('Error getting resume improvements:', error);
    throw error;
  }
};
