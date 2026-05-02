import React, { useContext, useEffect } from 'react';
import { GlobalContext } from '../context/GlobalState';

export const TransactionList = () => {
  const { transactions, getTransactions, deleteTransaction } = useContext(GlobalContext);

  useEffect(() => {
    getTransactions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="transaction-list card">
      <h3>History</h3>
      <ul className="list">
        {transactions.map(transaction => (
          <li key={transaction._id} className={transaction.amount < 0 ? 'minus' : 'plus'}>
            <span className="text">{transaction.text}</span>
            <span className="amount">
              {transaction.amount < 0 ? '-' : '+'}${Math.abs(transaction.amount)}
            </span>
            <button onClick={() => deleteTransaction(transaction._id)} className="delete-btn">x</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
