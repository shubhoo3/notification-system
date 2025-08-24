import React, { useState } from 'react';
import NotificationList from './NotificationList';
import EventTrigger from './EventTrigger';
import MarkReadButton from './MarkReadButton';
import UserList from './UserList';

function App() {
  const [userId, setUserId] = useState('u1');

  const userOptions = [
    { value: 'u1', label: 'Alice (u1)' },
    { value: 'u2', label: 'Bob (u2)' },
    { value: 'u3', label: 'Charlie (u3)' },
    { value: 'u4', label: 'David (u4)' },
    { value: 'u5', label: 'Eve (u5)' },
    { value: 'u6', label: 'Frank (u6)' },
    { value: 'u7', label: 'Grace (u7)' },
    { value: 'u8', label: 'Henry (u8)' },
    { value: 'u9', label: 'Ivy (u9)' },
    { value: 'u10', label: 'Jack (u10)' },
    { value: 'u11', label: 'Kelly (u11)' },
    { value: 'u12', label: 'Leo (u12)' },
    { value: 'u13', label: 'Mia (u13)' },
    { value: 'u14', label: 'Noah (u14)' },
    { value: 'u15', label: 'Olivia (u15)' },
    { value: 'u16', label: 'Paul (u16)' },
    { value: 'u17', label: 'Quinn (u17)' },
    { value: 'u18', label: 'Ruby (u18)' },
    { value: 'u19', label: 'Sam (u19)' },
    { value: 'u20', label: 'Tina (u20)' },
    { value: 'u21', label: 'Uma (u21)' },
    { value: 'u22', label: 'Victor (u22)' },
    { value: 'u23', label: 'Wendy (u23)' },
    { value: 'u24', label: 'Xavier (u24)' },
    { value: 'u25', label: 'Yara (u25)' },
    { value: 'u26', label: 'Zoe (u26)' },
    { value: 'u27', label: 'Adam (u27)' },
    { value: 'u28', label: 'Bella (u28)' },
    { value: 'u29', label: 'Chris (u29)' },
    { value: 'u30', label: 'Diana (u30)' },
    { value: 'u31', label: 'Ethan (u31)' },
    { value: 'u32', label: 'Fiona (u32)' },
    { value: 'u33', label: 'George (u33)' },
    { value: 'u34', label: 'Hannah (u34)' },
    { value: 'u35', label: 'Ian (u35)' }
  ];

  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
      <h1>Insyd Notification POC</h1>
      <label>
        <strong>User ID:</strong>
        <select
          value={userId}
          onChange={e => setUserId(e.target.value)}
          style={{ marginLeft: 10, padding: 5 }}
        >
          {userOptions.map(user => (
            <option key={user.value} value={user.value}>
              {user.label}
            </option>
          ))}
        </select>
      </label>
      <hr />
      <UserList /> {/* you can remove this if not needed from the ui because you can have user selection in options */}
      <hr />
      <EventTrigger userOptions={userOptions} />
      <hr />
      <MarkReadButton userId={userId} />
      <NotificationList userId={userId} />
    </div>
  );
}

export default App;