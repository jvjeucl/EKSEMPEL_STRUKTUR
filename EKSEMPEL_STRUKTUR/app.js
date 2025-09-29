// app.js (eller server.js)
const express = require('express');
const app = express();

// ===================================
// 1. IMPORT ROUTES
// ===================================
const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');
const authRoutes = require('./routes/authRoutes');





app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Custom logger - logger alle requests
app.use(logger);

// CORS (hvis nødvendigt)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});

// ===================================
// 4. ROOT ENDPOINT (Velkommen side)
// ===================================
app.get('/', (req, res) => {
  res.json({
    message: 'TODO API - MVC Architecture med Middleware',
    version: '2.0.0',
    endpoints: {
      auth: {
        login: 'POST /api/auth/login',
        register: 'POST /api/auth/register'
      },
      users: {
        getAll: 'GET /api/users',
        getById: 'GET /api/users/:id',
        create: 'POST /api/users (requires auth)',
        update: 'PUT /api/users/:id (requires auth)',
        delete: 'DELETE /api/users/:id (requires admin)'
      },
      posts: {
        getAll: 'GET /api/posts',
        getById: 'GET /api/posts/:id',
        create: 'POST /api/posts (requires auth)',
        getComments: 'GET /api/posts/:id/comments',
        addComment: 'POST /api/posts/:id/comments (requires auth)'
      }
    },
    documentation: 'https://api-docs.example.com'
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// ===================================
// 5. MOUNT ROUTES (Med prefix)
// ===================================

// User routes - Nogle kræver auth
app.use('/api/users', userRoutes);

// Post routes - Nogle kræver auth
app.use('/api/posts', postRoutes);

// ===================================
// 6. 404 HANDLER (Route ikke fundet)
// Skal være EFTER alle routes
// ===================================
app.use(notFound);

// ===================================
// 7. ERROR HANDLER (Global fejlhåndtering)
// Skal være ABSOLUT SIDST
// ===================================
app.use(errorHandler);

// ===================================
// 8. START SERVER
// ===================================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('=================================');
  console.log(`✓ Server kører på http://localhost:${PORT}`);
  console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log('=================================');
  console.log('📋 Tilgængelige endpoints:');
  console.log('   GET  /                    - API info');
  console.log('   GET  /health              - Health check');
  console.log('   POST /api/auth/login      - Login');
  console.log('   GET  /api/users           - Get all users');
  console.log('   POST /api/users           - Create user (auth)');
  console.log('   GET  /api/posts           - Get all posts');
  console.log('=================================');
});