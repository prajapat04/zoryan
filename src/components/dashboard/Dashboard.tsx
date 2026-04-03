import React from 'react';
import SummaryCards from './SummaryCards';
import TrendsChart from './TrendsChart';
import CategoryChart from './CategoryChart';
import InsightsPanel from './InsightsPanel';
import TransactionTable from '../transactions/TransactionTable';
import { motion } from 'framer-motion';

const Dashboard: React.FC = () => {
  return (
    <main style={{ 
      marginLeft: 'var(--sidebar-width)', 
      padding: '0 1rem 1.5rem 1rem',
      maxWidth: '1200px',
      marginRight: 'auto',
      minHeight: '100vh',
      width: 'calc(100% - var(--sidebar-width))',
      transition: 'margin 0.3s cubic-bezier(0.4, 0, 0.2, 1), width 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
    }}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ padding: '1.5rem 0' }}
      >
        <div style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Good morning, Alex!</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>Here’s what’s happening with your finances today.</p>
        </div>

        <SummaryCards />

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '1.5rem' }}>
          <TrendsChart />
          <CategoryChart />
        </div>

        <InsightsPanel />

        <TransactionTable />
      </motion.div>
    </main>
  );
};

export default Dashboard;
