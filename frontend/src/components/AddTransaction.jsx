import React, { useState, useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';

export const AddTransaction = () => {
  const [type, setType] = useState('expense'); // 'income' or 'expense'
  const [category, setCategory] = useState('Groceries');
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');

  const { addTransaction } = useContext(GlobalContext);

  const onSubmit = e => {
    e.preventDefault();

    if (!amount || amount <= 0) return;

    const newTransaction = {
      text: type === 'expense' ? (category === 'Other Expenses' ? text : category) : (text || 'Income'),
      amount: type === 'expense' ? -Math.abs(+amount) : Math.abs(+amount),
      category: type === 'expense' ? category : 'Income'
    }

    addTransaction(newTransaction);
    setAmount('');
    setText('');
  }

  return (
    <div className="add-transaction card">
      <h3>Add New Transaction</h3>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <button 
          type="button"
          onClick={() => setType('expense')}
          style={{ 
            flex: 1, 
            padding: '10px', 
            borderRadius: '8px', 
            border: 'none',
            background: type === 'expense' ? 'var(--expense-color)' : 'rgba(255,255,255,0.1)',
            color: '#fff',
            cursor: 'pointer',
            transition: '0.3s'
          }}
        >
          Expense
        </button>
        <button 
          type="button"
          onClick={() => setType('income')}
          style={{ 
            flex: 1, 
            padding: '10px', 
            borderRadius: '8px', 
            border: 'none',
            background: type === 'income' ? 'var(--income-color)' : 'rgba(255,255,255,0.1)',
            color: '#fff',
            cursor: 'pointer',
            transition: '0.3s'
          }}
        >
          Income
        </button>
      </div>

      <form onSubmit={onSubmit}>
        {type === 'expense' ? (
          <>
            <div className="form-control">
              <label htmlFor="category">Bill / Particular Category</label>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="Groceries">Groceries</option>
                <option value="Travel">Travel</option>
                <option value="Gas Charge">Gas Charge</option>
                <option value="Internet Bills">Internet Bills</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Rent">Rent</option>
                <option value="Miscellaneous">Miscellaneous</option>
                <option value="Other Expenses">Other Expenses</option>
              </select>
            </div>
            {category === 'Other Expenses' && (
              <div className="form-control">
                <label htmlFor="text">Specify Other Expense</label>
                <input 
                  type="text" 
                  value={text} 
                  onChange={(e) => setText(e.target.value)} 
                  placeholder="e.g. Gym Membership, Gadget..." 
                  required={category === 'Other Expenses'} 
                />
              </div>
            )}
          </>
        ) : (
          <div className="form-control">
            <label htmlFor="text">Income Source Description</label>
            <input 
              type="text" 
              value={text} 
              onChange={(e) => setText(e.target.value)} 
              placeholder="e.g. Salary, Freelance..." 
              required={type === 'income'} 
            />
          </div>
        )}

        <div className="form-control">
          <label htmlFor="amount">Fare / Amount ($)</label>
          <input 
            type="number" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)} 
            placeholder="Enter amount..." 
            min="0.01"
            step="0.01"
            required 
          />
        </div>
        <button className="btn">Add {type === 'expense' ? 'Expense' : 'Income'}</button>
      </form>
    </div>
  )
}
