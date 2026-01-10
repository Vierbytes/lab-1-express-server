// Import Express to create the web server
const express = require('express');

// Import the path module to work with file paths reliably
// This is a built-in Node.js module, so we don't need to install it
const path = require('path');

// Create an Express application instance
// This is the foundation of our web server
const app = express();

// Define the port number where the server will listen
// We're using port 3000, which is a common choice for development
const PORT = 3000;

// Route handler for the homepage
// When someone visits http://localhost:3000/, they'll see index.html
app.get('/', (req, res) => {
  // path.join combines directory paths in a way that works across different operating systems
  // __dirname is the current directory where this server.js file is located
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Route handler for the contact page
// When someone visits http://localhost:3000/contact, they'll see contact.html
app.get('/contact', (req, res) => {
  // Again using path.join to create a reliable file path
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// Start the server and listen on the specified port
// The callback function runs once the server successfully starts
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
