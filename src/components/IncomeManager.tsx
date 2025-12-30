import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSupabaseFinance } from '../stores/supabaseFinanceStore';
import { EditTransactionModal } from './EditTransactionModal';
import type { Transaction } from '../lib/supabase';
import './IncomeManager.css';

interface IncomeManagerProps {
  onClose: () => void;
}

export const IncomeManager = ({ onClose }: IncomeManagerProps) => {
  const transactions = useSupabaseFinance((state) => state.transactions);
  const totalIncome = useSupabaseFinance((state) => state.getTotalIncome());
  const deleteTransaction = useSupabaseFinance((state) => state.deleteTransaction);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const incomes = transactions.filter(t => t.type === 'income');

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
      year: 'numeric'
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        className="income-manager-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="income-manager-panel"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          onClick={(e: any) => e.stopPropagation()}
        >
          <div className="income-manager-header">
            <div>
              <h2>Gestión de Ingresos</h2>
              <p className="subtitle">Administrá tus entradas de dinero</p>
            </div>
            <button className="close-button" onClick={onClose}>
              ✕
            </button>
          </div>

          <div className="total-income-display">
            <span className="total-label">Total de Ingresos</span>
            <span className="total-amount">{formatCurrency(totalIncome)}</span>
          </div>

          <div className="income-list">
            {incomes.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">💰</span>
                <p>No hay ingresos cargados</p>
                <span className="empty-hint">Usá el botón "+" para agregar tu primer ingreso</span>
              </div>
            ) : (
              <AnimatePresence>
                {incomes.map((income: any) => (
                  <motion.div
                    key={income.id}
                    className="income-item"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setEditingTransaction(income)}
                  >
                    <div className="income-item-main">
                      <div className="income-item-info">
                        <span className="income-description">
                          {income.description || 'Ingreso sin descripción'}
                        </span>
                        <span className="income-date">{formatDate(income.date)}</span>
                      </div>
                      <span className="income-amount">{formatCurrency(income.amount)}</span>
                    </div>
                    <div className="income-item-action">
                      <span className="edit-hint">Toca para editar</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>

          <div className="income-manager-footer">
            <button className="add-income-button" onClick={onClose}>
              Agregar Nuevo Ingreso
            </button>
          </div>
        </motion.div>

        {editingTransaction && (
          <EditTransactionModal
            transaction={editingTransaction}
            onClose={() => setEditingTransaction(null)}
            onDelete={async () => {
              await deleteTransaction(editingTransaction.id);
              setEditingTransaction(null);
            }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
};
