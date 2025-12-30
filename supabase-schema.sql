-- Schema de base de datos para Financial Bubble
-- Ejecutar esto en el SQL Editor de Supabase

-- 1. Tabla de balances mensuales
CREATE TABLE monthly_balances (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  year INTEGER NOT NULL,
  month INTEGER NOT NULL CHECK (month >= 1 AND month <= 12),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, year, month)
);

-- 2. Tabla de transacciones
CREATE TABLE transactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  monthly_balance_id UUID REFERENCES monthly_balances(id) ON DELETE CASCADE NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  amount DECIMAL(12, 2) NOT NULL CHECK (amount > 0),
  description TEXT DEFAULT '',
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Índices para mejorar performance
CREATE INDEX idx_monthly_balances_user_id ON monthly_balances(user_id);
CREATE INDEX idx_monthly_balances_user_year_month ON monthly_balances(user_id, year, month);
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_monthly_balance_id ON transactions(monthly_balance_id);
CREATE INDEX idx_transactions_date ON transactions(date);

-- 4. Row Level Security (RLS) - Seguridad a nivel de fila
ALTER TABLE monthly_balances ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Políticas para monthly_balances
CREATE POLICY "Los usuarios pueden ver sus propios balances mensuales"
  ON monthly_balances FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Los usuarios pueden crear sus propios balances mensuales"
  ON monthly_balances FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Los usuarios pueden actualizar sus propios balances mensuales"
  ON monthly_balances FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Los usuarios pueden eliminar sus propios balances mensuales"
  ON monthly_balances FOR DELETE
  USING (auth.uid() = user_id);

-- Políticas para transactions
CREATE POLICY "Los usuarios pueden ver sus propias transacciones"
  ON transactions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Los usuarios pueden crear sus propias transacciones"
  ON transactions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Los usuarios pueden actualizar sus propias transacciones"
  ON transactions FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Los usuarios pueden eliminar sus propias transacciones"
  ON transactions FOR DELETE
  USING (auth.uid() = user_id);

-- 5. Función para obtener o crear balance mensual
CREATE OR REPLACE FUNCTION get_or_create_monthly_balance(
  p_user_id UUID,
  p_year INTEGER,
  p_month INTEGER
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_balance_id UUID;
BEGIN
  -- Intentar obtener el balance existente
  SELECT id INTO v_balance_id
  FROM monthly_balances
  WHERE user_id = p_user_id 
    AND year = p_year 
    AND month = p_month;
  
  -- Si no existe, crearlo
  IF v_balance_id IS NULL THEN
    INSERT INTO monthly_balances (user_id, year, month)
    VALUES (p_user_id, p_year, p_month)
    RETURNING id INTO v_balance_id;
  END IF;
  
  RETURN v_balance_id;
END;
$$;
