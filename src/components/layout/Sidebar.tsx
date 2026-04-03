import React from 'react';
import { LayoutDashboard, ReceiptText, TrendingUp, Settings, Moon, Sun, Shield, ShieldAlert, LogOut, X } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { motion, AnimatePresence } from 'framer-motion';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { role, setRole, theme, setTheme } = useFinance();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Overview', active: true },
    { icon: ReceiptText, label: 'Transactions', active: false },
    { icon: TrendingUp, label: 'Analytics', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="sidebar-overlay"
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'rgba(0,0,0,0.5)',
              zIndex: 95,
              backdropFilter: 'blur(4px)'
            }}
          />
        )}
      </AnimatePresence>
      <aside 
        className={`glass-card sidebar ${isOpen ? 'open' : ''}`} 
        style={{ 
          width: '260px', 
          height: '100vh', 
          margin: 0,
          display: 'flex',
          flexDirection: 'column',
          padding: '1.5rem',
          position: 'fixed',
          zIndex: 100,
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          left: 0,
          borderRadius: 0
        }}
      >
        <div className="sidebar-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
          <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ 
              width: '40px', 
              height: '40px', 
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white'
            }}>
              <TrendingUp size={24} />
            </div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, background: 'linear-gradient(to right, var(--text-primary), var(--text-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Z-Finance
            </h2>
          </div>
          <button className="mobile-only-btn" onClick={onClose} style={{ padding: '0.5rem', background: 'transparent', color: 'var(--text-secondary)', border: 'none' }}>
            <X size={20} />
          </button>
        </div>

        <nav style={{ flex: 1 }}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {menuItems.map((item, idx) => (
              <li key={idx}>
                <motion.button
                  whileHover={{ x: 5 }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1rem',
                    background: item.active ? 'var(--accent-primary)' : 'transparent',
                    color: item.active ? 'white' : 'var(--text-secondary)',
                    border: 'none',
                    textAlign: 'left',
                    transition: 'background 0.2s'
                  }}
                >
                  <item.icon size={20} />
                  <span style={{ fontWeight: 500 }}>{item.label}</span>
                </motion.button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer" style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="role-switcher" style={{ background: 'var(--bg-tertiary)', padding: '0.5rem', borderRadius: 'var(--radius-md)', display: 'flex', gap: '0.5rem' }}>
            <button 
              onClick={() => setRole('admin')}
              style={{ 
                flex: 1, 
                padding: '0.4rem', 
                fontSize: '0.75rem',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                gap: '0.4rem',
                background: role === 'admin' ? 'var(--accent-primary)' : 'transparent',
                color: role === 'admin' ? 'white' : 'var(--text-secondary)',
                border: 'none'
              }}
            >
              <Shield size={14} /> Admin
            </button>
            <button 
              onClick={() => setRole('viewer')}
              style={{ 
                flex: 1, 
                padding: '0.4rem', 
                fontSize: '0.75rem',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                gap: '0.4rem',
                background: role === 'viewer' ? 'var(--accent-primary)' : 'transparent',
                color: role === 'viewer' ? 'white' : 'var(--text-secondary)',
                border: 'none'
              }}
            >
              <ShieldAlert size={14} /> Viewer
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="theme-toggle"
              style={{ background: 'var(--bg-tertiary)', border: 'none', color: 'var(--text-primary)', width: '40px', height: '40px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            
            <button style={{ color: 'var(--danger)', padding: '0.5rem', background: 'transparent', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <LogOut size={18} /> <span style={{ fontSize: '0.85rem' }}>Logout</span>
            </button>
          </div>
        </div>
      </aside>
      <style>{`
        @media (max-width: 1024px) {
          .sidebar {
            transform: translateX(-110%);
            margin: 0 !important;
            height: 100vh !important;
            border-radius: 0 !important;
          }
          .sidebar.open {
            transform: translateX(0);
          }
          .mobile-only-btn {
            display: block !important;
          }
        }
        @media (min-width: 1025px) {
          .mobile-only-btn {
            display: none !important;
          }
          .sidebar-overlay {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default Sidebar;
