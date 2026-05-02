import React, { useContext, useMemo } from 'react';
import { GlobalContext } from '../context/GlobalState';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

export const MonthlyChart = () => {
  const { transactions } = useContext(GlobalContext);

  const chartData = useMemo(() => {
    // Group transactions by month
    const grouped = {};
    
    transactions.forEach(t => {
      const date = new Date(t.createdAt);
      const monthYear = date.toLocaleString('default', { month: 'short', year: 'numeric' });
      
      if (!grouped[monthYear]) {
        grouped[monthYear] = { month: monthYear, income: 0, expense: 0 };
      }
      
      if (t.amount > 0) {
        grouped[monthYear].income += t.amount;
      } else {
        grouped[monthYear].expense += Math.abs(t.amount);
      }
    });

    return Object.values(grouped);
  }, [transactions]);

  if (chartData.length === 0) {
    return null;
  }

  return (
    <div className="chart-container card">
      <h3>Monthly Overview</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <BarChart
            data={chartData}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="month" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#2a2a2a', border: 'none', borderRadius: '8px', color: '#fff' }} 
              itemStyle={{ color: '#fff' }} 
            />
            <Legend />
            <Bar dataKey="income" fill="#2ecc71" radius={[4, 4, 0, 0]} name="Income" />
            <Bar dataKey="expense" fill="#e74c3c" radius={[4, 4, 0, 0]} name="Expense" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
