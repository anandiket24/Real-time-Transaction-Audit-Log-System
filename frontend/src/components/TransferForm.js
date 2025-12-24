import React, { useState } from 'react';
import './TransferForm.css';

/**
 * TransferForm Component
 * 
 * Concepts:
 * 1. Controlled Components: Form inputs controlled by React state
 * 2. Form Validation: Client-side validation before submission
 * 3. Event Handling: onSubmit handler prevents default form submission
 */
function TransferForm({ users, currentUserId, onTransfer, loading }) {
  const [receiverId, setReceiverId] = useState('');
  const [amount, setAmount] = useState('');

  // Filter out current user from receiver list
  const availableReceivers = users.filter(user => user.id !== currentUserId);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!receiverId || !amount || parseFloat(amount) <= 0) {
      alert('Please enter valid receiver and amount');
      return;
    }

    onTransfer(parseInt(receiverId), parseFloat(amount));
    
    // Reset form after submission
    setAmount('');
  };

  return (
    <div className="transfer-form-container">
      <h2>💸 Transfer Funds</h2>
      <form onSubmit={handleSubmit} className="transfer-form">
        <div className="form-group">
          <label htmlFor="receiver">Send To:</label>
          <select
            id="receiver"
            value={receiverId}
            onChange={(e) => setReceiverId(e.target.value)}
            required
            className="form-input"
          >
            <option value="">Select a user...</option>
            {availableReceivers.map(user => (
              <option key={user.id} value={user.id}>
                {user.username} (ID: {user.id}) - Balance: ${user.balance.toFixed(2)}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount ($):</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0.01"
            step="0.01"
            required
            className="form-input"
            placeholder="0.00"
          />
        </div>

        <button
          type="submit"
          disabled={loading || !receiverId || !amount}
          className="transfer-button"
        >
          {loading ? 'Processing...' : 'Transfer'}
        </button>
      </form>
    </div>
  );
}

export default TransferForm;

