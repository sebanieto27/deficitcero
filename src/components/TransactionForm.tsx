import { useState } from 'react';
import { useSupabaseFinance } from '../stores/supabaseFinanceStore';
import './TransactionForm.css';

interface TransactionFormProps {
  type: 'income' | 'expense';
  onClose: () => void;
}

export const TransactionForm = ({ type, onClose }: TransactionFormProps) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const addTransaction = useSupabaseFinance((state) => state.addTransaction);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      alert('Ingresá un monto válido');
      return;
    }

    setLoading(true);
    try {
      await addTransaction(type, numAmount, description);
      setAmount('');
      setDescription('');
      onClose();
    } catch (err) {
      alert('Error al guardar la transacción');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-overlay" onClick={onClose}>
      <div className="form-container" onClick={(e) => e.stopPropagation()}>
        <h2 className="form-title">
          {type === 'income' ? 'Nuevo Ingreso' : 'Nuevo Gasto'}
        </h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="amount">Monto</label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              step="0.01"
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Descripción (opcional)</label>
            <input
              type="text"
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="¿De qué es?"
              maxLength={30}
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="btn-cancel" disabled={loading}>
              Cancelar
            </button>
            <button 
              type="submit" 
              className={`btn-submit ${type === 'income' ? 'btn-income' : 'btn-expense'}`}
              disabled={loading}
            >
              {loading ? 'Guardando...' : (type === 'income' ? 'Agregar Ingreso' : 'Agregar Gasto')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
