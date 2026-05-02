import React from 'react';
import { Header } from './components/Header';
import { Balance } from './components/Balance';
import { IncomeExpenses } from './components/IncomeExpenses';
import { TransactionList } from './components/TransactionList';
import { AddTransaction } from './components/AddTransaction';
import { MonthlyChart } from './components/MonthlyChart';
import { ExpensePieChart } from './components/ExpensePieChart';
import { GlobalProvider } from './context/GlobalState';

import './index.css';

function App() {
  return (
    <GlobalProvider>
      <div className="app-wrapper">
        <Header />
        <div className="container">
          <div className="main-content">
            <Balance />
            <IncomeExpenses />
            <AddTransaction />
          </div>
          <div className="sidebar">
            <ExpensePieChart />
            <MonthlyChart />
            <TransactionList />
          </div>
        </div>
      </div>
    </GlobalProvider>
  );
}

export default App;
