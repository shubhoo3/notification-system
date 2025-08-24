import React, { useState } from 'react';
import axios from 'axios';

function MarkReadButton({ userId }) {
  const [message, setMessage] = useState('');

  const handleMarkRead = async () => {
    try {
      const response = await axios.patch('https://notification-system-backend.onrender.com/api/notifications/read-all', { userId });
      setMessage(response.data.message || 'All notifications marked as read!');
    } catch (error) {
      setMessage('Error marking as read.');
    }
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div>
      <button onClick={handleMarkRead}>Mark All as Read</button>
      {message && <span style={{ marginLeft: 10, color: 'green' }}>{message}</span>}
    </div>
  );
}

export default MarkReadButton;
