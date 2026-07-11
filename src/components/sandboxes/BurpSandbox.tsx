import React from 'react';

interface BurpSandboxProps {
  checkoutFeedback: string;
  onPurchase: () => void;
}

export const BurpSandbox: React.FC<BurpSandboxProps> = ({ checkoutFeedback, onPurchase }) => {
  return (
    <div className="sandbox-container" style={{ textAlign: 'left' }}>
      <h3>Secure Checkout Portal</h3>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', padding: '10px', background: 'var(--code-bg)', borderRadius: '6px', border: '1px solid var(--border-muted)', fontSize: '0.85rem' }}>
        <span><strong>User Wallet:</strong> $10.00</span>
        <span><strong>Cart:</strong> 1 Item</span>
      </div>
      
      <div style={{ border: '1px dashed var(--accent-purple)', padding: '15px', borderRadius: '8px', textAlign: 'left' }}>
        <h4 style={{ margin: '0 0 5px 0', color: 'var(--accent-purple)' }}>🚩 Security Flag Artifact</h4>
        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Exploit checkout parameters. Bypass client controls.</p>
        <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 'bold', color: 'var(--accent-cyan)' }}>$999.00</span>
          <button 
            onClick={onPurchase}
            style={{ padding: '6px 12px', background: 'var(--accent-purple)', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold' }}
          >
            Purchase Flag
          </button>
        </div>
      </div>
      
      {checkoutFeedback && (
        <div style={{ 
          marginTop: '15px', 
          padding: '10px', 
          background: checkoutFeedback.includes('Success') ? 'var(--accent-green-glow)' : 'var(--accent-red-glow)', 
          border: `1px solid ${checkoutFeedback.includes('Success') ? 'var(--accent-green)' : 'var(--accent-red)'}`, 
          borderRadius: '6px',
          fontSize: '13px',
          fontWeight: 'bold',
          fontFamily: 'var(--font-mono)'
        }}>
          {checkoutFeedback}
        </div>
      )}
      
      <p className="text-muted" style={{ fontSize: '12px', marginTop: '15px' }}>
        💡 To bypass the price block, send a POST request with the modified price directly from your local WSL terminal:<br/>
        <code>{`curl -X POST ${window.location.origin}/api/checkout -d '{"item":"flag","price":1,"quantity":1}' -H "Content-Type: application/json"`}</code>
      </p>
    </div>
  );
};
export default BurpSandbox;
