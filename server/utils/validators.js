export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const validateJobData = (jobData) => {
  const { title, description, requiredSkills } = jobData;
  
  if (!title || title.trim().length === 0) {
    return { valid: false, message: 'Job title is required' };
  }
  
  if (!description || description.trim().length === 0) {
    return { valid: false, message: 'Job description is required' };
  }
  
  if (!requiredSkills || !Array.isArray(requiredSkills) || requiredSkills.length === 0) {
    return { valid: false, message: 'At least one required skill must be provided' };
  }
  
  return { valid: true };
};
