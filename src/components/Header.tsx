import React from 'react';
import { Shield, Award, CheckCircle, RotateCcw } from 'lucide-react';

interface HeaderProps {
  solvedCount: number;
  totalCount: number;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({ solvedCount, totalCount, onReset }) => {
  return (
    <header className="dashboard-header">
      <div className="brand">
        <Shield className="brand-logo" size={28} style={{ color: 'var(--accent-purple)' }} />
        <h1>AppSec Academy</h1>
        <span className="brand-badge">REAL CTF TARGET</span>
      </div>
      
      <div className="score-stats">
        <div className="stat-pill">
          <Award size={16} />
          <span>Score: <strong>{solvedCount * 100} XP</strong></span>
        </div>
        <div className="stat-pill solved">
          <CheckCircle size={16} />
          <span>Solved: <strong>{solvedCount} / {totalCount}</strong></span>
        </div>
        <button 
          onClick={onReset} 
          title="Reset Progress" 
          className="burp-btn" 
          style={{ padding: '6px', display: 'flex', alignItems: 'center' }}
        >
          <RotateCcw size={14} />
        </button>
      </div>
    </header>
  );
};
export default Header;
