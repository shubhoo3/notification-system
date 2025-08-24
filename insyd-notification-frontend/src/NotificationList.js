import React, { useEffect, useState } from 'react';
import axios from 'axios';
import io from 'socket.io-client';

function NotificationList({ userId }) {
  const [notifications, setNotifications] = useState([]);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    // Initialize WebSocket connection
    const newSocket = io('https://notification-system-backend.onrender.com');
    setSocket(newSocket);

    // Join user room for real-time notifications
    newSocket.emit('join', userId);

    // Listen for real-time notifications
    newSocket.on('notification', (notification) => {
      console.log('📥 Received real-time notification:', notification);
      setNotifications(prev => [notification, ...prev]);
    });

    return () => newSocket.close();
  }, [userId]);

  useEffect(() => {
    // Fetch existing notifications when userId changes
    const fetchNotifications = () => {
      axios
        .get(`https://notification-system-backend.onrender.com/api/notifications/${userId}`)
        .then(res => setNotifications(res.data))
        .catch(() => setNotifications([]));
    };

    fetchNotifications();

    // Re-join socket room when userId changes
    if (socket) {
      socket.emit('join', userId);
    }
  }, [userId, socket]);

  return (
    <div>
      <h2>Notifications ({notifications.filter(n => n.status === 'unread').length} unread)</h2>
      {notifications.length === 0 ? (
        <p style={{ color: '#666', fontStyle: 'italic' }}>No notifications yet...</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {notifications.map(n => (
            <li 
              key={n._id || n.id} 
              style={{ 
                marginBottom: 12, 
                padding: 10, 
                border: '1px solid #ddd', 
                borderRadius: 5,
                backgroundColor: n.status === 'unread' ? '#e3f2fd' : '#f5f5f5',
                borderLeft: n.status === 'unread' ? '4px solid #2196f3' : '4px solid #ccc'
              }}
            >
              <div style={{ 
                fontWeight: n.status === 'unread' ? 'bold' : 'normal',
                marginBottom: 5
              }}>
                [{n.type}] {n.content}
              </div>
              <small style={{ color: '#666' }}>
                {new Date(n.timestamp).toLocaleString()} • {n.status}
              </small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default NotificationList;
