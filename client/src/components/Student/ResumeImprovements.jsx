import React, { useState, useEffect } from 'react';
import { getImprovements } from '../../services/api';
import { Lightbulb, CheckCircle } from 'lucide-react';

const ResumeImprovements = () => {
  const [improvements, setImprovements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchImprovements();
  }, []);

  const fetchImprovements = async () => {
    try {
      const response = await getImprovements();
      setImprovements(response.data.improvements);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch improvements');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="card">
        <div className="loading">Loading suggestions...</div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <Lightbulb size={24} color="#6366f1" />
        <h2 className="card-title">Resume Improvement Suggestions</h2>
      </div>

      <div className="card-content">
        {error ? (
          <div className="empty-state">
            <div className="empty-state-icon">📄</div>
            <h3>No suggestions available</h3>
            <p>Upload your resume first to get AI-powered improvement suggestions</p>
          </div>
        ) : improvements.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">✅</div>
            <h3>No improvements found</h3>
            <p>Your resume looks great!</p>
          </div>
        ) : (
          <>
            <div className="alert alert-info" style={{ marginBottom: '1.5rem' }}>
              <Lightbulb size={20} style={{ display: 'inline', marginRight: '0.5rem' }} />
              AI-powered suggestions to enhance your resume and increase your chances
            </div>
            {improvements.map((improvement, index) => (
              <div key={index} className="improvement-item">
                <CheckCircle size={20} className="improvement-icon" />
                <p>{improvement}</p>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default ResumeImprovements;
