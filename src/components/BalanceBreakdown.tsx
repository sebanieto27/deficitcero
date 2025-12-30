import { motion } from 'framer-motion';
import { useFinanceStore } from '../store/useFinanceStore';
import './BalanceBreakdown.css';

interface BalanceBreakdownProps {
  onClose: () => void;
}

export const BalanceBreakdown = ({ onClose }: BalanceBreakdownProps) => {
  const transactions = useFinanceStore((state) => state.transactions);
  const totalIncome = useFinanceStore((state) => state.getTotalIncome());
  const totalExpenses = useFinanceStore((state) => state.getTotalExpenses());
  const balance = useFinanceStore((state) => state.getBalance());

  const incomes = transactions.filter(t => t.type === 'income');
  const expenses = transactions.filter(t => t.type === 'expense');

  return (
    <div className="breakdown-overlay" onClick={onClose}>
      <motion.div
        className="breakdown-container"
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ duration: 0.3 }}
      >
        <div className="breakdown-header">
          <h2 className="breakdown-title">Resumen Financiero</h2>
          <button className="breakdown-close" onClick={onClose}>✕</button>
        </div>

        <div className="breakdown-summary">
          <div className="summary-item summary-income">
            <span className="summary-label">Ingresos</span>
            <span className="summary-value">${totalIncome.toFixed(2)}</span>
          </div>
          <div className="summary-item summary-expense">
            <span className="summary-label">Gastos</span>
            <span className="summary-value">${totalExpenses.toFixed(2)}</span>
          </div>
          <div className={`summary-item summary-balance ${balance < 0 ? 'negative' : ''}`}>
            <span className="summary-label">Balance</span>
            <span className="summary-value">${balance.toFixed(2)}</span>
          </div>
        </div>

        <div className="breakdown-lists">
          {incomes.length > 0 && (
            <div className="breakdown-section">
              <h3 className="section-title">Ingresos ({incomes.length})</h3>
              <div className="transaction-list">
                {incomes.map((income) => (
                  <div key={income.id} className="transaction-item transaction-income">
                    <div className="transaction-info">
                      <span className="transaction-desc">
                        {income.description || 'Ingreso'}
                      </span>
                      <span className="transaction-date">
                        {new Date(income.date).toLocaleDateString('es-AR')}
                      </span>
                    </div>
                    <span className="transaction-amount">
                      +${income.amount.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {expenses.length > 0 && (
            <div className="breakdown-section">
              <h3 className="section-title">Gastos ({expenses.length})</h3>
              <div className="transaction-list">
                {expenses.map((expense) => (
                  <div key={expense.id} className="transaction-item transaction-expense">
                    <div className="transaction-info">
                      <span className="transaction-desc">
                        {expense.description || 'Gasto'}
                      </span>
                      <span className="transaction-date">
                        {new Date(expense.date).toLocaleDateString('es-AR')}
                      </span>
                    </div>
                    <span className="transaction-amount">
                      -${expense.amount.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <p className="breakdown-hint">
          Toca las burbujas para editar o eliminar transacciones
        </p>
      </motion.div>
    </div>
  );
};
