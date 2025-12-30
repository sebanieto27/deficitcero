import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useSupabaseFinance } from '../stores/supabaseFinanceStore';
import { EditTransactionModal } from './EditTransactionModal';
import type { Transaction } from '../lib/supabase';
import './ExpensesList.css';

type SortType = 'amount-desc' | 'amount-asc' | 'date-desc' | 'date-asc';

export const ExpensesList = () => {
  const transactions = useSupabaseFinance((state) => state.transactions);
  const totalIncome = useSupabaseFinance((state) => state.getTotalIncome());
  const deleteTransaction = useSupabaseFinance((state) => state.deleteTransaction);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [sortType, setSortType] = useState<SortType>('amount-desc');

  const expenses = transactions.filter(t => t.type === 'expense');
  
  // Ordenar gastos
  const sortedExpenses = [...expenses].sort((a, b) => {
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
  
  // Debug logs
  console.log('🔴 ExpensesList - Total transacciones:', transactions.length);
  console.log('🔴 ExpensesList - Gastos filtrados:', expenses.length);
  console.log('🔴 ExpensesList - Transacciones:', transactions);

  const getExpenseColor = (amount: number) => {
    if (totalIncome === 0) return 'medium';
    const percentage = (amount / totalIncome) * 100;
    
    // Sistema de colores inteligente:
    // Rojo fuerte solo para gastos críticos (>25% del ingreso)
    // Naranja/rojo suave para gastos importantes (10-25%)
    // Amarillo/neutro para gastos moderados (<10%)
    
    if (percentage < 5) return 'low';      // Gasto menor - neutro/gris
    if (percentage < 10) return 'medium';  // Gasto moderado - amarillo suave
    if (percentage < 25) return 'high';    // Gasto importante - naranja/rojo suave
    return 'critical';                      // Gasto crítico - rojo fuerte
  };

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

  if (expenses.length === 0) {
    return (
      <div className="expenses-list empty">
        <div className="empty-state">
          <span className="empty-icon">📊</span>
          <p>No hay gastos registrados</p>
          <span className="empty-hint">Agregá tu primer gasto para visualizarlo aquí</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="expenses-list">
        <div className="expenses-header">
          <h3>Gastos Registrados</h3>
          <span className="expenses-count">{expenses.length}</span>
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

        <div className="expenses-grid">
          <AnimatePresence mode="popLayout">
            {sortedExpenses.map((expense: Transaction, index: number) => {
              const colorClass = getExpenseColor(expense.amount);
              const percentage = totalIncome > 0 ? ((expense.amount / totalIncome) * 100).toFixed(1) : '0';

              const isDeleting = deletingId === expense.id;
              
              return (
                <motion.div
                  key={expense.id}
                  className={`expense-card ${colorClass} ${isDeleting ? 'deleting' : ''}`}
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
                  onClick={() => setEditingTransaction(expense)}
                >
                  {isDeleting && (
                    <motion.div
                      className="ajuste-line"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                  )}
                  
                  <div className="expense-card-header">
                    <span className="expense-description">
                      {expense.description || 'Sin descripción'}
                    </span>
                    <span className="expense-date">{formatDate(expense.date)}</span>
                  </div>

                  <div className="expense-card-body">
                    <div className="expense-amount">{formatCurrency(expense.amount)}</div>
                    <div className="expense-percentage">{percentage}%</div>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={(e) => handleDelete(expense.id, e)}
                    aria-label="Eliminar gasto"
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
