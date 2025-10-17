const express = require('express');
const cors = require('cors');
const os = require('os');
const http = require('http');
const productRoutes = require('./routes/products');

const app = express();
const port = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Custom middleware for logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/products', productRoutes);

// Start server
const server = http.createServer(app);

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
  console.log('OS Platform:', os.platform());
  console.log('CPU Cores:', os.cpus().length);
});
