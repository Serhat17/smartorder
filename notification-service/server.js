const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

// Configure CORS
app.use(cors());
app.use(express.json());

// Socket.IO configuration
const io = socketIo(server, {
  cors: {
    origin: ['http://localhost:4200', 'http://localhost:8080'],
    methods: ['GET', 'POST'],
    credentials: true
  }
});

// Store connected clients by role
const connectedClients = {
  CUSTOMER: new Map(),
  WAITER: new Map(),
  KITCHEN: new Map()
};

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log(`New client connected: ${socket.id}`);
  
  // Client registers with role and optional table/order ID
  socket.on('register', (data) => {
    const { role, tableId, orderId, userId } = data;
    
    socket.role = role;
    socket.tableId = tableId;
    socket.orderId = orderId;
    socket.userId = userId;
    
    // Add to appropriate role group
    if (connectedClients[role]) {
      connectedClients[role].set(socket.id, socket);
      console.log(`Client ${socket.id} registered as ${role}`);
      
      // Join role-specific room
      socket.join(role);
      
      // If customer, also join table-specific room
      if (role === 'CUSTOMER' && tableId) {
        socket.join(`table-${tableId}`);
      }
    }
    
    socket.emit('registered', { 
      success: true, 
      message: `Registered as ${role}`,
      socketId: socket.id
    });
  });
  
  // Handle disconnection
  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
    
    // Remove from all role groups
    Object.keys(connectedClients).forEach(role => {
      connectedClients[role].delete(socket.id);
    });
  });
  
  // Test event
  socket.on('ping', () => {
    socket.emit('pong', { timestamp: new Date().toISOString() });
  });
});

// REST endpoint to send notifications
app.post('/notify', (req, res) => {
  const { orderId, message, target, tableId } = req.body;
  
  console.log(`Notification received: ${message} for ${target}`);
  
  const notification = {
    orderId,
    message,
    timestamp: new Date().toISOString()
  };
  
  // Send to specific target group
  if (target === 'CUSTOMER' && tableId) {
    // Send to specific table
    io.to(`table-${tableId}`).emit('order-update', notification);
  } else if (target) {
    // Send to all clients of a specific role
    io.to(target).emit('order-update', notification);
  } else {
    // Broadcast to all
    io.emit('order-update', notification);
  }
  
  res.json({ 
    success: true, 
    message: 'Notification sent',
    recipients: target || 'all'
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok',
    connections: {
      CUSTOMER: connectedClients.CUSTOMER.size,
      WAITER: connectedClients.WAITER.size,
      KITCHEN: connectedClients.KITCHEN.size
    }
  });
});

// Get connection stats
app.get('/stats', (req, res) => {
  res.json({
    totalConnections: io.engine.clientsCount,
    byRole: {
      CUSTOMER: connectedClients.CUSTOMER.size,
      WAITER: connectedClients.WAITER.size,
      KITCHEN: connectedClients.KITCHEN.size
    }
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`🚀 Notification service running on port ${PORT}`);
  console.log(`WebSocket endpoint: ws://localhost:${PORT}`);
});

module.exports = { app, server, io };
