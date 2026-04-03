import React from 'react';
import { Search, Bell, User as UserIcon, Menu } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';

interface HeaderProps {
  onToggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  const { searchQuery, setSearchQuery, role } = useFinance();

  return (
    <header className="glass-card header" style={{ 
      position: 'sticky',
      top: 0,
      margin: '0 0 0 var(--sidebar-width)',
      padding: '1rem 1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      zIndex: 90,
      transition: 'margin 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      borderRadius: 0,
      borderTop: 'none',
      borderLeft: 'none'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
        <button 
          className="mobile-only-btn" 
          onClick={onToggleSidebar}
          style={{ 
            background: 'var(--bg-tertiary)', 
            border: 'none', 
            color: 'var(--text-primary)', 
            padding: '0.5rem', 
            borderRadius: 'var(--radius-md)',
            display: 'none' 
          }}
        >
          <Menu size={20} />
        </button>

        <div className="search-bar" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', maxWidth: '400px', width: '100%', background: 'var(--bg-tertiary)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)' }}>
          <Search size={18} color="var(--text-muted)" />
          <input 
            type="text" 
            placeholder="Search transactions..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: '100%', padding: '0', background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none' }} 
          />
        </div>
      </div>

      <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        <div style={{ position: 'relative', cursor: 'pointer', display: 'flex' }}>
          <Bell size={20} color="var(--text-secondary)" />
          <span style={{ position: 'absolute', top: '-4px', right: '-4px', width: '8px', height: '8px', background: 'var(--danger)', borderRadius: '50%' }}></span>
        </div>
        
        <div className="profile-section" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingLeft: '1.25rem', borderLeft: '1px solid var(--border)' }}>
          <div className="profile-info" style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>Alex Johnson</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>{role}</p>
          </div>
          <div style={{ width: '40px', height: '40px', background: 'var(--bg-tertiary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--accent-primary)', flexShrink: 0 }}>
            <UserIcon size={20} color="var(--accent-primary)" />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .mobile-only-btn {
            display: flex !important;
          }
          .profile-info {
            display: none !important;
          }
           .search-bar {
            max-width: 100% !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
