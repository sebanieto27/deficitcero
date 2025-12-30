import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useSupabaseFinance } from '../stores/supabaseFinanceStore';
import { EditTransactionModal } from './EditTransactionModal';
import type { Transaction } from '../lib/supabase';
import './IncomeList.css';

type SortType = 'amount-desc' | 'amount-asc' | 'date-desc' | 'date-asc';

export const IncomeList = () => {
  const transactions = useSupabaseFinance((state) => state.transactions);
  const deleteTransaction = useSupabaseFinance((state) => state.deleteTransaction);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [sortType, setSortType] = useState<SortType>('amount-desc');

  const incomes = transactions.filter(t => t.type === 'income');
  
  // Ordenar ingresos
  const sortedIncomes = [...incomes].sort((a, b) => {
    switch (sortType) {
      case 'amount-desc':
        return b.amount - a.amount;
      case 'amount-asc':
        return a.amount - b.amount;
      case 'date-desc':
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case 'date-asc':
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      default:
        return 0;
    }
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('es-AR', {
      day: '2-digit',
      month: '2-digit',
    });
  };

  const handleDelete = async (id: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    setDeletingId(id);
    // Esperar animación "ajuste" antes de eliminar
    setTimeout(async () => {
      await deleteTransaction(id);
      setDeletingId(null);
      setEditingTransaction(null);
    }, 800);
  };

  if (incomes.length === 0) {
    return (
      <div className="income-list empty">
        <div className="empty-state">
          <span className="empty-icon">💰</span>
          <p>No hay ingresos registrados</p>
          <span className="empty-hint">Agregá tu primer ingreso para visualizarlo aquí</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="income-list">
        <div className="income-header">
          <h3>Ingresos Registrados</h3>
          <span className="income-count">{incomes.length}</span>
        </div>
        
        <div className="sort-filters">
          <button 
            className={`sort-btn ${sortType === 'amount-desc' ? 'active' : ''}`}
            onClick={() => setSortType('amount-desc')}
            title="Mayor a menor"
          >
            $↓
          </button>
          <button 
            className={`sort-btn ${sortType === 'amount-asc' ? 'active' : ''}`}
            onClick={() => setSortType('amount-asc')}
            title="Menor a mayor"
          >
            $↑
          </button>
          <button 
            className={`sort-btn ${sortType === 'date-desc' ? 'active' : ''}`}
            onClick={() => setSortType('date-desc')}
            title="Más recientes"
          >
            📅↓
          </button>
          <button 
            className={`sort-btn ${sortType === 'date-asc' ? 'active' : ''}`}
            onClick={() => setSortType('date-asc')}
            title="Más antiguos"
          >
            📅↑
          </button>
        </div>

        <div className="income-grid">
          <AnimatePresence mode="popLayout">
            {sortedIncomes.map((income: Transaction) => {
              const isDeleting = deletingId === income.id;
              
              return (
                <motion.div
                  key={income.id}
                  className={`income-card ${isDeleting ? 'deleting' : ''}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ 
                    opacity: isDeleting ? 0 : 1,
                    x: 0,
                    scale: isDeleting ? 0.95 : 1
                  }}
                  exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                  transition={{ 
                    duration: 0.4,
                    ease: [0.34, 1.56, 0.64, 1] // slideInBounce
                  }}
                  onClick={() => setEditingTransaction(income)}
                >
                  {isDeleting && (
                    <motion.div
                      className="ajuste-line"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                  )}
                  
                  <div className="income-card-header">
                    <span className="income-description">
                      {income.description || 'Sin descripción'}
                    </span>
                    <span className="income-date">{formatDate(income.date)}</span>
                  </div>

                  <div className="income-card-body">
                    <div className="income-amount">{formatCurrency(income.amount)}</div>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={(e) => handleDelete(income.id, e)}
                    aria-label="Eliminar ingreso"
                  >
                    ✕
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {editingTransaction && (
        <EditTransactionModal
          transaction={editingTransaction}
          onClose={() => setEditingTransaction(null)}
          onDelete={() => handleDelete(editingTransaction.id)}
        />
      )}
    </>
  );
};
