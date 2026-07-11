import React from 'react';
import { Check, ChevronLeft, BookOpen, Menu } from 'lucide-react';
import { type Challenge } from '../data/challenges';

interface SidebarProps {
  challenges: Challenge[];
  activeId: string;
  solvedChallenges: string[];
  onSelect: (ch: Challenge) => void;
  collapsed: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  challenges, 
  activeId, 
  solvedChallenges, 
  onSelect,
  collapsed,
  onToggle
}) => {
  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div 
        className="sidebar-header" 
        onClick={onToggle}
        style={{ 
          padding: collapsed ? '16px 0' : '16px 20px', 
          borderBottom: '1px solid var(--border-muted)', 
          cursor: 'pointer', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: collapsed ? 'center' : 'space-between',
          transition: 'all 0.25s'
        }}
        title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
      >
        {!collapsed ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BookOpen size={18} style={{ color: 'var(--accent-purple)' }} />
              <span style={{ fontSize: '0.9rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>Vulnerability Topics</span>
            </div>
            <ChevronLeft size={16} style={{ color: 'var(--text-muted)' }} />
          </>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <Menu size={20} style={{ color: 'var(--accent-purple)' }} />
          </div>
        )}
      </div>
      
      <div 
        className="challenge-list" 
        style={{ 
          padding: collapsed ? '12px 4px' : '12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          alignItems: collapsed ? 'center' : 'stretch',
          overflowX: 'hidden'
        }}
      >
        {challenges.map((ch, idx) => {
          const isActive = activeId === ch.id;
          const isSolved = solvedChallenges.includes(ch.id);
          return (
            <div 
              key={ch.id}
              className={`challenge-item ${isActive ? 'active' : ''}`}
              onClick={() => onSelect(ch)}
              style={{
                width: collapsed ? '40px' : 'auto',
                height: collapsed ? '40px' : 'auto',
                padding: collapsed ? '0' : '12px',
                borderRadius: collapsed ? '50%' : '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                transition: 'all 0.2s',
                boxSizing: 'border-box'
              }}
              title={collapsed ? `${idx + 1}. ${ch.title.substring(ch.title.indexOf('.') + 1).trim()}` : undefined}
            >
              {!collapsed ? (
                <>
                  <div className="challenge-header" style={{ width: '100%' }}>
                    <span className="challenge-name">{ch.title}</span>
                    {isSolved && (
                      <span className="solve-indicator">
                        <Check size={16} strokeWidth={3} />
                      </span>
                    )}
                  </div>
                  <div className="challenge-meta">
                    <span className={`badge ${ch.difficulty.toLowerCase()}`}>{ch.difficulty}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{ch.category}</span>
                  </div>
                </>
              ) : (
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontWeight: '700', fontSize: '0.85rem', color: isActive ? 'var(--accent-purple)' : 'var(--text-secondary)' }}>
                    {idx + 1}
                  </span>
                  {isSolved && (
                    <div style={{ 
                      position: 'absolute', 
                      bottom: '-6px', 
                      right: '-6px', 
                      background: 'var(--accent-green)', 
                      color: 'white', 
                      borderRadius: '50%', 
                      width: '12px', 
                      height: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '8px',
                      border: '1.5px solid var(--bg-panel)',
                      fontWeight: 'bold'
                    }}>
                      ✓
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};
export default Sidebar;
