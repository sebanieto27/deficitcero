import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Transaction, useFinanceStore } from '../store/useFinanceStore';
import { EditTransactionModal } from './EditTransactionModal';
import './ExpenseBubble.css';

interface ExpenseBubbleProps {
  expense: Transaction;
  index: number;
  total: number;
}

export const ExpenseBubble = ({ expense, index, total }: ExpenseBubbleProps) => {
  const [showEditModal, setShowEditModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const deleteTransaction = useFinanceStore((state: any) => state.deleteTransaction);
  const totalIncome = useFinanceStore((state: any) => state.getTotalIncome());

  // Calcular tamaño basado en el monto
  const minSize = 70;
  const maxSize = 140;
  const size = Math.min(maxSize, minSize + Math.sqrt(expense.amount) * 1.8);

  // Determinar color según el tamaño del gasto
  const getExpenseColor = () => {
    if (totalIncome === 0) return 'rgb(239, 68, 68)'; // Rojo por defecto
    
    const percentage = (expense.amount / totalIncome) * 100;
    
    if (percentage < 5) {
      // Gastos pequeños: amarillo suave
      return 'rgb(245, 158, 11)'; // #f59e0b
    } else if (percentage < 15) {
      // Gastos medios: naranja
      return 'rgb(249, 115, 22)'; // #f97316
    } else if (percentage < 30) {
      // Gastos altos: rojo
      return 'rgb(239, 68, 68)'; // #ef4444
    } else {
      // Gastos muy altos: rojo oscuro / púrpura
      return 'rgb(190, 18, 60)'; // #be123c
    }
  };

  const bubbleColor = getExpenseColor();

  // Posicionar las burbujas en círculo alrededor del centro
  const angle = (index / total) * Math.PI * 2;
  const radius = 180;
  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius;

  // Animaciones únicas para cada burbuja
  const floatDuration = 5 + (index % 3);
  const floatDelay = index * 0.2;
  const yOffset = 10 + (index % 8);

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      deleteTransaction(expense.id);
    }, 600); // Esperar a que termine la animación
  };

  return (
    <>
      <AnimatePresence>
        {!isDeleting && (
          <motion.div
            className="expense-bubble"
            style={{
              width: size,
              height: size,
              '--bubble-color': bubbleColor,
            } as React.CSSProperties}
            initial={{ 
              scale: 0, 
              x: 0, 
              y: 0,
              opacity: 0 
            }}
            animate={{
              scale: 1,
              x,
              y,
              opacity: 1,
            }}
            exit={{
              scale: 0,
              opacity: 0,
              rotate: 180,
            }}
            transition={{
              scale: isDeleting ? { duration: 0.6, ease: "easeInOut" } : { type: 'spring', stiffness: 60, damping: 15, delay: index * 0.15 },
              opacity: isDeleting ? { duration: 0.4 } : { type: 'spring', stiffness: 60, damping: 15, delay: index * 0.15 },
              rotate: isDeleting ? { duration: 0.6, ease: "easeInOut" } : {},
              x: { type: 'spring', stiffness: 60, damping: 15, delay: index * 0.15 },
              y: { type: 'spring', stiffness: 60, damping: 15, delay: index * 0.15 },
            }}
            whileHover={{ 
              scale: 1.15,
              transition: { duration: 0.2 }
            }}
            onClick={() => setShowEditModal(true)}
          >
            <motion.div
              className="expense-float-wrapper"
              animate={{
                y: isDeleting ? 0 : [0, -yOffset, 0],
                x: isDeleting ? 0 : [0, (index % 2 === 0 ? 5 : -5), 0],
              }}
              transition={{
                duration: floatDuration,
                repeat: isDeleting ? 0 : Infinity,
                ease: "easeInOut",
                delay: floatDelay,
              }}
            >
              <div className="expense-content">
                <span className="expense-amount">${expense.amount.toFixed(0)}</span>
                {expense.description && (
                  <span className="expense-description">{expense.description}</span>
                )}
              </div>
              <div className="expense-shine" />
              <div className="expense-glow" />
            </motion.div>

            {isDeleting && (
              <div className="burst-particles">
                {Array.from({ length: 8 }, (_, i) => {
                  const burstAngle = (i / 8) * Math.PI * 2;
                  const distance = 40;
                  const burstX = Math.cos(burstAngle) * distance;
                  const burstY = Math.sin(burstAngle) * distance;

                  return (
                    <motion.div
                      key={i}
                      className="burst-particle"
                      initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                      animate={{
                        x: burstX,
                        y: burstY,
                        scale: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.6,
                        ease: "easeOut",
                      }}
                    />
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {showEditModal && (
        <EditTransactionModal
          transaction={expense}
          onClose={() => setShowEditModal(false)}
          onDelete={handleDelete}
        />
      )}
    </>
  );
};
