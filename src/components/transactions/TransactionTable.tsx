import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { ArrowUpRight, ArrowDownLeft, Trash2, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TransactionTable: React.FC = () => {
  const { transactions, role, deleteTransaction, addTransaction, searchQuery, filterType, setFilterType } = useFinance();
  const [isAdding, setIsAdding] = useState(false);
  const [newT, setNewT] = useState({ date: new Date().toISOString().split('T')[0], amount: 0, category: 'Food', type: 'expense' as const, description: '' });

  const filtered = transactions.filter(t => {
    const matchesSearch = t.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         t.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || t.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleAdd = () => {
    addTransaction(newT);
    setIsAdding(false);
    setNewT({ date: new Date().toISOString().split('T')[0], amount: 0, category: 'Food', type: 'expense' as const, description: '' });
  };

  return (
    <div className="glass-card" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Recent Transactions</h3>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <select 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value as any)}
            style={{ fontSize: '0.85rem' }}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {role === 'admin' && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsAdding(true)}
              style={{ background: 'var(--accent-primary)', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}
            >
              <Plus size={18} /> Add Transaction
            </motion.button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', padding: '1rem', marginBottom: '1.5rem', border: '1px solid var(--accent-primary)' }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
              <input type="date" value={newT.date} onChange={e => setNewT({...newT, date: e.target.value})} />
              <input type="number" placeholder="Amount" value={newT.amount || ''} onChange={e => setNewT({...newT, amount: parseFloat(e.target.value)})} />
              <select value={newT.category} onChange={e => setNewT({...newT, category: e.target.value})}>
                <option value="Salary">Salary</option>
                <option value="Food">Food</option>
                <option value="Transport">Transport</option>
                <option value="Housing">Housing</option>
                <option value="Shopping">Shopping</option>
                <option value="Investment">Investment</option>
              </select>
              <select value={newT.type} onChange={e => setNewT({...newT, type: e.target.value as any})}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
              <input type="text" placeholder="Description" value={newT.description} onChange={e => setNewT({...newT, description: e.target.value})} />
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={handleAdd} style={{ background: 'var(--success)', color: 'white', flex: 1 }}>Save</button>
                <button onClick={() => setIsAdding(false)} style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)', flex: 1 }}>Cancel</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--bg-tertiary)', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              <th style={{ padding: '1rem', borderTopLeftRadius: 'var(--radius-md)', borderBottomLeftRadius: 'var(--radius-md)', fontWeight: 600 }}>TRANSACTION</th>
              <th style={{ padding: '1rem', fontWeight: 600 }}>CATEGORY</th>
              <th style={{ padding: '1rem', fontWeight: 600 }}>DATE</th>
              <th style={{ padding: '1rem', fontWeight: 600 }}>AMOUNT</th>
              <th style={{ padding: '1rem', fontWeight: 600, borderTopRightRadius: 'var(--radius-md)', borderBottomRightRadius: 'var(--radius-md)' }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length > 0 ? (
              filtered.map((t, idx) => (
                <motion.tr 
                  key={t.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  style={{ borderBottom: '1px solid var(--border)', fontSize: '0.9rem' }}
                >
                  <td style={{ padding: '1.25rem 1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ 
                        width: '32px', 
                        height: '32px', 
                        background: t.type === 'income' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', 
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: t.type === 'income' ? 'var(--success)' : 'var(--danger)'
                      }}>
                        {t.type === 'income' ? <ArrowUpRight size={16} /> : <ArrowDownLeft size={16} />}
                      </div>
                      <span style={{ fontWeight: 500 }}>{t.description}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ background: 'var(--bg-tertiary)', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{t.category}</span>
                  </td>
                  <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>
                    {new Date(t.date).toLocaleDateString()}
                  </td>
                  <td style={{ padding: '1rem', fontWeight: 600, color: t.type === 'income' ? 'var(--success)' : 'var(--text-primary)' }}>
                    {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                  <td style={{ padding: '1rem' }}>
                    {role === 'admin' ? (
                      <button 
                        onClick={() => deleteTransaction(t.id)}
                        style={{ background: 'transparent', color: 'var(--text-muted)', padding: '0.25rem' }}
                        onMouseOver={e => (e.currentTarget as any).style.color = 'var(--danger)'}
                        onMouseOut={e => (e.currentTarget as any).style.color = 'var(--text-muted)'}
                      >
                        <Trash2 size={18} />
                      </button>
                    ) : (
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Read Only</span>
                    )}
                  </td>
                </motion.tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No transactions found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;
