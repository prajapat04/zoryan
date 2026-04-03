import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Target, Zap, AlertCircle } from 'lucide-react';

const InsightsPanel: React.FC = () => {
  const { transactions } = useFinance();

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const categoryTotals: { [key: string]: number } = {};
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });

  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

  const insights = [
    {
      title: 'Highest Spending',
      description: topCategory ? `You spent $${topCategory[1].toFixed(2)} on ${topCategory[0]} this period.` : 'No spending data yet.',
      icon: Zap,
      color: 'var(--accent-primary)'
    },
    {
      title: 'Savings Rate',
      description: `Your current savings rate is ${savingsRate.toFixed(1)}%. ${savingsRate > 20 ? 'Great job!' : 'Try to aim for 20%.'}`,
      icon: Target,
      color: 'var(--success)'
    },
    {
      title: 'Budget Alert',
      description: totalExpenses > totalIncome ? 'Expenses exceed income! Review your spending.' : 'You are within your budget.',
      icon: AlertCircle,
      color: totalExpenses > totalIncome ? 'var(--danger)' : 'var(--info)'
    }
  ];

  return (
    <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
      {insights.map((item, idx) => (
        <div key={idx} className="glass-card" style={{ padding: '1.25rem', borderLeft: `4px solid ${item.color}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <item.icon size={18} color={item.color} />
            <h4 style={{ fontSize: '0.9rem', fontWeight: 600 }}>{item.title}</h4>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{item.description}</p>
        </div>
      ))}
    </div>
  );
};

export default InsightsPanel;
