import React, { useState } from 'react';
import './App.css';
import CodeEditor from './components/CodeEditor';
import AnalysisResults from './components/AnalysisResults';
import { analyzeCode } from './utils/codeAnalyzer';

function App() {
  const [currentCode, setCurrentCode] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleCodeChange = (code) => {
    setCurrentCode(code);
  };

  const handleAnalyze = async (code) => {
    setIsAnalyzing(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const analysisResult = analyzeCode(code);
    setAnalysis(analysisResult);
    setIsAnalyzing(false);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🤖 Code Assistant</h1>
        <p>AI-powered code analysis and suggestions</p>
      </header>

      <main className="App-main">
        <CodeEditor 
          onCodeChange={handleCodeChange}
          onAnalyze={handleAnalyze}
        />
        
        {isAnalyzing ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Analyzing your code...</p>
          </div>
        ) : (
          <AnalysisResults analysis={analysis} />
        )}
      </main>

      <footer className="App-footer">
        <p>Built with React • AI-Powered Code Analysis</p>
      </footer>
    </div>
  );
}

export default App;
