import { motion } from 'framer-motion';
import './MonthNavigator.css';

interface MonthNavigatorProps {
  year: number;
  month: number;
  onPrevious: () => void;
  onNext: () => void;
}

const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

export const MonthNavigator = ({ year, month, onPrevious, onNext }: MonthNavigatorProps) => {
  const monthName = MONTHS[month - 1];

  return (
    <div className="month-navigator">
      <motion.button
        className="month-nav-button"
        onClick={onPrevious}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Mes anterior"
      >
        ←
      </motion.button>

      <motion.div
        className="month-display"
        key={`${year}-${month}`}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.3 }}
      >
        {monthName} {year}
      </motion.div>

      <motion.button
        className="month-nav-button"
        onClick={onNext}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Mes siguiente"
      >
        →
      </motion.button>
    </div>
  );
};
