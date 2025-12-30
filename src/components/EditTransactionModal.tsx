import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSupabaseFinance } from '../stores/supabaseFinanceStore';
import type { Transaction } from '../lib/supabase';
import './EditTransactionModal.css';

interface EditTransactionModalProps {
  transaction: Transaction;
  onClose: () => void;
  onDelete: () => void;
}

export const EditTransactionModal = ({ transaction, onClose, onDelete }: EditTransactionModalProps) => {
  const [amount, setAmount] = useState(transaction.amount.toString());
  const [description, setDescription] = useState(transaction.description);
  const [loading, setLoading] = useState(false);
  const updateTransaction = useSupabaseFinance((state) => state.updateTransaction);
  const balance = useSupabaseFinance((state) => state.getBalance());
  const totalIncome = useSupabaseFinance((state) => state.getTotalIncome());

  const getImpactInfo = () => {
    if (transaction.type === 'income' || totalIncome === 0) return null;
    
    const percentage = ((transaction.amount / totalIncome) * 100).toFixed(1);
    const newBalance = balance;
    
    return {
      percentage,
      balanceAfter: newBalance,
      isHigh: parseFloat(percentage) > 20
    };
  };

  const impactInfo = getImpactInfo();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      alert('Ingresá un monto válido');
      return;
    }

    setLoading(true);
    try {
      await updateTransaction(transaction.id, numAmount, description);
      onClose();
    } catch (err) {
      alert('Error al actualizar la transacción');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    if (window.confirm('¿Estás seguro de eliminar esta transacción?')) {
      onDelete();
    }
  };

  return (
    <AnimatePresence>
      <div className="edit-modal-overlay" onClick={onClose}>
        <motion.div
          className={`edit-modal-container ${transaction.type}`}
          onClick={(e: any) => e.stopPropagation()}
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        >
          <div className="edit-modal-header">
            <div>
              <h2 className="edit-modal-title">
                {transaction.type === 'income' ? '💰 Editar Ingreso' : '💸 Editar Gasto'}
              </h2>
              <p className="edit-modal-subtitle">
                {transaction.type === 'income' 
                  ? 'Ajustá tu entrada de dinero'
                  : 'Modificá o eliminá este gasto'}
              </p>
            </div>
            <button className="close-button" onClick={onClose}>
              ✕
            </button>
          </div>

          {impactInfo && (
            <div className={`impact-info ${impactInfo.isHigh ? 'high' : 'normal'}`}>
              <div className="impact-label">Impacto sobre ingresos</div>
              <div className="impact-value">{impactInfo.percentage}%</div>
              {impactInfo.isHigh && (
                <div className="impact-warning">⚠️ Gasto alto</div>
              )}
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div className="edit-form-group">
              <label htmlFor="edit-amount">Monto</label>
              <div className="input-wrapper">
                <span className="currency-symbol">$</span>
                <input
                  type="number"
                  id="edit-amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  step="0.01"
                  required
                  autoFocus
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="edit-form-group">
              <label htmlFor="edit-description">Descripción</label>
              <input
                type="text"
                id="edit-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={30}
                placeholder="Ej: Supermercado, Alquiler..."
              />
            </div>

            <div className="edit-modal-actions">
              <button 
                type="button" 
                onClick={handleDelete}
                className="btn-delete"
                disabled={loading}
              >
                Eliminar
              </button>
              
              <div className="edit-primary-actions">
                <button type="button" onClick={onClose} className="btn-cancel-edit" disabled={loading}>
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className={`btn-save ${transaction.type === 'income' ? 'btn-income-save' : 'btn-expense-save'}`}
                  disabled={loading}
                >
                  {loading ? 'Guardando...' : 'Guardar'}
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
