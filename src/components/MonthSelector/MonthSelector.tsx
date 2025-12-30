import { motion } from 'framer-motion';
import './MonthSelector.css';

interface MonthSelectorProps {
  year: number;
  month: number;
  onChangeMonth: (year: number, month: number) => void;
}

const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

export const MonthSelector = ({ year, month, onChangeMonth }: MonthSelectorProps) => {
  const handlePrevMonth = () => {
    if (month === 1) {
      onChangeMonth(year - 1, 12);
    } else {
      onChangeMonth(year, month - 1);
    }
  };

  const handleNextMonth = () => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;

    // No permitir ir más allá del mes actual
    if (year === currentYear && month === currentMonth) {
      return;
    }

    if (month === 12) {
      onChangeMonth(year + 1, 1);
    } else {
      onChangeMonth(year, month + 1);
    }
  };

  const isCurrentMonth = () => {
    const now = new Date();
    return year === now.getFullYear() && month === now.getMonth() + 1;
  };

  const isFutureMonth = () => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;
    return year > currentYear || (year === currentYear && month > currentMonth);
  };

  return (
    <div className="month-selector">
      <motion.button
        className="month-nav-button"
        onClick={handlePrevMonth}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </motion.button>

      <div className="month-display">
        <span className="month-name">{MONTHS[month - 1]}</span>
        <span className="month-year">{year}</span>
        {isCurrentMonth() && (
          <span className="month-current-badge">Actual</span>
        )}
      </div>

      <motion.button
        className="month-nav-button"
        onClick={handleNextMonth}
        disabled={isCurrentMonth() || isFutureMonth()}
        whileHover={!isCurrentMonth() && !isFutureMonth() ? { scale: 1.05 } : {}}
        whileTap={!isCurrentMonth() && !isFutureMonth() ? { scale: 0.95 } : {}}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </motion.button>
    </div>
  );
};
