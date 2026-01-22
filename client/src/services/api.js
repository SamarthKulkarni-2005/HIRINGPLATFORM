import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth
export const register = (data) => api.post('/auth/register', data);
export const login = (data) => api.post('/auth/login', data);
export const getProfile = () => api.get('/auth/profile');

// Student
export const uploadResume = (formData) => {
  return api.post('/student/upload-resume', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};
export const getMatches = () => api.get('/student/matches');
export const getStudentProfile = () => api.get('/student/profile');
export const getImprovements = () => api.get('/student/improvements');

// Recruiter
export const postJob = (data) => api.post('/recruiter/job', data);
export const getRecruiterJobs = () => api.get('/recruiter/jobs');
export const getCandidates = (jobId) => api.get(`/recruiter/candidates/${jobId}`);
export const getRecruiterProfile = () => api.get('/recruiter/profile');

export default api;
