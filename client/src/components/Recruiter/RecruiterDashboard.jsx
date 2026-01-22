import React, { useState } from 'react';
import Navbar from '../Common/Navbar';
import JobPosting from './JobPosting';
import CandidatesList from './CandidatesList';
import { Briefcase, Users } from 'lucide-react';

const RecruiterDashboard = () => {
  const [activeTab, setActiveTab] = useState('post');

  return (
    <div>
      <Navbar />
      <div className="dashboard">
        <div className="container">
          <div className="dashboard-header">
            <h1 className="dashboard-title">Recruiter Dashboard</h1>
            <p className="dashboard-subtitle">
              Post jobs and find the best candidates with AI-powered matching
            </p>
          </div>

          <div className="auth-tabs" style={{ marginBottom: '2rem' }}>
            <button
              className={`auth-tab ${activeTab === 'post' ? 'active' : ''}`}
              onClick={() => setActiveTab('post')}
            >
              <Briefcase size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />
              Post a Job
            </button>
            <button
              className={`auth-tab ${activeTab === 'candidates' ? 'active' : ''}`}
              onClick={() => setActiveTab('candidates')}
            >
              <Users size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />
              View Candidates
            </button>
          </div>

          <div>
            {activeTab === 'post' && <JobPosting />}
            {activeTab === 'candidates' && <CandidatesList />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterDashboard;
