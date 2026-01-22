import React, { useState, useEffect } from 'react';
import { postJob, getRecruiterJobs } from '../../services/api';
import { Briefcase, Plus, CheckCircle } from 'lucide-react';

const JobPosting = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    requiredSkills: '',
    location: '',
    jobType: 'full-time'
  });
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await getRecruiterJobs();
      setJobs(response.data);
    } catch (err) {
      console.error('Failed to fetch jobs', err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    // Convert comma-separated skills to array
    const skillsArray = formData.requiredSkills
      .split(',')
      .map(skill => skill.trim())
      .filter(skill => skill.length > 0);

    if (skillsArray.length === 0) {
      setError('Please provide at least one required skill');
      setLoading(false);
      return;
    }

    try {
      await postJob({
        ...formData,
        requiredSkills: skillsArray
      });
      setSuccess(true);
      setFormData({
        title: '',
        description: '',
        requiredSkills: '',
        location: '',
        jobType: 'full-time'
      });
      fetchJobs();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-grid">
      <div className="card">
        <div className="card-header">
          <Plus size={24} color="#6366f1" />
          <h2 className="card-title">Post a New Job</h2>
        </div>

        <div className="card-content">
          {success && (
            <div className="alert alert-success">
              <CheckCircle size={20} style={{ display: 'inline', marginRight: '0.5rem' }} />
              Job posted successfully!
            </div>
          )}

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Job Title</label>
              <input
                type="text"
                name="title"
                className="form-input"
                placeholder="e.g., Senior Software Engineer"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Job Description</label>
              <textarea
                name="description"
                className="form-textarea"
                placeholder="Describe the role, responsibilities, and qualifications..."
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Required Skills (comma-separated)</label>
              <input
                type="text"
                name="requiredSkills"
                className="form-input"
                placeholder="e.g., JavaScript, React, Node.js, MongoDB"
                value={formData.requiredSkills}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Location</label>
              <input
                type="text"
                name="location"
                className="form-input"
                placeholder="e.g., Bangalore, India (Remote)"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Job Type</label>
              <select
                name="jobType"
                className="form-select"
                value={formData.jobType}
                onChange={handleChange}
              >
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="internship">Internship</option>
                <option value="contract">Contract</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              {loading ? 'Posting Job...' : 'Post Job'}
            </button>
          </form>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <Briefcase size={24} color="#6366f1" />
          <h2 className="card-title">Your Posted Jobs ({jobs.length})</h2>
        </div>

        <div className="card-content">
          {jobs.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">💼</div>
              <p>No jobs posted yet</p>
            </div>
          ) : (
            jobs.map((job) => (
              <div key={job._id} className="match-item">
                <div className="match-header">
                  <h4 className="match-title">{job.title}</h4>
                  <span style={{ fontSize: '0.85rem', color: '#6b7280' }}>
                    {job.jobType}
                  </span>
                </div>
                <p style={{ color: '#6b7280', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                  {job.description.substring(0, 100)}...
                </p>
                <div className="match-skills">
                  {job.requiredSkills.map((skill, idx) => (
                    <span key={idx} className="skill-tag">{skill}</span>
                  ))}
                </div>
                {job.location && (
                  <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: '#6b7280' }}>
                    📍 {job.location}
                  </p>
                )}
                <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: '#6b7280' }}>
                  Posted: {new Date(job.postedAt).toLocaleDateString()}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default JobPosting;
