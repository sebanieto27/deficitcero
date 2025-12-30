import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import './FiscalGauge.css';

interface FiscalGaugeProps {
  balance: number;
  income: number;
  state: 'surplus' | 'balanced' | 'deficit';
}

export const FiscalGauge = ({ balance, income, state }: FiscalGaugeProps) => {
  const [displayBalance, setDisplayBalance] = useState(0);
  const [fillPercentage, setFillPercentage] = useState(0);

  useEffect(() => {
    // Animación CountUp del balance
    const duration = 800;
    const startTime = Date.now();
    const startValue = displayBalance;
    const endValue = balance;

    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      const currentValue = startValue + (endValue - startValue) * eased;
      setDisplayBalance(Math.round(currentValue));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }, [balance]);

  useEffect(() => {
    // Calcular porcentaje de llenado
    // 100% = ingresos totales, 0% = sin saldo
    const percentage = income > 0 ? Math.min((balance / income) * 100, 100) : 0;
    setFillPercentage(Math.max(percentage, 0));
  }, [balance, income]);

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Math.abs(num));
  };

  return (
    <div className="fiscal-gauge-container">
      <motion.div
        className={`fiscal-gauge fiscal-gauge-${state}`}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
      >
        {/* Escalas del gauge */}
        <div className="gauge-scale">
          <div className="gauge-scale-top">100%</div>
          <div className="gauge-scale-middle">50%</div>
          <div className="gauge-scale-bottom">0%</div>
        </div>

        {/* Contenedor del relleno */}
        <div className="gauge-fill-container">
          <motion.div
            className={`gauge-fill gauge-fill-${state}`}
            initial={{ height: '0%' }}
            animate={{ height: `${fillPercentage}%` }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          />
          
          {/* Línea de referencia 50% */}
          <div className="gauge-reference-line" />
        </div>
      </motion.div>

      {/* Número del balance */}
      <motion.div
        className="gauge-balance"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <div className={`gauge-balance-amount gauge-balance-${state}`}>
          {balance < 0 && '-'}
          {formatNumber(displayBalance)}
        </div>
        <div className="gauge-balance-label">Saldo actual</div>
      </motion.div>
    </div>
  );
};
