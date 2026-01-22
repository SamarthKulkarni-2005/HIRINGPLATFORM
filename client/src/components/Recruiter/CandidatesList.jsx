import React, { useState, useEffect } from 'react';
import { getRecruiterJobs, getCandidates } from '../../services/api';
import { Users, Mail, Award } from 'lucide-react';

const CandidatesList = () => {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState('');
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await getRecruiterJobs();
      setJobs(response.data);
    } catch (err) {
      setError('Failed to fetch jobs');
    }
  };

  const handleJobSelect = async (e) => {
    const jobId = e.target.value;
    setSelectedJob(jobId);
    
    if (!jobId) {
      setCandidates([]);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await getCandidates(jobId);
      setCandidates(response.data.candidates);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch candidates');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <Users size={24} color="#6366f1" />
        <h2 className="card-title">Matched Candidates</h2>
      </div>

      <div className="card-content">
        <div className="form-group">
          <label className="form-label">Select a Job</label>
          <select
            className="form-select"
            value={selectedJob}
            onChange={handleJobSelect}
          >
            <option value="">-- Choose a job --</option>
            {jobs.map((job) => (
              <option key={job._id} value={job._id}>
                {job.title}
              </option>
            ))}
          </select>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {loading && <div className="loading">Loading candidates...</div>}

        {!loading && selectedJob && candidates.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">👥</div>
            <h3>No candidates found</h3>
            <p>No students match the requirements for this job yet</p>
          </div>
        )}

        {!loading && candidates.length > 0 && (
          <div>
            <div className="alert alert-info" style={{ marginBottom: '1.5rem' }}>
              Found {candidates.length} matching candidate(s)
            </div>
            {candidates.map((candidate, index) => (
              <div key={index} className="candidate-card">
                <div className="candidate-header">
                  <div>
                    <div className="candidate-email">
                      <Mail size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                      {candidate.email}
                    </div>
                  </div>
                  <span className={`match-percentage ${
                    candidate.matchPercentage >= 70 ? 'strong' : 
                    candidate.matchPercentage >= 40 ? 'partial' : 'weak'
                  }`}>
                    <Award size={16} style={{ display: 'inline', marginRight: '0.25rem' }} />
                    {candidate.matchPercentage}% Match
                  </span>
                </div>

                {candidate.skills && candidate.skills.length > 0 && (
                  <div className="candidate-info">
                    <h4>Skills</h4>
                    <div className="match-skills">
                      {candidate.skills.map((skill, idx) => (
                        <span key={idx} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}

                {candidate.education && candidate.education.length > 0 && (
                  <div className="candidate-info">
                    <h4>Education</h4>
                    <ul style={{ marginLeft: '1.5rem', fontSize: '0.9rem' }}>
                      {candidate.education.map((edu, idx) => (
                        <li key={idx}>{edu}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {candidate.experience && candidate.experience.length > 0 && (
                  <div className="candidate-info">
                    <h4>Experience</h4>
                    <ul style={{ marginLeft: '1.5rem', fontSize: '0.9rem' }}>
                      {candidate.experience.map((exp, idx) => (
                        <li key={idx}>{exp}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CandidatesList;
