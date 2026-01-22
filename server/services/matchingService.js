export const calculateSkillMatch = (studentSkills, requiredSkills) => {
  if (!studentSkills || !requiredSkills || requiredSkills.length === 0) {
    return 0;
  }

  const normalizedStudentSkills = studentSkills.map(s => s.toLowerCase().trim());
  const normalizedRequiredSkills = requiredSkills.map(s => s.toLowerCase().trim());

  let matchCount = 0;
  
  normalizedRequiredSkills.forEach(requiredSkill => {
    if (normalizedStudentSkills.some(studentSkill => 
      studentSkill.includes(requiredSkill) || requiredSkill.includes(studentSkill)
    )) {
      matchCount++;
    }
  });

  return (matchCount / normalizedRequiredSkills.length) * 100;
};

export const categorizeMatch = (matchPercentage) => {
  if (matchPercentage >= 70) {
    return 'strong';
  } else if (matchPercentage >= 40) {
    return 'partial';
  } else {
    return 'weak';
  }
};

export const getMatchesForStudent = async (Student, Job, studentId) => {
  try {
    const student = await Student.findOne({ userId: studentId });
    if (!student || !student.extractedData.skills) {
      return { strong: [], partial: [], weak: [] };
    }

    const jobs = await Job.find({ isActive: true }).populate('recruiterId');
    
    const matches = {
      strong: [],
      partial: [],
      weak: []
    };

    jobs.forEach(job => {
      const matchPercentage = calculateSkillMatch(
        student.extractedData.skills,
        job.requiredSkills
      );
      
      const matchCategory = categorizeMatch(matchPercentage);
      
      matches[matchCategory].push({
        job: job,
        matchPercentage: Math.round(matchPercentage)
      });
    });

    return matches;
  } catch (error) {
    console.error('Error getting matches:', error);
    throw error;
  }
};

export const getCandidatesForJob = async (Student, jobId, requiredSkills) => {
  try {
    const students = await Student.find({ 
      'extractedData.skills': { $exists: true, $ne: [] } 
    });
    
    const candidates = students.map(student => {
      const matchPercentage = calculateSkillMatch(
        student.extractedData.skills,
        requiredSkills
      );
      
      return {
        email: student.email,
        skills: student.extractedData.skills,
        matchPercentage: Math.round(matchPercentage),
        education: student.extractedData.education,
        experience: student.extractedData.experience
      };
    });

    // Sort by match percentage
    candidates.sort((a, b) => b.matchPercentage - a.matchPercentage);
    
    // Filter out candidates with less than 30% match
    return candidates.filter(c => c.matchPercentage >= 30);
  } catch (error) {
    console.error('Error getting candidates:', error);
    throw error;
  }
};
