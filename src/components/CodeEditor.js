import React, { useState } from 'react';
import './CodeEditor.css';

const CodeEditor = ({ onCodeChange, onAnalyze }) => {
  const [code, setCode] = useState(`// Welcome to Code Assistant!\n// Enter your code here and click Analyze\n\nfunction example() {\n  return "Hello, World!";\n}`);

  const handleCodeChange = (e) => {
    const newCode = e.target.value;
    setCode(newCode);
    onCodeChange(newCode);
  };

  return (
    <div className="code-editor">
      <div className="editor-header">
        <h3>💻 Code Editor</h3>
        <button className="analyze-btn" onClick={() => onAnalyze(code)}>
          🔍 Analyze Code
        </button>
      </div>
      <textarea
        className="code-input"
        value={code}
        onChange={handleCodeChange}
        placeholder="Enter your code here..."
        spellCheck="false"
      />
    </div>
  );
};

export default CodeEditor;
