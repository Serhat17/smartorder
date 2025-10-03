const { createServer } = require('http');
const { Server } = require('socket.io');
const Client = require('socket.io-client');

describe('Notification Service', () => {
  let io, serverSocket, clientSocket;

  beforeAll((done) => {
    const httpServer = createServer();
    io = new Server(httpServer);
    httpServer.listen(() => {
      const port = httpServer.address().port;
      clientSocket = new Client(`http://localhost:${port}`);
      io.on('connection', (socket) => {
        serverSocket = socket;
      });
      clientSocket.on('connect', done);
    });
  });

  afterAll(() => {
    io.close();
    clientSocket.close();
  });

  test('should register client with role', (done) => {
    clientSocket.emit('register', { role: 'WAITER', userId: 1 });
    clientSocket.on('registered', (data) => {
      expect(data.success).toBe(true);
      expect(data.message).toContain('WAITER');
      done();
    });
  });

  test('should respond to ping', (done) => {
    clientSocket.emit('ping');
    clientSocket.on('pong', (data) => {
      expect(data.timestamp).toBeDefined();
      done();
    });
  });
});
