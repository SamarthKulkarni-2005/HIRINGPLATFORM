import Student from '../models/Student.js';
import Job from '../models/Job.js';
import { parseResume } from '../services/resumeParser.js';
import { getResumeImprovements } from '../services/geminiService.js';
import { getMatchesForStudent } from '../services/matchingService.js';

export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a resume file' });
    }

    const student = await Student.findOne({ userId: req.user._id });
    
    if (!student) {
      return res.status(404).json({ message: 'Student profile not found' });
    }

    // Parse resume with Gemini
    const extractedData = await parseResume(req.file.path);

    // Get resume improvements
    const improvements = await getResumeImprovements(extractedData);

    // Update student profile
    student.resume = {
      filename: req.file.filename,
      path: req.file.path,
      uploadedAt: new Date()
    };
    student.extractedData = extractedData;
    student.resumeImprovements = improvements;

    await student.save();

    res.json({
      message: 'Resume uploaded and parsed successfully',
      extractedData,
      improvements
    });
  } catch (error) {
    console.error('Upload resume error:', error);
    res.status(500).json({ message: 'Error processing resume', error: error.message });
  }
};

export const getMatches = async (req, res) => {
  try {
    const matches = await getMatchesForStudent(Student, Job, req.user._id);
    res.json(matches);
  } catch (error) {
    console.error('Get matches error:', error);
    res.status(500).json({ message: 'Error fetching matches' });
  }
};

export const getStudentProfile = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user._id });
    
    if (!student) {
      return res.status(404).json({ message: 'Student profile not found' });
    }

    res.json(student);
  } catch (error) {
    console.error('Get student profile error:', error);
    res.status(500).json({ message: 'Error fetching profile' });
  }
};

export const getImprovements = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user._id });
    
    if (!student) {
      return res.status(404).json({ message: 'Student profile not found' });
    }

    if (!student.resumeImprovements || student.resumeImprovements.length === 0) {
      return res.status(404).json({ message: 'No improvements available. Please upload a resume first.' });
    }

    res.json({
      improvements: student.resumeImprovements,
      extractedData: student.extractedData
    });
  } catch (error) {
    console.error('Get improvements error:', error);
    res.status(500).json({ message: 'Error fetching improvements' });
  }
};
