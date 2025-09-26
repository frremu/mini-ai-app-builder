import React, { useState } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { analyzeRequirements } from '../services/api';

const RequirementCapture = ({ onRequirementCaptured }) => {
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!description.trim()) {
      setError('Please describe your app');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await analyzeRequirements(description);
      onRequirementCaptured(result.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to analyze requirements');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="requirement-capture">
      <div className="step-indicator">
        <div className="step active">
          <div className="step-number">1</div>
          <div className="step-label">Describe Your App</div>
        </div>
        <div className="step-connector"></div>
        <div className="step">
          <div className="step-number">2</div>
          <div className="step-label">Review Requirements</div>
        </div>
        <div className="step-connector"></div>
        <div className="step">
          <div className="step-number">3</div>
          <div className="step-label">Generate UI</div>
        </div>
      </div>

      <div className="card">
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Sparkles size={48} color="#3b82f6" style={{ marginBottom: '16px' }} />
          <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>
            Describe Your App Idea
          </h2>
          <p style={{ color: '#6b7280' }}>
            Tell us what kind of app you want to build. Be as detailed as possible!
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="description" className="form-label">
              App Description
            </label>
            <textarea
              id="description"
              className="form-textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Example: I want an app to manage student courses and grades. Teachers can add courses, students can enroll, and admins can manage reports and analytics..."
              rows={6}
              disabled={loading}
            />
          </div>

          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          <div style={{ textAlign: 'center' }}>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading || !description.trim()}
              style={{ minWidth: '200px' }}
            >
              {loading ? (
                <div className="loading">
                  <div className="spinner" style={{ width: '20px', height: '20px', marginRight: '8px' }}></div>
                  Analyzing...
                </div>
              ) : (
                <>
                  <Send size={20} style={{ marginRight: '8px' }} />
                  Analyze Requirements
                </>
              )}
            </button>
          </div>
        </form>

        <div style={{ marginTop: '32px', padding: '20px', backgroundColor: '#f8fafc', borderRadius: '8px' }}>
          <h4 style={{ marginBottom: '12px', color: '#374151' }}>💡 Tips for better results:</h4>
          <ul style={{ color: '#6b7280', lineHeight: '1.6', paddingLeft: '20px' }}>
            <li>Mention the main entities (users, products, orders, etc.)</li>
            <li>Describe different user roles (admin, user, manager, etc.)</li>
            <li>List key features you want (add, edit, view, reports, etc.)</li>
            <li>Be specific about the type of data to store</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RequirementCapture;
