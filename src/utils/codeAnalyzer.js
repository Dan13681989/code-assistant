// Mock AI code analysis - will be replaced with real AI API
export const analyzeCode = (code) => {
  // Simple pattern matching for demo purposes
  const lines = code.split('\n');
  const issues = [];
  const suggestions = [];
  const bestPractices = [];
  
  // Analyze for common patterns
  if (code.includes('console.log')) {
    suggestions.push('Consider removing console.log statements for production code');
  }
  
  if (code.includes('var ')) {
    issues.push('Use let/const instead of var for better scoping');
    bestPractices.push('Prefer const for variables that won\'t be reassigned');
  }
  
  if (code.includes('==')) {
    issues.push('Use === instead of == for strict equality checks');
  }
  
  if (code.length > 200) {
    suggestions.push('Consider breaking this into smaller functions');
  }
  
  if (code.includes('function') && !code.includes('return')) {
    issues.push('Function may be missing a return statement');
  }
  
  // Add more analysis based on code patterns
  if (code.includes('setTimeout') || code.includes('setInterval')) {
    bestPractices.push('Remember to clear timers to prevent memory leaks');
  }
  
  if (code.includes('innerHTML')) {
    issues.push('Using innerHTML can be a security risk - consider textContent instead');
  }
  
  // Quality assessment
  let quality = 'Good';
  if (issues.length > 3) quality = 'Needs Improvement';
  if (issues.length === 0 && suggestions.length < 2) quality = 'Excellent';
  
  return {
    quality,
    issues: issues.length > 0 ? issues : ['No major issues found!'],
    suggestions: suggestions.length > 0 ? suggestions : ['Code looks clean!'],
    bestPractices: bestPractices.length > 0 ? bestPractices : ['Good coding practices detected!'],
    lineCount: lines.length,
    characterCount: code.length
  };
};
