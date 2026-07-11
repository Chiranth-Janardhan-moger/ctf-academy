import React from 'react';

interface FlagSubmissionProps {
  submissionFlag: string;
  setSubmissionFlag: (flag: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  feedback: { status: 'success' | 'error' | null, text: string };
}

export const FlagSubmission: React.FC<FlagSubmissionProps> = ({ 
  submissionFlag, 
  setSubmissionFlag, 
  onSubmit, 
  feedback 
}) => {
  return (
    <div className="flag-submission-panel">
      <div className="flag-box">
        <h4>🚩 Submit Security Flag</h4>
        <p>Extract the correct flag from the sandbox, input it below and submit to unlock progress.</p>
      </div>
      
      <form onSubmit={onSubmit} className="flag-input-group">
        <input 
          type="text" 
          placeholder="Format: CTF{...}" 
          value={submissionFlag}
          onChange={(e) => setSubmissionFlag(e.target.value)}
          className="flag-input"
        />
        <button type="submit" className="btn-primary">
          Verify Flag
        </button>
      </form>
      
      {feedback.status && (
        <div style={{ 
          padding: '10px 14px', 
          borderRadius: '6px', 
          fontSize: '0.9rem', 
          fontWeight: '500', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px',
          background: feedback.status === 'success' ? 'var(--accent-green-glow)' : 'var(--accent-red-glow)',
          color: feedback.status === 'success' ? 'var(--accent-green)' : 'var(--accent-red)',
          border: `1px solid ${feedback.status === 'success' ? 'var(--accent-green)' : 'var(--accent-red)'}`
        }}>
          <span>{feedback.text}</span>
        </div>
      )}
    </div>
  );
};
export default FlagSubmission;
