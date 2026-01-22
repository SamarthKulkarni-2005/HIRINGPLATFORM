import express from 'express';
import { postJob, getRecruiterJobs, getCandidates, getRecruiterProfile } from '../controllers/recruiterController.js';
import { protect } from '../middleware/auth.js';
import { checkRole } from '../middleware/roleCheck.js';

const router = express.Router();

router.post('/job', protect, checkRole('recruiter'), postJob);
router.get('/jobs', protect, checkRole('recruiter'), getRecruiterJobs);
router.get('/candidates/:jobId', protect, checkRole('recruiter'), getCandidates);
router.get('/profile', protect, checkRole('recruiter'), getRecruiterProfile);

export default router;
