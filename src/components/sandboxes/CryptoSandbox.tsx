import React from 'react';

export const CryptoSandbox: React.FC = () => {
  return (
    <div className="sandbox-container" style={{ textAlign: 'left' }}>
      <h3>Decryption Terminal Workspace</h3>
      <p>An encrypted transmission has been intercepted. The spy left two encoded parts:</p>
      
      <div style={{ background: 'var(--code-bg)', padding: '15px', borderRadius: '6px', border: '1px solid var(--border-muted)', fontFamily: 'var(--font-mono)', fontSize: '13px', textAlign: 'left', margin: '15px 0' }}>
        <strong>Part 1 (ROT13 cipher):</strong> {"PGs{ebg13_"}<br/>
        <strong>Part 2 (Base64 encoding):</strong> Y3J5cHRvX2Z1bl9kM2MwdDNkfQ==
      </div>
      
      <p className="text-muted" style={{ fontSize: '12px' }}>
        💡 Open your local terminal, and decode the parts: <br/>
        <code>echo "Y3J5cHRvX2Z1bl9kM2MwdDNkfQ==" | base64 -d</code>
      </p>
    </div>
  );
};
export default CryptoSandbox;
