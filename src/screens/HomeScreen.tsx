import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ExpensesList } from '../components/ExpensesList';
import { IncomeList } from '../components/IncomeList';
import { TransactionForm } from '../components/TransactionForm';
import { FinancialHeader } from '../components/FinancialHeader';
import { FiscalGauge } from '../components/FiscalGauge/FiscalGauge';
import { MonthNavigator } from '../components/MonthNavigator/MonthNavigator';
import { ShareButton } from '../components/ShareButton';
import { useSupabaseFinance } from '../stores/supabaseFinanceStore';
import { useAuth } from '../hooks/useAuth';
import './HomeScreen.css';

export const HomeScreen = () => {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState<'income' | 'expense' | null>(null);
  const { 
    currentYear, 
    currentMonth, 
    setMonth,
    getTotalIncome,
    getTotalExpenses,
    getBalance
  } = useSupabaseFinance();
  const { logout } = useAuth();

  const handleLogout = async () => {
    if (confirm('¿Cerrar sesión?')) {
      await logout();
      window.location.href = '/';
    }
  };

  const handlePreviousMonth = () => {
    if (currentMonth === 1) {
      setMonth(currentYear - 1, 12);
    } else {
      setMonth(currentYear, currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 12) {
      setMonth(currentYear + 1, 1);
    } else {
      setMonth(currentYear, currentMonth + 1);
    }
  };

  // Calcular estado fiscal
  const income = getTotalIncome();
  const expenses = getTotalExpenses();
  const balance = getBalance();
  
  const getFiscalState = (): 'surplus' | 'balanced' | 'deficit' => {
    if (balance > income * 0.1) return 'surplus';
    if (balance >= 0) return 'balanced';
    return 'deficit';
  };

  return (
    <div className="home-screen">
      {/* Header del Dashboard */}
      <header className="dashboard-header">
        <div className="dashboard-header-container">
          <div className="dashboard-brand">
            <img src="/logo-deficit-cero.png" alt="Déficit Cero" className="dashboard-logo" />
            <span className="dashboard-name">Déficit Cero</span>
          </div>
          <button className="logout-button-header" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      {/* Mensaje contextual superior */}
      <FinancialHeader />

      {/* Layout de 3 columnas */}
      <div className="fiscal-layout">
        {/* Columna izquierda: Ingresos */}
        <div className="fiscal-column fiscal-column-income">
          <div className="column-header">
            <h2 className="column-title">INGRESOS</h2>
          </div>
          
          <IncomeList />

          <button 
            className="add-button add-income-button"
            onClick={() => setShowForm('income')}
          >
            + Agregar ingreso
          </button>
        </div>

        {/* Columna central: Indicador Fiscal */}
        <div className="fiscal-column fiscal-column-center">
          <FiscalGauge 
            balance={balance}
            income={income}
            state={getFiscalState()}
          />
          
          <MonthNavigator
            year={currentYear}
            month={currentMonth}
            onPrevious={handlePreviousMonth}
            onNext={handleNextMonth}
          />

          <ShareButton />
        </div>

        {/* Columna derecha: Gastos */}
        <div className="fiscal-column fiscal-column-expenses">
          <div className="column-header">
            <h2 className="column-title">GASTOS</h2>
          </div>
          
          <ExpensesList />

          <button 
            className="add-button add-expense-button"
            onClick={() => setShowForm('expense')}
          >
            + Agregar gasto
          </button>
        </div>
      </div>

      {/* Modals */}
      {showForm && (
        <TransactionForm 
          type={showForm} 
          onClose={() => setShowForm(null)} 
        />
      )}
    </div>
  );
};
