import React, { useContext, useMemo } from 'react';
import { GlobalContext } from '../context/GlobalState';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const COLORS = ['#FF595E', '#FFCA3A', '#8AC926', '#1982C4', '#6A4C93', '#F15BB5', '#00BBF9', '#00F5D4'];

export const ExpensePieChart = () => {
  const { transactions } = useContext(GlobalContext);

  const chartData = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    // Filter only expenses from the current month
    const expenses = transactions.filter(t => {
      const date = new Date(t.createdAt);
      return t.amount < 0 && date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    });
    
    // Group by category
    const grouped = {};
    expenses.forEach(t => {
      const cat = t.category || 'Miscellaneous';
      if (!grouped[cat]) {
        grouped[cat] = 0;
      }
      grouped[cat] += Math.abs(t.amount);
    });

    return Object.keys(grouped).map(key => ({
      name: key,
      value: grouped[key]
    })).sort((a, b) => b.value - a.value); // sort descending
  }, [transactions]);

  const currentMonthName = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });

  if (chartData.length === 0) {
    return (
      <div className="chart-container card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '300px' }}>
        <h3>Monthly Analytics</h3>
        <p style={{ color: 'var(--text-secondary)', marginTop: '20px' }}>No expenses recorded for {currentMonthName}.</p>
      </div>
    );
  }

  return (
    <div className="chart-container card">
      <h3>Monthly Analytics ({currentMonthName})</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              innerRadius={50}
              fill="#8884d8"
              dataKey="value"
              paddingAngle={5}
              label={({ name, percent }) => percent > 0.05 ? `${(percent * 100).toFixed(0)}%` : ''}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: '#2a2a2a', border: 'none', borderRadius: '8px', color: '#fff' }} 
              itemStyle={{ color: '#fff' }}
              formatter={(value) => `$${value.toFixed(2)}`}
            />
            <Legend verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
