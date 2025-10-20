import React from 'react';
import './AnalysisResults.css';

const AnalysisResults = ({ analysis }) => {
  if (!analysis) {
    return (
      <div className="analysis-results">
        <h3>📊 Analysis Results</h3>
        <p>Enter code and click "Analyze Code" to see insights</p>
      </div>
    );
  }

  return (
    <div className="analysis-results">
      <h3>📊 Analysis Results</h3>
      
      <div className="result-section">
        <h4>✅ Code Quality</h4>
        <p>{analysis.quality}</p>
      </div>

      <div className="result-section">
        <h4>💡 Suggestions</h4>
        <ul>
          {analysis.suggestions.map((suggestion, index) => (
            <li key={index}>{suggestion}</li>
          ))}
        </ul>
      </div>

      <div className="result-section">
        <h4>⚠️ Potential Issues</h4>
        <ul>
          {analysis.issues.map((issue, index) => (
            <li key={index}>{issue}</li>
          ))}
        </ul>
      </div>

      <div className="result-section">
        <h4>🎯 Best Practices</h4>
        <ul>
          {analysis.bestPractices.map((practice, index) => (
            <li key={index}>{practice}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AnalysisResults;
