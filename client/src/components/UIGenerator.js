import React, { useState } from 'react';
import { ArrowLeft, Eye, Code, Download } from 'lucide-react';

const UIGenerator = ({ uiConfig, onBack }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [viewMode, setViewMode] = useState('preview');

  const renderForm = (form) => (
    <div className="card" style={{ marginBottom: '24px' }}>
      <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', color: '#1f2937' }}>
        {form.title}
      </h3>
      <form>
        <div className="grid grid-2">
          {form.fields.map((field, index) => (
            <div key={index} className="form-group">
              <label className="form-label">
                {field.label}
                {field.required && <span style={{ color: '#ef4444' }}> *</span>}
              </label>
              <input
                type={field.type}
                className="form-input"
                placeholder={field.placeholder}
                disabled
                style={{ backgroundColor: '#f9fafb', cursor: 'not-allowed' }}
              />
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          {form.actions.map((action, index) => (
            <button
              key={index}
              type="button"
              className={`btn ${action.variant === 'primary' ? 'btn-primary' : 'btn-secondary'}`}
              disabled
            >
              {action.label}
            </button>
          ))}
        </div>
      </form>
    </div>
  );

  const renderTable = (table) => (
    <div className="card" style={{ marginBottom: '24px' }}>
      <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', color: '#1f2937' }}>
        {table.title}
      </h3>
      <div style={{ overflowX: 'auto' }}>
        <table className="table">
          <thead>
            <tr>
              {table.columns.map((column, index) => (
                <th key={index}>{column.label}</th>
              ))}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              {table.columns.map((column, index) => (
                <td key={index}>
                  <div style={{ 
                    height: '20px', 
                    backgroundColor: '#e5e7eb', 
                    borderRadius: '4px',
                    width: '80%'
                  }}></div>
                </td>
              ))}
              <td>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {table.actions.map((action, index) => (
                    <button
                      key={index}
                      className="btn btn-outline"
                      style={{ padding: '4px 8px', fontSize: '12px' }}
                      disabled
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderTabContent = (tab) => {
    const roleContent = uiConfig.navigation.items[activeTab];
    
    return (
      <div>
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.5rem', color: '#1f2937', marginBottom: '8px' }}>
            {tab.label} Dashboard
          </h2>
          <p style={{ color: '#6b7280' }}>
            Manage {tab.label.toLowerCase()} related data and features
          </p>
        </div>

        {uiConfig.forms.map((form, index) => renderForm(form))}
        {uiConfig.tables.map((table, index) => renderTable(table))}

        {uiConfig.features.length > 0 && (
          <div className="card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', color: '#1f2937' }}>
              Available Features
            </h3>
            <div>
              {uiConfig.features.map((feature, index) => (
                <button
                  key={index}
                  className="btn btn-outline"
                  style={{ margin: '4px' }}
                  disabled
                >
                  {feature.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="ui-generator">
      <div className="step-indicator">
        <div className="step completed">
          <div className="step-number">✓</div>
          <div className="step-label">Describe Your App</div>
        </div>
        <div className="step-connector" style={{ backgroundColor: '#10b981' }}></div>
        <div className="step completed">
          <div className="step-number">✓</div>
          <div className="step-label">Review Requirements</div>
        </div>
        <div className="step-connector" style={{ backgroundColor: '#10b981' }}></div>
        <div className="step active">
          <div className="step-number">3</div>
          <div className="step-label">Generate UI</div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', color: '#1f2937', marginBottom: '8px' }}>
              {uiConfig.appName} - Generated UI
            </h2>
            <p style={{ color: '#6b7280' }}>
              This is a mock UI generated from your requirements
            </p>
          </div>
          <button onClick={onBack} className="btn btn-outline">
            <ArrowLeft size={16} style={{ marginRight: '8px' }} />
            Back
          </button>
        </div>

        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
          <button
            onClick={() => setViewMode('preview')}
            className={`btn ${viewMode === 'preview' ? 'btn-primary' : 'btn-outline'}`}
          >
            <Eye size={16} style={{ marginRight: '8px' }} />
            Preview
          </button>
          <button
            onClick={() => setViewMode('code')}
            className={`btn ${viewMode === 'code' ? 'btn-primary' : 'btn-outline'}`}
          >
            <Code size={16} style={{ marginRight: '8px' }} />
            View Code
          </button>
          <button className="btn btn-outline" disabled>
            <Download size={16} style={{ marginRight: '8px' }} />
            Export
          </button>
        </div>

        {viewMode === 'preview' && (
          <div>
            <div className="tabs">
              {uiConfig.navigation.items.map((tab, index) => (
                <button
                  key={index}
                  className={`tab ${activeTab === index ? 'active' : ''}`}
                  onClick={() => setActiveTab(index)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="tab-content active">
              {renderTabContent(uiConfig.navigation.items[activeTab])}
            </div>
          </div>
        )}

        {viewMode === 'code' && (
          <div className="card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', color: '#1f2937' }}>
              Generated UI Configuration
            </h3>
            <pre style={{ 
              backgroundColor: '#f8fafc', 
              padding: '16px', 
              borderRadius: '8px', 
              overflow: 'auto',
              fontSize: '14px',
              lineHeight: '1.5'
            }}>
              {JSON.stringify(uiConfig, null, 2)}
            </pre>
          </div>
        )}

        <div style={{ 
          marginTop: '32px', 
          padding: '20px', 
          backgroundColor: '#f0f9ff', 
          borderRadius: '8px',
          border: '1px solid #bae6fd'
        }}>
          <h4 style={{ marginBottom: '12px', color: '#0c4a6e' }}>🎉 Congratulations!</h4>
          <p style={{ color: '#0c4a6e', lineHeight: '1.6' }}>
            Your app UI has been generated successfully! This is a mock interface that demonstrates 
            the structure and functionality based on your requirements. In a real implementation, 
            these forms would be functional and connected to a backend database.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UIGenerator;
