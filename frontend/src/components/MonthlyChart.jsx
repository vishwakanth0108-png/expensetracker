import React, { useContext, useMemo } from 'react';
import { GlobalContext } from '../context/GlobalState';
import {
  ComposedChart,
  Bar,
  Line,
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
      // Create a sortable key like "2023-05"
      const sortKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthYear = date.toLocaleString('default', { month: 'short', year: 'numeric' });
      
      if (!grouped[sortKey]) {
        grouped[sortKey] = { sortKey, month: monthYear, income: 0, expense: 0, net: 0 };
      }
      
      if (t.amount > 0) {
        grouped[sortKey].income += t.amount;
      } else {
        grouped[sortKey].expense += Math.abs(t.amount);
      }
      grouped[sortKey].net += t.amount;
    });

    // Sort chronologically
    return Object.values(grouped)
      .sort((a, b) => a.sortKey.localeCompare(b.sortKey))
      .map(item => ({
        month: item.month,
        income: item.income,
        expense: item.expense,
        net: item.net
      }));
  }, [transactions]);

  if (chartData.length === 0) {
    return null;
  }

  const formatCurrency = (value) => `₹${value.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

  return (
    <div className="chart-container card">
      <h3>Monthly Overview</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <ComposedChart
            data={chartData}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#444" vertical={false} />
            <XAxis dataKey="month" stroke="#aaa" tick={{ fill: '#aaa' }} />
            <YAxis stroke="#aaa" tickFormatter={(value) => `₹${value}`} tick={{ fill: '#aaa' }} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', color: '#fff', boxShadow: '0 8px 20px rgba(0,0,0,0.5)' }} 
              itemStyle={{ color: '#fff', fontWeight: 500 }} 
              formatter={(value) => formatCurrency(value)}
              cursor={{ fill: 'rgba(255,255,255,0.05)' }}
            />
            <Legend wrapperStyle={{ paddingTop: '10px' }} />
            <Bar dataKey="income" fill="var(--income-color, #2ecc71)" radius={[4, 4, 0, 0]} name="Income" barSize={30} />
            <Bar dataKey="expense" fill="var(--expense-color, #e74c3c)" radius={[4, 4, 0, 0]} name="Expense" barSize={30} />
            <Line type="monotone" dataKey="net" stroke="#00f2fe" strokeWidth={3} name="Net Balance" dot={{ r: 5, fill: '#00f2fe', strokeWidth: 0 }} activeDot={{ r: 8 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
