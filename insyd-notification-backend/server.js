const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');

const Notification = require('./models/Notification');
const Event = require('./models/Event');
const User = require('./models/User');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000", // Your React app URL
    methods: ["GET", "POST"]
  }
});

app.use(bodyParser.json());
app.use(cors());

// ✅ MongoDB connection
const uri = 'mongodb+srv://shubhamupadhyay7976:7pa6jtg-3DS2Di_@cluster0.aoqhdue.mongodb.net/insyd?retryWrites=true&w=majority&appName=Cluster0';
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("✅ Connected to MongoDB Atlas");
    initializeUsers(); 
  })
  .catch(err => console.error("❌ MongoDB connection error:", err));

// In-memory event queue
let eventQueue = [];
let connectedUsers = {}; // Track connected socket users

/* ------------------ WEBSOCKET CONNECTION ------------------ */
io.on('connection', (socket) => {
  console.log('👤 User connected:', socket.id);
  
  // User joins their room for notifications
  socket.on('join', (userId) => {
    socket.join(`user_${userId}`);
    connectedUsers[userId] = socket.id;
    console.log(`👤 User ${userId} joined room user_${userId}`);
  });

  socket.on('disconnect', () => {
    console.log('👤 User disconnected:', socket.id);
    // Remove from connectedUsers
    for (let userId in connectedUsers) {
      if (connectedUsers[userId] === socket.id) {
        delete connectedUsers[userId];
        break;
      }
    }
  });
});

/* ------------------ INITIALIZE DEFAULT USERS ------------------ */
/*------------ You can have 100 DAU/users i just take 30 users */
async function initializeUsers() {
  const defaultUsers = [
    { userId: 'u1', username: 'Alice', email: 'alice@insyd.com' },
    { userId: 'u2', username: 'Bob', email: 'bob@insyd.com' },
    { userId: 'u3', username: 'Charlie', email: 'charlie@insyd.com' },
    { userId: 'u4', username: 'David', email: 'david@insyd.com' },
    { userId: 'u5', username: 'Eve', email: 'eve@insyd.com' },

    { userId: 'u6', username: 'Frank', email: 'frank@insyd.com' },
    { userId: 'u7', username: 'Grace', email: 'grace@insyd.com' },
    { userId: 'u8', username: 'Henry', email: 'henry@insyd.com' },
    { userId: 'u9', username: 'Ivy', email: 'ivy@insyd.com' },
    { userId: 'u10', username: 'Jack', email: 'jack@insyd.com' },
    { userId: 'u11', username: 'Kelly', email: 'kelly@insyd.com' },
    { userId: 'u12', username: 'Leo', email: 'leo@insyd.com' },
    { userId: 'u13', username: 'Mia', email: 'mia@insyd.com' },
    { userId: 'u14', username: 'Noah', email: 'noah@insyd.com' },
    { userId: 'u15', username: 'Olivia', email: 'olivia@insyd.com' },
    { userId: 'u16', username: 'Paul', email: 'paul@insyd.com' },
    { userId: 'u17', username: 'Quinn', email: 'quinn@insyd.com' },
    { userId: 'u18', username: 'Ruby', email: 'ruby@insyd.com' },
    { userId: 'u19', username: 'Sam', email: 'sam@insyd.com' },
    { userId: 'u20', username: 'Tina', email: 'tina@insyd.com' },
    { userId: 'u21', username: 'Uma', email: 'uma@insyd.com' },
    { userId: 'u22', username: 'Victor', email: 'victor@insyd.com' },
    { userId: 'u23', username: 'Wendy', email: 'wendy@insyd.com' },
    { userId: 'u24', username: 'Xavier', email: 'xavier@insyd.com' },
    { userId: 'u25', username: 'Yara', email: 'yara@insyd.com' },
    { userId: 'u26', username: 'Zoe', email: 'zoe@insyd.com' },
    { userId: 'u27', username: 'Adam', email: 'adam@insyd.com' },
    { userId: 'u28', username: 'Bella', email: 'bella@insyd.com' },
    { userId: 'u29', username: 'Chris', email: 'chris@insyd.com' },
    { userId: 'u30', username: 'Diana', email: 'diana@insyd.com' },
    { userId: 'u31', username: 'Ethan', email: 'ethan@insyd.com' },
    { userId: 'u32', username: 'Fiona', email: 'fiona@insyd.com' },
    { userId: 'u33', username: 'George', email: 'george@insyd.com' },
    { userId: 'u34', username: 'Hannah', email: 'hannah@insyd.com' },
    { userId: 'u35', username: 'Ian', email: 'ian@insyd.com' }
  ];

  for (const userData of defaultUsers) {
    try {
      await User.findOneAndUpdate(
        { userId: userData.userId },
        userData,
        { upsert: true, new: true }
      );
    } catch (err) {
      console.error(`Error initializing user ${userData.userId}:`, err.message);
    }
  }
  console.log('✅ Default users initialized');
}

/* ------------------ USER ROUTES ------------------ */

// Create a user
app.post('/api/users', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all users
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find().sort({ userId: 1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------ EVENT ROUTES ------------------ */

// Trigger event (main endpoint for frontend)
app.post('/api/events/trigger', async (req, res) => {
  try {
    const { sourceUserId, targetUserId, type } = req.body;
    
    // Validate users exist
    const sourceUser = await User.findOne({ userId: sourceUserId });
    const targetUser = await User.findOne({ userId: targetUserId });
    
    if (!sourceUser || !targetUser) {
      return res.status(400).json({ error: 'Invalid user IDs' });
    }

    const event = new Event({
      type,
      sourceUserId,
      targetUserId,
      timestamp: new Date()
    });
    
    await event.save();
    eventQueue.push(event);
    
    console.log(`🎯 Event triggered: ${sourceUser.username} ${type} -> ${targetUser.username}`);
    
    res.status(201).json({
      success: true,
      event,
      message: `${type} event triggered successfully`
    });
  } catch (err) {
    console.error('❌ Error triggering event:', err);
    res.status(500).json({ error: err.message });
  }
});

// Create an event (legacy endpoint)
app.post('/api/events', async (req, res) => {
  try {
    const event = new Event({ ...req.body, timestamp: new Date() });
    await event.save();
    eventQueue.push(event);
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------ NOTIFICATION WORKER ------------------ */
setInterval(async () => {
  while (eventQueue.length) {
    const event = eventQueue.shift();
    try {
      const sourceUser = await User.findOne({ userId: event.sourceUserId });
      
      let notificationContent;
      switch (event.type) {
        case 'like':
          notificationContent = `${sourceUser?.username || event.sourceUserId} liked your post.`;
          break;
        case 'follow':
          notificationContent = `${sourceUser?.username || event.sourceUserId} started following you.`;
          break;
        case 'comment':
          notificationContent = `${sourceUser?.username || event.sourceUserId} commented on your post.`;
          break;
        default:
          notificationContent = `${sourceUser?.username || event.sourceUserId} interacted with your content.`;
      }

      const notification = new Notification({
        userId: event.targetUserId,
        type: event.type,
        content: notificationContent,
        status: 'unread',
        timestamp: new Date(),
      });

      await notification.save();

      // 🚀 REAL-TIME: Send notification via WebSocket
      io.to(`user_${event.targetUserId}`).emit('notification', {
        id: notification._id,
        type: notification.type,
        content: notification.content,
        timestamp: notification.timestamp,
        status: notification.status
      });

      console.log(`🔔 Notification sent to ${event.targetUserId}: ${notificationContent}`);
      
    } catch (err) {
      console.error("❌ Error processing event:", err);
    }
  }
}, 1000);

/* ------------------ NOTIFICATION ROUTES ------------------ */

// Get notifications for a user
app.get('/api/notifications/:userId', async (req, res) => {
  try {
    const { limit = 20, skip = 0 } = req.query;
    const notifications = await Notification.find({ userId: req.params.userId })
      .sort({ timestamp: -1 })
      .skip(Number(skip))
      .limit(Number(limit));

    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Manual create notification (testing)
app.post('/api/notifications', async (req, res) => {
  try {
    const notification = new Notification({ ...req.body, timestamp: new Date() });
    await notification.save();
    res.status(201).json(notification);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Mark all notifications as read
app.patch('/api/notifications/read-all', async (req, res) => {
  try {
    const { userId } = req.body;
    const result = await Notification.updateMany(
      { userId, status: 'unread' },
      { $set: { status: 'read' } }
    );
    
    res.json({ 
      success: true,
      message: `✅ ${result.modifiedCount} notifications marked as read`,
      modifiedCount: result.modifiedCount
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Mark single notification as read
app.patch('/api/notifications/:notificationId/read', async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.notificationId,
      { status: 'read' },
      { new: true }
    );
    
    if (!notification) {
      return res.status(404).json({ error: 'Notification not found' });
    }
    
    res.json({ success: true, notification });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------ HEALTHCHECK ------------------ */
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok',
    timestamp: new Date(),
    connectedUsers: Object.keys(connectedUsers).length,
    queueSize: eventQueue.length
  });
});

// Start server with WebSocket support
const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`🔌 WebSocket server is ready for connections`);
});
