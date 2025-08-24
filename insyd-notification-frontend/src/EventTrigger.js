import React, { useState } from 'react';
import axios from 'axios';

function EventTrigger({ userOptions }) {
  const [sourceUserId, setSourceUserId] = useState('u1');
  const [targetUserId, setTargetUserId] = useState('u2');
  const [type, setType] = useState('comment');
  const [message, setMessage] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    
    if (sourceUserId === targetUserId) {
      setMessage('Source and target users cannot be the same!');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    try {
      const response = await axios.post('https://notification-system-backend.onrender.com/api/events/trigger', {
        sourceUserId,
        targetUserId,
        type
      });
      setMessage(response.data.message || 'Event triggered!');
    } catch (error) {
      setMessage('Error triggering event.');
    }
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div>
      <h2>Trigger Event</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        <div>
          <label style={{ fontSize: '12px', display: 'block' }}>From:</label>
          <select 
            value={sourceUserId} 
            onChange={e => setSourceUserId(e.target.value)}
            required
            style={{ minWidth: '120px' }}
          >
            {userOptions.map(user => (
              <option key={user.value} value={user.value}>
                {user.label}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label style={{ fontSize: '12px', display: 'block' }}>To:</label>
          <select 
            value={targetUserId} 
            onChange={e => setTargetUserId(e.target.value)}
            required
            style={{ minWidth: '120px' }}
          >
            {userOptions.map(user => (
              <option key={user.value} value={user.value}>
                {user.label}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label style={{ fontSize: '12px', display: 'block' }}>Action:</label>
          <select value={type} onChange={e => setType(e.target.value)}>
            <option value="comment">Comment</option>
            <option value="like">Like</option>
            <option value="follow">Follow</option>
          </select>
        </div>
        
        <button type="submit" style={{ alignSelf: 'flex-end', padding: '8px 16px' }}>
          Send
        </button>
      </form>
      {message && (
        <div style={{ 
          color: message.includes('Error') || message.includes('cannot') ? 'red' : 'green', 
          marginTop: 8,
          fontSize: '14px'
        }}>
          {message}
        </div>
      )}
    </div>
  );
}

export default EventTrigger;
