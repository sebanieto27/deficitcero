import { motion } from 'framer-motion';
import { useSupabaseFinance } from '../stores/supabaseFinanceStore';
import './BalanceLevel.css';

export const BalanceLevel = () => {
  const balance = useSupabaseFinance((state) => state.getBalance());
  const totalIncome = useSupabaseFinance((state) => state.getTotalIncome());
  const totalExpenses = useSupabaseFinance((state) => state.getTotalExpenses());

  const isNegative = balance < 0;
  const displayBalance = Math.abs(balance);

  // Calcular el porcentaje de balance respecto a ingresos
  const balancePercentage = totalIncome > 0 ? (balance / totalIncome) * 100 : 0;
  const expensePercentage = totalIncome > 0 ? (totalExpenses / totalIncome) * 100 : 0;

  // Determinar el estado visual
  const getBalanceState = () => {
    if (isNegative) return 'deficit';
    if (balancePercentage < 10) return 'critical';
    if (balancePercentage < 30) return 'low';
    if (balancePercentage < 60) return 'balanced';
    return 'surplus';
  };

  const balanceState = getBalanceState();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="balance-level">
      <div className="balance-container">
        {/* Saldo Principal */}
        <motion.div 
          className={`balance-main ${balanceState}`}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 100, damping: 15 }}
        >
          <div className="balance-label">Saldo Disponible</div>
          <motion.div 
            className="balance-amount"
            key={balance}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            {formatCurrency(displayBalance)}
          </motion.div>
          
          {/* Indicador visual del estado */}
          <div className="balance-indicator">
            <div className="indicator-bar">
              <motion.div 
                className={`indicator-fill ${balanceState}`}
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(0, Math.min(100, balancePercentage))}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>

        {/* Breakdown Visual */}
        <div className="balance-breakdown">
          <div className="breakdown-item income">
            <div className="breakdown-header">
              <span className="breakdown-icon">↑</span>
              <span className="breakdown-label">Ingresos</span>
            </div>
            <div className="breakdown-amount">{formatCurrency(totalIncome)}</div>
            <div className="breakdown-bar">
              <motion.div 
                className="breakdown-fill income"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.6, delay: 0.2 }}
              />
            </div>
          </div>

          <div className="breakdown-item expenses">
            <div className="breakdown-header">
              <span className="breakdown-icon">↓</span>
              <span className="breakdown-label">Gastos</span>
            </div>
            <div className="breakdown-amount">{formatCurrency(totalExpenses)}</div>
            <div className="breakdown-bar">
              <motion.div 
                className="breakdown-fill expenses"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, expensePercentage)}%` }}
                transition={{ duration: 0.6, delay: 0.3 }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
