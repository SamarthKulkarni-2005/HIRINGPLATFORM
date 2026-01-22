import React, { useState, useEffect } from 'react';
import { getMatches } from '../../services/api';
import { Target, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const MatchesList = () => {
  const [matches, setMatches] = useState({ strong: [], partial: [], weak: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      const response = await getMatches();
      setMatches(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch matches');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="card">
        <div className="loading">Loading matches...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  const MatchSection = ({ title, matches, category, icon: Icon, color }) => (
    <div className="matches-section">
      <h3 className="matches-title" style={{ color }}>
        <Icon size={24} />
        {title} ({matches.length})
      </h3>
      {matches.length === 0 ? (
        <div className="empty-state">
          <p>No {title.toLowerCase()} found</p>
        </div>
      ) : (
        matches.map((match, index) => (
          <div key={index} className={`match-item ${category}`}>
            <div className="match-header">
              <h4 className="match-title">{match.job.title}</h4>
              <span className={`match-percentage ${category}`}>
                {match.matchPercentage}% Match
              </span>
            </div>
            <p style={{ color: '#6b7280', marginBottom: '0.5rem' }}>
              {match.job.description.substring(0, 150)}...
            </p>
            <div style={{ marginTop: '0.5rem' }}>
              <strong style={{ fontSize: '0.9rem', color: '#6b7280' }}>Required Skills:</strong>
              <div className="match-skills">
                {match.job.requiredSkills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
            {match.job.location && (
              <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#6b7280' }}>
                📍 {match.job.location}
              </p>
            )}
          </div>
        ))
      )}
    </div>
  );

  const totalMatches = matches.strong.length + matches.partial.length + matches.weak.length;

  return (
    <div className="card">
      <div className="card-header">
        <Target size={24} color="#6366f1" />
        <h2 className="card-title">Your Job Matches</h2>
      </div>

      <div className="card-content">
        {totalMatches === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📄</div>
            <h3>No matches found</h3>
            <p>Upload your resume first to see job matches</p>
          </div>
        ) : (
          <>
            <MatchSection
              title="Strong Matches"
              matches={matches.strong}
              category="strong"
              icon={TrendingUp}
              color="#10b981"
            />
            <MatchSection
              title="Partial Matches"
              matches={matches.partial}
              category="partial"
              icon={Minus}
              color="#f59e0b"
            />
            <MatchSection
              title="Weak Matches"
              matches={matches.weak}
              category="weak"
              icon={TrendingDown}
              color="#ef4444"
            />
          </>
        )}
      </div>
    </div>
  );
};

export default MatchesList;
