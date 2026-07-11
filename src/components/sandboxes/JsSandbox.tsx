import React from 'react';

interface JsSandboxProps {
  pinInput: string;
  setPinInput: (p: string) => void;
  pinFeedback: string;
  onSubmit: () => void;
}

export const JsSandbox: React.FC<JsSandboxProps> = ({
  pinInput,
  setPinInput,
  pinFeedback,
  onSubmit
}) => {
  return (
    <div className="sandbox-container" style={{ textAlign: 'left' }}>
      <h3>Secure Gatekeeper Portal</h3>
      <p>Please enter the 4-digit master PIN to unlock the security vault.</p>
      
      <div style={{ margin: '20px 0', display: 'flex', gap: '8px' }}>
        <input 
          type="text" 
          placeholder="Enter PIN" 
          value={pinInput}
          onChange={(e) => setPinInput(e.target.value)}
          style={{ padding: '8px 12px', border: '1px solid var(--border-bright)', borderRadius: '6px', background: 'var(--bg-panel)', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', width: '120px', textAlign: 'center' }}
        />
        <button 
          onClick={onSubmit}
          style={{ padding: '8px 16px', background: 'var(--accent-purple)', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Verify PIN
        </button>
      </div>
      
      {pinFeedback && (
        <div style={{ 
          padding: '10px', 
          background: pinFeedback.includes('Success') ? 'var(--accent-green-glow)' : 'var(--accent-red-glow)', 
          border: `1px solid ${pinFeedback.includes('Success') ? 'var(--accent-green)' : 'var(--accent-red)'}`, 
          borderRadius: '6px',
          fontSize: '13px',
          fontFamily: 'var(--font-mono)'
        }}>
          {pinFeedback}
        </div>
      )}
      
      <p className="text-muted" style={{ fontSize: '12px', marginTop: '15px' }}>
        💡 Open your browser's **real Console** (F12), inspect global variables: type <code>bypassAuth = true</code> or read <code>correctPin</code>, and verify again.
      </p>
    </div>
  );
};
export default JsSandbox;
