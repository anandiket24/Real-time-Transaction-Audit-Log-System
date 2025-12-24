import React from 'react';
import './UserSelector.css';

/**
 * UserSelector Component
 * 
 * Allows switching between different users to view their accounts
 */
function UserSelector({ users, currentUserId, onUserChange }) {
  return (
    <div className="user-selector">
      <label htmlFor="user-select">Select User: </label>
      <select
        id="user-select"
        value={currentUserId}
        onChange={(e) => onUserChange(parseInt(e.target.value))}
        className="user-select"
      >
        {users.map(user => (
          <option key={user.id} value={user.id}>
            {user.username} (ID: {user.id}) - ${user.balance.toFixed(2)}
          </option>
        ))}
      </select>
    </div>
  );
}

export default UserSelector;

