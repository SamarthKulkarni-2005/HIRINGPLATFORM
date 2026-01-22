import React, { useState } from 'react';
import { uploadResume } from '../../services/api';
import { Upload, FileText, CheckCircle } from 'lucide-react';

const ResumeUpload = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [extractedData, setExtractedData] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setSuccess(false);
      setError('');
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file first');
      return;
    }

    setUploading(true);
    setError('');
    setSuccess(false);

    const formData = new FormData();
    formData.append('resume', file);

    try {
      const response = await uploadResume(formData);
      setExtractedData(response.data.extractedData);
      setSuccess(true);
      setFile(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload resume');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <Upload size={24} color="#6366f1" />
        <h2 className="card-title">Upload Your Resume</h2>
      </div>

      <div className="card-content">
        {success && (
          <div className="alert alert-success">
            <CheckCircle size={20} style={{ display: 'inline', marginRight: '0.5rem' }} />
            Resume uploaded and analyzed successfully!
          </div>
        )}

        {error && <div className="alert alert-error">{error}</div>}

        <div className="form-group">
          <label className="form-file">
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
            <FileText size={48} color="#6366f1" style={{ margin: '0 auto 1rem' }} />
            <div>{file ? file.name : 'Click to select your resume (PDF, DOC, DOCX)'}</div>
          </label>
        </div>

        <button
          onClick={handleUpload}
          className="btn btn-primary"
          style={{ width: '100%' }}
          disabled={uploading || !file}
        >
          {uploading ? 'Analyzing Resume...' : 'Upload & Analyze'}
        </button>

        {extractedData && (
          <div style={{ marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Extracted Information</h3>
            
            {extractedData.skills && extractedData.skills.length > 0 && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ color: '#6b7280', marginBottom: '0.5rem' }}>Skills</h4>
                <div className="match-skills">
                  {extractedData.skills.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            )}

            {extractedData.education && extractedData.education.length > 0 && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ color: '#6b7280', marginBottom: '0.5rem' }}>Education</h4>
                <ul>
                  {extractedData.education.map((edu, index) => (
                    <li key={index}>{edu}</li>
                  ))}
                </ul>
              </div>
            )}

            {extractedData.experience && extractedData.experience.length > 0 && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ color: '#6b7280', marginBottom: '0.5rem' }}>Experience</h4>
                <ul>
                  {extractedData.experience.map((exp, index) => (
                    <li key={index}>{exp}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeUpload;
