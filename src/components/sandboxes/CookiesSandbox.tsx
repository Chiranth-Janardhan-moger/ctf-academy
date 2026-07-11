import React from 'react';

interface CookiesSandboxProps {
  cookieRole: string;
  onRefresh: () => void;
}

export const CookiesSandbox: React.FC<CookiesSandboxProps> = ({ cookieRole, onRefresh }) => {
  return (
    <div className="sandbox-container" style={{ textAlign: 'left' }}>
      <h3>Corporate Admin Dashboard</h3>
      <div style={{ padding: '12px', borderRadius: '6px', background: cookieRole === 'admin' ? 'var(--accent-green-glow)' : 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', marginBottom: '15px', fontWeight: 'bold' }}>
        Access Level: {cookieRole === 'admin' ? '🏆 Administrator' : 'Guest'}
      </div>
      
      {cookieRole === 'admin' ? (
        <div style={{ padding: '15px', background: 'var(--accent-green-glow)', borderRadius: '6px', border: '1px solid var(--accent-green)', textAlign: 'left' }}>
          <strong>Flag:</strong> <code>{"CTF{cookie_tampering_admin_privs}"}</code>
        </div>
      ) : (
        <p>Authorized personnel only. Flag database locked.</p>
      )}
      
      <div style={{ margin: '20px 0 0 0' }}>
        <button 
          onClick={onRefresh}
          style={{ padding: '10px 20px', background: 'var(--accent-purple)', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          Refresh Dashboard
        </button>
      </div>
      
      <p className="text-muted" style={{ fontSize: '12px', marginTop: '15px' }}>
        💡 Open your browser's **real DevTools** {"->"} **Application** {"->"} **Cookies** (or run <code>document.cookie="auth_role=admin"</code> in your real console) and click "Refresh Dashboard".
      </p>
    </div>
  );
};
export default CookiesSandbox;
