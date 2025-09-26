import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Users, Database, Settings, Zap } from 'lucide-react';
import { generateUI } from '../services/api';

const RequirementDisplay = ({ requirement, onGenerateUI, onBack }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerateUI = async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await generateUI(requirement.id);
      onGenerateUI(result.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate UI');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="requirement-display">
      <div className="step-indicator">
        <div className="step completed">
          <div className="step-number">✓</div>
          <div className="step-label">Describe Your App</div>
        </div>
        <div className="step-connector" style={{ backgroundColor: '#10b981' }}></div>
        <div className="step active">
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.5rem', color: '#1f2937' }}>
            Extracted Requirements
          </h2>
          <button onClick={onBack} className="btn btn-outline">
            <ArrowLeft size={16} style={{ marginRight: '8px' }} />
            Back
          </button>
        </div>

        <div className="grid grid-2">
          <div className="card" style={{ margin: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
              <Zap size={24} color="#3b82f6" style={{ marginRight: '12px' }} />
              <h3 style={{ fontSize: '1.1rem', color: '#1f2937' }}>App Name</h3>
            </div>
            <p style={{ fontSize: '1.2rem', fontWeight: '600', color: '#3b82f6' }}>
              {requirement.appName}
            </p>
          </div>

          <div className="card" style={{ margin: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
              <Users size={24} color="#10b981" style={{ marginRight: '12px' }} />
              <h3 style={{ fontSize: '1.1rem', color: '#1f2937' }}>User Roles</h3>
            </div>
            <div>
              {requirement.roles.map((role, index) => (
                <span key={index} className="badge badge-primary">
                  {role}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-2">
          <div className="card" style={{ margin: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
              <Database size={24} color="#f59e0b" style={{ marginRight: '12px' }} />
              <h3 style={{ fontSize: '1.1rem', color: '#1f2937' }}>Entities</h3>
            </div>
            <div>
              {requirement.entities.map((entity, index) => (
                <div key={index} style={{ marginBottom: '12px', padding: '12px', backgroundColor: '#f8fafc', borderRadius: '8px' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
                    {entity.name}
                  </h4>
                  <div>
                    {entity.fields.map((field, fieldIndex) => (
                      <span key={fieldIndex} className="badge" style={{ marginRight: '4px', marginBottom: '4px' }}>
                        {field.name} ({field.type})
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ margin: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
              <Settings size={24} color="#8b5cf6" style={{ marginRight: '12px' }} />
              <h3 style={{ fontSize: '1.1rem', color: '#1f2937' }}>Features</h3>
            </div>
            <div>
              {requirement.features.map((feature, index) => (
                <span key={index} className="badge badge-success">
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </div>

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <button
            onClick={handleGenerateUI}
            className="btn btn-primary"
            disabled={loading}
            style={{ minWidth: '200px' }}
          >
            {loading ? (
              <div className="loading">
                <div className="spinner" style={{ width: '20px', height: '20px', marginRight: '8px' }}></div>
                Generating UI...
              </div>
            ) : (
              <>
                <ArrowRight size={20} style={{ marginRight: '8px' }} />
                Generate UI
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RequirementDisplay;
