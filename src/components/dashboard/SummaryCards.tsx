import React from 'react';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { motion } from 'framer-motion';

const SummaryCards: React.FC = () => {
  const { transactions } = useFinance();

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  const cards = [
    { 
      label: 'Total Balance', 
      amount: balance, 
      icon: Wallet, 
      color: 'var(--accent-primary)',
      trend: '+12.5%', 
      trendUp: true 
    },
    { 
      label: 'Monthly Income', 
      amount: totalIncome, 
      icon: TrendingUp, 
      color: 'var(--success)',
      trend: '+8.2%', 
      trendUp: true 
    },
    { 
      label: 'Monthly Expenses', 
      amount: totalExpenses, 
      icon: TrendingDown, 
      color: 'var(--danger)',
      trend: '+5.4%', 
      trendUp: false 
    }
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
      {cards.map((card, idx) => (
        <motion.div
          key={idx}
          className="glass-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          style={{ padding: '1.5rem', position: 'relative', overflow: 'hidden' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>{card.label}</p>
              <h3 style={{ fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                ${card.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </h3>
            </div>
            <div style={{ 
              width: '48px', 
              height: '48px', 
              background: `rgba(${card.color === 'var(--accent-primary)' ? '99, 102, 241' : card.color === 'var(--success)' ? '16, 185, 129' : '239, 68, 68'}, 0.1)`, 
              borderRadius: 'var(--radius-lg)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              color: card.color
            }}>
              <card.icon size={24} />
            </div>
          </div>
          
          <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ 
              fontSize: '0.75rem', 
              padding: '0.2rem 0.5rem', 
              borderRadius: '20px', 
              background: card.trendUp ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
              color: card.trendUp ? 'var(--success)' : 'var(--danger)',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.2rem'
            }}>
              {card.trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {card.trend}
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>vs last month</span>
          </div>

          {/* Decorative background shape */}
          <div style={{
            position: 'absolute',
            bottom: '-20px',
            right: '-20px',
            width: '100px',
            height: '100px',
            background: card.color,
            opacity: 0.03,
            borderRadius: '50%',
            filter: 'blur(40px)'
          }}></div>
        </motion.div>
      ))}
    </div>
  );
};

export default SummaryCards;
