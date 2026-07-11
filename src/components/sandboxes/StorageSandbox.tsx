import React from 'react';

export const StorageSandbox: React.FC = () => {
  return (
    <div className="sandbox-container" style={{ textAlign: 'left' }}>
      <h3>Secure Cache Manager</h3>
      <p>The application initializes configuration tokens and saves an offline backup file in the local client vault.</p>
      
      <div style={{ padding: '12px', background: 'var(--code-bg)', borderRadius: '6px', border: '1px solid var(--border-muted)', fontFamily: 'var(--font-mono)', textAlign: 'left', fontSize: '13px', margin: '15px 0' }}>
        Initializing storage cache... Done.<br/>
        Loading user preferences... Done.
      </div>
      
      <p className="text-muted" style={{ fontSize: '12px' }}>
        💡 Open your browser's **real Developer Tools** (F12) {"->"} **Application** {"->"} **Local Storage** {"->"} select the active domain, and search for the key <code>secret_backup_flag</code>.
      </p>
    </div>
  );
};
export default StorageSandbox;
