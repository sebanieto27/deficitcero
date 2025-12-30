import { motion, AnimatePresence } from 'framer-motion';
import './Alert.css';

export type AlertType = 'error' | 'warning' | 'success' | 'info';

interface AlertProps {
  type: AlertType;
  message: string;
  onClose?: () => void;
  autoClose?: boolean;
  autoCloseDelay?: number;
}

const ICONS = {
  error: '⚠️',
  warning: '⚡',
  success: '✓',
  info: 'ℹ️'
};

const TITLES = {
  error: 'Error',
  warning: 'Atención',
  success: 'Éxito',
  info: 'Información'
};

export const Alert = ({ 
  type, 
  message, 
  onClose,
  autoClose = true,
  autoCloseDelay = 5000 
}: AlertProps) => {
  
  // Auto-close after delay
  if (autoClose && onClose) {
    setTimeout(() => {
      onClose();
    }, autoCloseDelay);
  }

  return (
    <AnimatePresence>
      <motion.div
        className={`alert alert-${type}`}
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        transition={{ 
          type: 'spring', 
          stiffness: 300, 
          damping: 25 
        }}
        role="alert"
        aria-live="assertive"
      >
        <div className="alert-icon">
          {ICONS[type]}
        </div>
        
        <div className="alert-content">
          <div className="alert-title">{TITLES[type]}</div>
          <div className="alert-message">{message}</div>
        </div>

        {onClose && (
          <button 
            className="alert-close"
            onClick={onClose}
            aria-label="Cerrar alerta"
          >
            ×
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
};
