import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import TransferForm from './components/TransferForm';
import TransactionHistory from './components/TransactionHistory';
import UserSelector from './components/UserSelector';

/**
 * Main App Component
 * 
 * Concepts Demonstrated:
 * 1. Real-time Updates: After transfer, immediately fetch updated balance and history
 * 2. State Management: React hooks (useState, useEffect) for component state
 * 3. API Integration: Axios for HTTP requests to Flask backend
 */

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [currentUserId, setCurrentUserId] = useState(1);
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch current user details
  const fetchUser = async (userId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/user/${userId}`);
      setCurrentUser(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch user');
    }
  };

  // Fetch transaction history (with authentication)
  const fetchHistory = async (userId) => {
    try {
      // In production, include Authorization header with JWT token
      const response = await axios.get(`${API_BASE_URL}/history/${userId}`, {
        headers: {
          'Authorization': `Bearer user_${userId}` // Simplified for assignment
        }
      });
      setTransactions(response.data.transactions);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch history');
    }
  };

  // Fetch all users (for dropdown)
  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/users`);
      setUsers(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch users');
    }
  };

  // Load initial data
  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    if (currentUserId) {
      fetchUser(currentUserId);
      fetchHistory(currentUserId);
    }
  }, [currentUserId]);

  // Handle transfer completion
  const handleTransferSuccess = () => {
    // Real-time update: Immediately refresh user balance, history, and users list
    // This ensures the dropdown balances are also updated
    fetchUser(currentUserId);
    fetchHistory(currentUserId);
    fetchUsers(); // Refresh all users to update dropdown balances
  };

  const handleTransfer = async (receiverId, amount) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.post(`${API_BASE_URL}/transfer`, {
        sender_id: currentUserId,
        receiver_id: receiverId,
        amount: parseFloat(amount)
      });

      if (response.data.success) {
        // Real-time update after successful transfer
        handleTransferSuccess();
        alert(`Transfer successful! New balance: $${response.data.sender_balance.toFixed(2)}`);
      }
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'Transfer failed';
      setError(errorMsg);
      alert(`Error: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>💰 Real-time Transaction System</h1>
          <p className="subtitle">Peer-to-peer fund transfer with audit trail</p>
        </header>

        <UserSelector
          users={users}
          currentUserId={currentUserId}
          onUserChange={setCurrentUserId}
        />

        {currentUser && (
          <div className="user-info">
            <h2>Welcome, {currentUser.username}!</h2>
            <div className="balance">
              <span className="balance-label">Current Balance:</span>
              <span className="balance-amount">${currentUser.balance.toFixed(2)}</span>
            </div>
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="main-content">
          <div className="transfer-section">
            <TransferForm
              users={users}
              currentUserId={currentUserId}
              onTransfer={handleTransfer}
              loading={loading}
            />
          </div>

          <div className="history-section">
            <TransactionHistory
              transactions={transactions}
              currentUserId={currentUserId}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

