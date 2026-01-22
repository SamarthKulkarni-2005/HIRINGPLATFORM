import React, { useState } from 'react';
import Navbar from '../Common/Navbar';
import ResumeUpload from './ResumeUpload';
import MatchesList from './MatchesList';
import ResumeImprovements from './ResumeImprovements';
import { Upload, Target, Lightbulb } from 'lucide-react';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('upload');

  return (
    <div>
      <Navbar />
      <div className="dashboard">
        <div className="container">
          <div className="dashboard-header">
            <h1 className="dashboard-title">Student Dashboard</h1>
            <p className="dashboard-subtitle">
              Upload your resume and find the perfect job matches
            </p>
          </div>

          <div className="auth-tabs" style={{ marginBottom: '2rem' }}>
            <button
              className={`auth-tab ${activeTab === 'upload' ? 'active' : ''}`}
              onClick={() => setActiveTab('upload')}
            >
              <Upload size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />
              Upload Resume
            </button>
            <button
              className={`auth-tab ${activeTab === 'matches' ? 'active' : ''}`}
              onClick={() => setActiveTab('matches')}
            >
              <Target size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />
              Job Matches
            </button>
            <button
              className={`auth-tab ${activeTab === 'improvements' ? 'active' : ''}`}
              onClick={() => setActiveTab('improvements')}
            >
              <Lightbulb size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />
              Improvements
            </button>
          </div>

          <div>
            {activeTab === 'upload' && <ResumeUpload />}
            {activeTab === 'matches' && <MatchesList />}
            {activeTab === 'improvements' && <ResumeImprovements />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
