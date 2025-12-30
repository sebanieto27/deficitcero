import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { FiscalGauge } from '../components/FiscalGauge/FiscalGauge';
import { ExpensesList } from '../components/ExpensesList';
import { IncomeList } from '../components/IncomeList';
import './ShareView.css';

interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  description: string;
  date: string;
}

interface ShareData {
  user: {
    email: string;
  };
  year: number;
  month: number;
  transactions: Transaction[];
}

export const ShareView = () => {
  const { token } = useParams<{ token: string }>();
  const [data, setData] = useState<ShareData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSharedData = async () => {
      try {
        // token ya viene en formato slug-token desde la URL
        const response = await fetch(`http://localhost:3001/api/share/${token}`);
        
        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || 'Error al cargar datos compartidos');
        }

        const shareData = await response.json();
        setData(shareData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido');
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchSharedData();
    }
  }, [token]);

  if (loading) {
    return (
      <div className="share-view loading">
        <div className="loading-spinner">Cargando vista compartida...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="share-view error">
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          <h2>No se pudo cargar la vista</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const incomes = data.transactions.filter(t => t.type === 'income');
  const expenses = data.transactions.filter(t => t.type === 'expense');
  const totalIncome = incomes.reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);
  const balance = totalIncome - totalExpenses;

  const getFiscalState = (): 'surplus' | 'balanced' | 'deficit' => {
    if (balance > totalIncome * 0.1) return 'surplus';
    if (balance >= 0) return 'balanced';
    return 'deficit';
  };

  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  return (
    <div className="share-view">
      <div className="share-header">
        <div className="share-badge">
          <span className="share-icon">🔗</span>
          Vista compartida
        </div>
        <div className="share-info">
          <h1>Balance Fiscal</h1>
          <p className="share-period">{monthNames[data.month - 1]} {data.year}</p>
        </div>
      </div>

      <div className="fiscal-layout">
        <div className="fiscal-column fiscal-column-income">
          <div className="column-header">
            <h2 className="column-title">INGRESOS</h2>
          </div>
          <IncomeList />
        </div>

        <div className="fiscal-column fiscal-column-center">
          <FiscalGauge 
            balance={balance}
            income={totalIncome}
            state={getFiscalState()}
          />
        </div>

        <div className="fiscal-column fiscal-column-expenses">
          <div className="column-header">
            <h2 className="column-title">GASTOS</h2>
          </div>
          <ExpensesList />
        </div>
      </div>

      <div className="share-footer">
        <p>Vista de solo lectura • Powered by Financial Bubble</p>
      </div>
    </div>
  );
};
