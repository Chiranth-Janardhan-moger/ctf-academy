import React from 'react';

interface SqliSandboxProps {
  username: string;
  setUsername: (u: string) => void;
  password: string;
  setPassword: (p: string) => void;
  feedback: string;
  onSubmit: () => void;
}

export const SqliSandbox: React.FC<SqliSandboxProps> = ({
  username,
  setUsername,
  password,
  setPassword,
  feedback,
  onSubmit
}) => {
  return (
    <div className="sandbox-container" style={{ textAlign: 'left' }}>
      <h3>Database Authentication Portal</h3>
      <p>Enter administrative credentials. Concatenated queries execute directly against SQLite.</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px', margin: '0 auto', textAlign: 'left' }}>
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: '4px' }}>Username</label>
          <input 
            type="text" 
            placeholder="admin" 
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
      
      {feedback && (
        <div style={{ 
          marginTop: '15px', 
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
      
      <p className="text-muted" style={{ fontSize: '12px', marginTop: '15px' }}>
        💡 Inject a SQL query bypass payload in the Username field, leave the Password field blank, and click Log In. Example: <code>admin' --</code>
      </p>
    </div>
  );
};
export default SqliSandbox;
