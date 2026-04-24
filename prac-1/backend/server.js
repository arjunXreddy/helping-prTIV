const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
let { products } = require('./data');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Simulate intentional network delay to help practice useEffect loading states
const delay = (ms = 800) => new Promise((resolve) => setTimeout(resolve, ms));

// Store cart and user state in-memory (to practice Context API)
let cart = [];
let userProfile = null;

// ==========================================
// AUTHENTICATION ROUTES (Context API)
// ==========================================

// Login endpoint
app.post('/api/login', async (req, res) => {
  await delay(1000);
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }
  
  userProfile = {
    id: 'user_' + Math.random().toString(36).substr(2, 9),
    username,
    role: 'customer',
    token: 'mock_jwt_token_12345',
  };
  
  res.json({ message: 'Login successful', user: userProfile });
});

app.get('/api/profile', async (req, res) => {
  await delay(500);
  if (!userProfile) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  res.json(userProfile);
});

app.post('/api/logout', async (req, res) => {
  await delay();
  userProfile = null;
  res.json({ message: 'Logged out successfully' });
});

// ==========================================
// PRODUCTS ROUTES (useEffect, useMemo, Routing)
// ==========================================

app.get('/api/products', async (req, res) => {
  await delay(1200); // Emulate slow DB
  const { category, search } = req.query;
  
  let result = [...products];

  if (category) {
    result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  }

  res.json(result);
});

app.get('/api/products/:id', async (req, res) => {
  await delay();
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

// ==========================================
// CART ROUTES (useCallback, useState, Context)
// ==========================================

app.get('/api/cart', async (req, res) => {
  await delay(400);
  res.json(cart);
});

app.post('/api/cart', async (req, res) => {
  await delay();
  const { productId, quantity = 1 } = req.body;
  
  const product = products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const existingItem = cart.find(item => item.productId === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: 'cart_' + Math.random().toString(36).substr(2, 9),
      productId,
      name: product.name,
      price: product.price,
      quantity,
    });
  }

  res.status(201).json(cart);
});

app.delete('/api/cart/:cartItemId', async (req, res) => {
  await delay();
  cart = cart.filter(item => item.id !== req.params.cartItemId);
  res.json(cart);
});


app.listen(PORT, () => {
  console.log(`✅ Backend Server running at http://localhost:${PORT}`);
  console.log(`-----------------------------------------------------`);
  console.log(`Routes available for your React Exam Practice:`);
  console.log(`- GET    /api/products      (useEffect, useMemo, Filters)`);
  console.log(`- GET    /api/products/:id  (Routing, useEffect)`);
  console.log(`- POST   /api/login         (Context API for Session)`);
  console.log(`- GET    /api/profile       (Context API)`);
  console.log(`- POST   /api/logout        (Context API)`);
  console.log(`- GET    /api/cart          (useContext, Shopping Cart)`);
  console.log(`- POST   /api/cart          (useCallback, useState)`);
  console.log(`- DELETE /api/cart/:id      (useCallback, useState)`);
});
