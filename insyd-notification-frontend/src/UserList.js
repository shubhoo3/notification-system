import React, { useEffect, useState } from 'react';
import axios from 'axios';

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get('https://notification-system-backend.onrender.com/api/users')
      .then(res => setUsers(res.data))
      .catch(() => setUsers([]));
  }, []);

  return (
    <div>
      <h2>Users</h2>
      {users.length === 0 ? (
        <p style={{ color: '#666', fontStyle: 'italic' }}>Loading users...</p>
      ) : (
        <ul>
          {users.map(u => (
            <li key={u._id}>
              {u.username} ({u.userId})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UserList;
