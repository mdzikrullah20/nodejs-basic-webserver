const express = require('express');
const app = express();
const port = 3000;

// Home page
app.get('/', (req, res) => {
  res.send('Hello user, welcome to my website!');
});

// Twitter page
app.get('/twitter', (req, res) => {
  res.send('Welcome to Twitter! We’re happy to see you here. Feel free to explore, join conversations, or follow amazing people. Let me know if you’d like help getting started!');
});

// Login page
app.get('/login', (req, res) => {
  res.send('Login successful! Welcome back, user');
});

// About page
app.get('/about', (req, res) => {
  res.send('This website is built using Node.js and Express to help users learn and explore web development.');
});

// Contact page
app.get('/contact', (req, res) => {
  res.send('📞 Contact us at support@example.com or call +123-456-7890');
});

// Dynamic user profile
app.get('/profile/:username', (req, res) => {
  const username = req.params.username;
  res.send(`👤 Welcome to ${username}'s profile page.`);
});

// Logout page
app.get('/logout', (req, res) => {
  res.send('🚪 You have been logged out successfully. See you again soon!');
});

// Help page
app.get('/help', (req, res) => {
  res.send('Need help? Visit the documentation or contact support.');
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
