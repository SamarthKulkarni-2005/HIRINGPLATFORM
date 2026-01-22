import Job from '../models/Job.js';
import Student from '../models/Student.js';
import Recruiter from '../models/Recruiter.js';
import { validateJobData } from '../utils/validators.js';
import { getCandidatesForJob } from '../services/matchingService.js';

export const postJob = async (req, res) => {
  try {
    const { title, description, requiredSkills, location, jobType } = req.body;

    // Validate job data
    const validation = validateJobData({ title, description, requiredSkills });
    if (!validation.valid) {
      return res.status(400).json({ message: validation.message });
    }

    const recruiter = await Recruiter.findOne({ userId: req.user._id });
    
    if (!recruiter) {
      return res.status(404).json({ message: 'Recruiter profile not found' });
    }

    const job = await Job.create({
      recruiterId: recruiter._id,
      title,
      description,
      requiredSkills,
      location: location || '',
      jobType: jobType || 'full-time'
    });

    res.status(201).json({
      message: 'Job posted successfully',
      job
    });
  } catch (error) {
    console.error('Post job error:', error);
    res.status(500).json({ message: 'Error posting job' });
  }
};

export const getRecruiterJobs = async (req, res) => {
  try {
    const recruiter = await Recruiter.findOne({ userId: req.user._id });
    
    if (!recruiter) {
      return res.status(404).json({ message: 'Recruiter profile not found' });
    }

    const jobs = await Job.find({ recruiterId: recruiter._id }).sort({ postedAt: -1 });
    res.json(jobs);
  } catch (error) {
    console.error('Get recruiter jobs error:', error);
    res.status(500).json({ message: 'Error fetching jobs' });
  }
};

export const getCandidates = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const recruiter = await Recruiter.findOne({ userId: req.user._id });
    
    if (!recruiter || job.recruiterId.toString() !== recruiter._id.toString()) {
      return res.status(403).json({ message: 'Unauthorized access to this job' });
    }

    const candidates = await getCandidatesForJob(Student, jobId, job.requiredSkills);
    
    res.json({
      job: {
        title: job.title,
        requiredSkills: job.requiredSkills
      },
      candidates
    });
  } catch (error) {
    console.error('Get candidates error:', error);
    res.status(500).json({ message: 'Error fetching candidates' });
  }
};

export const getRecruiterProfile = async (req, res) => {
  try {
    const recruiter = await Recruiter.findOne({ userId: req.user._id });
    
    if (!recruiter) {
      return res.status(404).json({ message: 'Recruiter profile not found' });
    }

    res.json(recruiter);
  } catch (error) {
    console.error('Get recruiter profile error:', error);
    res.status(500).json({ message: 'Error fetching profile' });
  }
};
