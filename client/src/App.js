import React, { useState } from 'react';
import RequirementCapture from './components/RequirementCapture';
import RequirementDisplay from './components/RequirementDisplay';
import UIGenerator from './components/UIGenerator';
import './App.css';

function App() {
  const [currentStep, setCurrentStep] = useState('capture');
  const [requirement, setRequirement] = useState(null);
  const [generatedUI, setGeneratedUI] = useState(null);

  const handleRequirementCaptured = (requirementData) => {
    setRequirement(requirementData);
    setCurrentStep('display');
  };

  const handleGenerateUI = (uiData) => {
    setGeneratedUI(uiData);
    setCurrentStep('generator');
  };

  const handleBackToCapture = () => {
    setCurrentStep('capture');
    setRequirement(null);
    setGeneratedUI(null);
  };

  const handleBackToDisplay = () => {
    setCurrentStep('display');
    setGeneratedUI(null);
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="container">
          <h1>Mini AI App Builder</h1>
          <p>Describe your app and watch AI generate a working UI prototype</p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {currentStep === 'capture' && (
            <RequirementCapture onRequirementCaptured={handleRequirementCaptured} />
          )}
          
          {currentStep === 'display' && requirement && (
            <RequirementDisplay 
              requirement={requirement}
              onGenerateUI={handleGenerateUI}
              onBack={handleBackToCapture}
            />
          )}
          
          {currentStep === 'generator' && generatedUI && (
            <UIGenerator 
              uiConfig={generatedUI}
              onBack={handleBackToDisplay}
            />
          )}
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>&copy; 2024 Mini AI App Builder. Built with React, Node.js, and AI.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
