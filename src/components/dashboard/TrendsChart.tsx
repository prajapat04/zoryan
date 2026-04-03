import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useFinance } from '../../context/FinanceContext';

const TrendsChart: React.FC = () => {
  const { transactions } = useFinance();

  // Aggregate data by date
  const dataMap: { [key: string]: { date: string; income: number; expense: number } } = {};
  
  transactions.forEach(t => {
    const date = new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    if (!dataMap[date]) {
      dataMap[date] = { date, income: 0, expense: 0 };
    }
    if (t.type === 'income') {
      dataMap[date].income += t.amount;
    } else {
      dataMap[date].expense += t.amount;
    }
  });

  const data = Object.values(dataMap).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="glass-card" style={{ padding: '1.5rem', flex: 2, minHeight: '300px' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1.5rem' }}>Balance Trend</h3>
      <div style={{ width: '100%', height: '240px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--success)" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="var(--success)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--danger)" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="var(--danger)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip 
              contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}
              itemStyle={{ fontSize: '12px' }}
            />
            <Area type="monotone" dataKey="income" stroke="var(--success)" fillOpacity={1} fill="url(#colorIncome)" />
            <Area type="monotone" dataKey="expense" stroke="var(--danger)" fillOpacity={1} fill="url(#colorExpense)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TrendsChart;
