import { motion, useAnimation } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { BubbleParticles } from './BubbleParticles';
import { BalanceBreakdown } from './BalanceBreakdown';
import './MainBubble.css';

export const MainBubble = () => {
  const balance = useFinanceStore((state) => state.getBalance());
  const totalIncome = useFinanceStore((state) => state.getTotalIncome());
  const controls = useAnimation();
  const prevBalanceRef = useRef(balance);
  const [showParticles, setShowParticles] = useState(false);
  const [showBreakdown, setShowBreakdown] = useState(false);
  
  const isNegative = balance < 0;
  const displayBalance = Math.abs(balance);
  
  // Calcular tamaño de la burbuja basado en el balance
  const minSize = 140;
  const maxSize = 300;
  const size = Math.min(maxSize, minSize + Math.sqrt(displayBalance) * 2.5);

  // Calcular el estado del saldo para feedback visual
  const balanceRatio = totalIncome > 0 ? balance / totalIncome : 1;
  const isLow = balanceRatio < 0.3 && balanceRatio > 0; // Menos del 30%
  const isCritical = balanceRatio < 0.1 && balanceRatio > 0; // Menos del 10%

  // Colores dinámicos según el saldo - verdes más intensos según el balance
  const getBubbleColors = () => {
    if (isNegative) {
      return {
        gradient: 'radial-gradient(circle at 30% 30%, rgba(239, 68, 68, 0.6), rgba(220, 38, 38, 0.5))',
        glow: 'rgba(239, 68, 68, 0.4)',
        shadow: '0 0 60px rgba(239, 68, 68, 0.5), 0 0 100px rgba(220, 38, 38, 0.3)',
        color: '#ef4444'
      };
    }
    if (isCritical) {
      return {
        gradient: 'radial-gradient(circle at 30% 30%, rgba(251, 146, 60, 0.6), rgba(249, 115, 22, 0.5))',
        glow: 'rgba(251, 146, 60, 0.4)',
        shadow: '0 0 60px rgba(251, 146, 60, 0.5), 0 0 100px rgba(249, 115, 22, 0.3)',
        color: '#fb923c'
      };
    }
    if (isLow) {
      return {
        gradient: 'radial-gradient(circle at 30% 30%, rgba(234, 179, 8, 0.6), rgba(202, 138, 4, 0.5))',
        glow: 'rgba(234, 179, 8, 0.4)',
        shadow: '0 0 60px rgba(234, 179, 8, 0.5), 0 0 100px rgba(202, 138, 4, 0.3)',
        color: '#eab308'
      };
    }
    
    // Verde dinámico: más intenso cuanto mayor sea el balance
    const greenIntensity = Math.min(1, balanceRatio * 1.2); // Hasta 120% para máximo verde
    const r = Math.floor(16 + (52 - 16) * (1 - greenIntensity));
    const g = Math.floor(185 + (197 - 185) * greenIntensity);
    const b = Math.floor(129 + (94 - 129) * (1 - greenIntensity));
    
    return {
      gradient: `radial-gradient(circle at 30% 30%, rgba(${r}, ${g}, ${b}, ${0.6 + greenIntensity * 0.2}), rgba(${r - 10}, ${g - 20}, ${b - 10}, ${0.5 + greenIntensity * 0.1}))`,
      glow: `rgba(${r}, ${g}, ${b}, ${0.4 + greenIntensity * 0.2})`,
      shadow: `0 0 ${50 + greenIntensity * 20}px rgba(${r}, ${g}, ${b}, ${0.4 + greenIntensity * 0.2}), 0 0 ${80 + greenIntensity * 40}px rgba(${r - 10}, ${g - 20}, ${b - 10}, ${0.2 + greenIntensity * 0.1})`,
      color: `rgb(${r}, ${g}, ${b})`
    };
  };

  const colors = getBubbleColors();

  useEffect(() => {
    const prevBalance = prevBalanceRef.current;
    const currentBalance = balance;

    // Detectar si fue un gasto (balance bajó)
    if (currentBalance < prevBalance && !isNegative) {
      // Mostrar partículas
      setShowParticles(true);
      setTimeout(() => setShowParticles(false), 600);

      // Animación de pinchazo
      controls.start({
        scale: [1, 0.85, 1.05, 1],
        opacity: [1, 0.7, 1],
        transition: {
          duration: 0.6,
          times: [0, 0.3, 0.7, 1],
          ease: "easeInOut"
        }
      });
    }

    prevBalanceRef.current = currentBalance;
  }, [balance, controls, isNegative]);

  return (
    <>
      <div className="main-bubble-container">
        {isNegative ? (
          <motion.div
            className="broken-bubble"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="broken-message">
              <span className="broken-icon">⚠</span>
              <p className="broken-title">No hay equilibrio fiscal</p>
              <span className="negative-amount">-${displayBalance.toFixed(2)}</span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            className="bubble-main clickable"
            style={{
              width: size,
              height: size,
              background: colors.gradient,
              boxShadow: colors.shadow,
            }}
            animate={{
              width: size,
              height: size,
              y: [0, -8, 0, -5, 0],
            }}
            transition={{
              width: {
                type: 'spring',
                stiffness: 80,
                damping: 20,
              },
              height: {
                type: 'spring',
                stiffness: 80,
                damping: 20,
              },
              y: {
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowBreakdown(true)}
          >
            <BubbleParticles trigger={showParticles} />
            
            <motion.div
              className="bubble-content"
              initial={{ scale: 0 }}
              animate={controls}
            >
              <span className="currency">$</span>
              <span className="amount">{displayBalance.toFixed(2)}</span>
              {isLow && !isCritical && (
                <span className="balance-status status-low">Saldo bajo</span>
              )}
              {isCritical && (
                <span className="balance-status status-critical">Crítico</span>
              )}
            </motion.div>
            
            <div className="bubble-shine" />
            <motion.div 
              className="bubble-glow"
              style={{
                background: `radial-gradient(circle, ${colors.glow}, transparent 70%)`,
              }}
            />
          </motion.div>
        )}
      </div>

      {showBreakdown && (
        <BalanceBreakdown onClose={() => setShowBreakdown(false)} />
      )}
    </>
  );
};
