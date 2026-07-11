import React from 'react';

interface ApiSandboxProps {
  onFetch: () => void;
}

export const ApiSandbox: React.FC<ApiSandboxProps> = ({ onFetch }) => {
  return (
    <div className="sandbox-container" style={{ textAlign: 'left' }}>
      <h3>User Directory API Client</h3>
      <p>Click the button below to load your active member profile statistics.</p>
      
      <div style={{ margin: '15px 0' }}>
        <button 
          onClick={onFetch}
          style={{ padding: '8px 16px', background: 'var(--accent-purple)', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Get Profile (ID: 5)
        </button>
      </div>
      
      <div id="api-result-box" style={{ padding: '12px', background: 'var(--code-bg)', borderRadius: '6px', border: '1px solid var(--border-muted)', fontFamily: 'var(--font-mono)', fontSize: '13px', textAlign: 'left', minHeight: '60px', overflowX: 'auto' }}>
        Click button to trigger API request...
      </div>
      
      <p className="text-muted" style={{ fontSize: '12px', marginTop: '15px' }}>
        💡 Expose hidden data references (IDOR) using your local WSL terminal. Query user ID 1:<br/>
        <code>{`curl ${window.location.origin}/api/users/profile?id=1`}</code>
      </p>
    </div>
  );
};
export default ApiSandbox;
