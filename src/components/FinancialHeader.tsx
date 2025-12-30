import { useSupabaseFinance } from '../stores/supabaseFinanceStore';
import './FinancialHeader.css';

export const FinancialHeader = () => {
  const totalIncome = useSupabaseFinance((state) => state.getTotalIncome());
  const totalExpenses = useSupabaseFinance((state) => state.getTotalExpenses());
  const balance = useSupabaseFinance((state) => state.getBalance());
  const transactions = useSupabaseFinance((state) => state.transactions);

  // Debug logs
  console.log('📊 FinancialHeader - Transacciones:', transactions.length);
  console.log('💰 Ingresos:', totalIncome, 'Gastos:', totalExpenses, 'Balance:', balance);

  // Función para formatear moneda (DEBE estar ANTES de getContextualMessage)
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getContextualMessage = () => {
    if (totalIncome === 0) {
      return {
        text: "Registrá tus ingresos para empezar",
        subtext: "Sin datos para calcular tu situación fiscal",
        icon: "💡",
        type: "neutral"
      };
    }

    const ratio = balance / totalIncome;
    const deficit = Math.abs(balance);

    // DÉFICIT CRÍTICO (balance muy negativo, más del 50% de ingresos)
    if (balance < 0 && deficit > totalIncome * 0.5) {
      return {
        text: "No seas kuka: gastaste más de lo que entra",
        subtext: `Déficit de ${formatCurrency(deficit)} · Así no hay país que aguante`,
        icon: "🔴",
        type: "critical"
      };
    }

    // DÉFICIT MODERADO (balance negativo, menos del 50%)
    if (balance < 0) {
      return {
        text: "El equilibrio fiscal está en peligro. Ajustá antes de que ajuste solo",
        subtext: `Te faltan ${formatCurrency(deficit)} · Recortá gastos urgente`,
        icon: "⚠️",
        type: "critical"
      };
    }

    // EQUILIBRIO CRÍTICO (0-10% de los ingresos)
    if (ratio < 0.1) {
      return {
        text: "Venís bien… pero no te agrandes",
        subtext: `Margen mínimo: ${formatCurrency(balance)} · Andá con cuidado`,
        icon: "🟡",
        type: "warning"
      };
    }

    // CASI EQUILIBRIO (10-25%)
    if (ratio < 0.25) {
      return {
        text: "Estás caminando por la cornisa fiscal",
        subtext: `Disponible: ${formatCurrency(balance)} · No te relajes`,
        icon: "🟡",
        type: "caution"
      };
    }

    // EQUILIBRIO / SUPERÁVIT MODERADO (25-40%)
    if (ratio < 0.4) {
      return {
        text: "Orden, números claros y cuentas sanas",
        subtext: `Saldo: ${formatCurrency(balance)} · Equilibrio fiscal logrado`,
        icon: "🟢",
        type: "surplus"
      };
    }

    // SUPERÁVIT BUENO (40%+)
    return {
      text: "Equilibrio fiscal logrado. Viva la libertad, carajo",
      subtext: `Reservas de ${formatCurrency(balance)} · Superávit confirmado`,
      icon: "🟢",
      type: "surplus"
    };
  };

  const message = getContextualMessage();

  return (
    <div className="financial-header">
      <div className={`contextual-message ${message.type}`}>
        <span className="message-icon">{message.icon}</span>
        <div className="message-content">
          <p className="message-text">{message.text}</p>
          {message.subtext && <p className="message-subtext">{message.subtext}</p>}
        </div>
      </div>
    </div>
  );
};
