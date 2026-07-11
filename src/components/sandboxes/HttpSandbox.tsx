import React from 'react';

interface HttpSandboxProps {
  onCheckStatus: () => void;
}

export const HttpSandbox: React.FC<HttpSandboxProps> = ({ onCheckStatus }) => {
  return (
    <div className="sandbox-container" style={{ textAlign: 'left' }}>
      <h3>HTTP Security Gate</h3>
      <p>The backend restricts access to administrators navigating from the official CTF dashboard.</p>
      
      <div style={{ margin: '20px 0' }}>
        <button 
          onClick={onCheckStatus}
          style={{ padding: '10px 20px', background: 'var(--accent-purple)', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Check Admin Status
        </button>
      </div>
      
      <div id="http-response-box" style={{ padding: '12px', background: 'var(--code-bg)', borderRadius: '6px', border: '1px solid var(--border-muted)', fontFamily: 'var(--font-mono)', fontSize: '13px', textAlign: 'left', minHeight: '60px', overflowX: 'auto' }}>
        Click "Check Admin Status" to send HTTP request...
      </div>
      
      <p className="text-muted" style={{ fontSize: '12px', marginTop: '15px' }}>
        💡 The server validates the origin page via the <code>Referer</code> header. Open your WSL terminal and send a request containing the forged header: <br/>
        <code>{`curl ${window.location.origin}/api/admin -H "Referer: http://admin-portal.ctf" -i`}</code>
      </p>
    </div>
  );
};
export default HttpSandbox;
