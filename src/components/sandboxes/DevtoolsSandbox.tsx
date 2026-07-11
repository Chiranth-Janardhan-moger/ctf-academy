import React from 'react';

interface DevtoolsSandboxProps {
  showPart2: boolean;
}

export const DevtoolsSandbox: React.FC<DevtoolsSandboxProps> = ({ showPart2 }) => {
  return (
    <div className="sandbox-container" style={{ textAlign: 'left' }}>
      <h3>Secure Portal Panel</h3>
      <p>The system generated button is locked by client-side configuration parameters.</p>
      
      {/* Render comment and button via raw HTML so React virtual DOM doesn't override manual DevTools edits */}
      <div dangerouslySetInnerHTML={{ __html: `
        <!-- HIDDEN CLUE: CTF{devtools_dom_inspection_9a3} -->
        <div style="margin: 20px 0;">
          <button id="flag-btn" disabled style="display: none; padding: 10px 20px; background: var(--accent-purple); color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold;">
            Generate Flag Part 2
          </button>
        </div>
      ` }} />
      
      {showPart2 && (
        <div style={{ padding: '10px', background: 'var(--accent-green-glow)', border: '1px solid var(--accent-green)', borderRadius: '4px', marginTop: '10px' }}>
          <strong>Part 2:</strong> <code>{"_dom_tampering_expert}"}</code>
        </div>
      )}
      
      <p className="text-muted" style={{ fontSize: '12px', marginTop: '15px' }}>
        💡 Open your browser's **real Developer Tools** (F12 or Right-Click {"->"} Inspect), inspect the button with <code>id="flag-btn"</code>, delete its <code>disabled</code> attribute, remove <code>display: none</code> from its style, and click it!
      </p>
    </div>
  );
};
export default DevtoolsSandbox;
