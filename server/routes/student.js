import express from 'express';
import { uploadResume, getMatches, getStudentProfile, getImprovements } from '../controllers/studentController.js';
import { protect } from '../middleware/auth.js';
import { checkRole } from '../middleware/roleCheck.js';
import { upload } from '../utils/fileUpload.js';

const router = express.Router();

router.post('/upload-resume', protect, checkRole('student'), upload.single('resume'), uploadResume);
router.get('/matches', protect, checkRole('student'), getMatches);
router.get('/profile', protect, checkRole('student'), getStudentProfile);
router.get('/improvements', protect, checkRole('student'), getImprovements);

export default router;
