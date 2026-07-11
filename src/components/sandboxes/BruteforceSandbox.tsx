import React from 'react';

interface BruteforceSandboxProps {
  username: string;
  setUsername: (u: string) => void;
  password: string;
  setPassword: (p: string) => void;
  feedback: string;
  onSubmit: () => void;
  onDownloadWordlist: () => void;
  wordlistContent: string;
}

export const BruteforceSandbox: React.FC<BruteforceSandboxProps> = ({
  username,
  setUsername,
  password,
  setPassword,
  feedback,
  onSubmit,
  onDownloadWordlist,
  wordlistContent
}) => {
  return (
    <div className="sandbox-container" style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Login Form */}
        <div style={{ borderRight: '1px solid var(--border-muted)', paddingRight: '20px' }}>
          <h4 style={{ marginBottom: '12px', fontSize: '1rem', color: 'var(--accent-purple)' }}>🔐 Corporate Login Portal</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '4px' }}>Username</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{ width: '100%', padding: '8px', border: '1px solid var(--border-bright)', borderRadius: '6px', background: 'var(--bg-panel)', color: 'var(--text-primary)', boxSizing: 'border-box' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '4px' }}>Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: '100%', padding: '8px', border: '1px solid var(--border-bright)', borderRadius: '6px', background: 'var(--bg-panel)', color: 'var(--text-primary)', boxSizing: 'border-box' }}
              />
            </div>
            <button 
              onClick={onSubmit}
              style={{ marginTop: '10px', padding: '10px', background: 'var(--accent-purple)', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', textAlign: 'center' }}
            >
              Log In
            </button>
          </div>
        </div>

        {/* Password List on the side */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h4 style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>📋 Wordlist (credentials.txt)</h4>
            <button 
              onClick={onDownloadWordlist}
              className="burp-btn"
              style={{ fontSize: '10px', padding: '2px 6px' }}
            >
              Download wordlist
            </button>
          </div>
          <div style={{ height: '170px', overflowY: 'auto', background: 'var(--code-bg)', border: '1px solid var(--border-muted)', padding: '10px', borderRadius: '6px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
            {wordlistContent.split('\n').map((line, idx) => (
              <div key={idx} style={{ padding: '2px 0', borderBottom: '1px solid rgba(0,0,0,0.03)', display: 'flex', justifyContent: 'space-between' }}>
                <span>{line.split(':')[0]}</span>
                <span style={{ color: 'var(--accent-cyan)' }}>{line.split(':')[1]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {feedback && (
        <div style={{ 
          padding: '10px', 
          background: feedback.includes('Success') ? 'var(--accent-green-glow)' : 'var(--accent-red-glow)', 
          border: `1px solid ${feedback.includes('Success') ? 'var(--accent-green)' : 'var(--accent-red)'}`, 
          borderRadius: '6px',
          fontSize: '13px',
          fontFamily: 'var(--font-mono)',
          whiteSpace: 'pre-wrap',
          textAlign: 'center'
        }}>
          {feedback}
        </div>
      )}
    </div>
  );
};
export default BruteforceSandbox;
