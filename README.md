# Lab 1: Basic Express.js Server

A simple Express.js server for The Daily Grind coffee shop website.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
node server.js
```

3. Visit the website:
- Homepage: `http://localhost:3000/`
- Contact page: `http://localhost:3000/contact`

## Features

- Homepage with coffee shop information
- Contact page with business details and hours
- Basic routing with Express.js
- Static HTML file serving

## Reflection Questions

### 1. What is the difference between `res.send()` and `res.sendFile()`? When would you use one over the other?

`res.send()` is used to send data directly to the client - this could be a string, JSON object, or even HTML code written as a string. It's flexible and automatically sets the correct Content-Type header based on what you're sending.

`res.sendFile()` is specifically designed to send an entire file from the server's filesystem to the client. It requires an absolute file path and is the best choice when you have pre-built HTML files or other static assets.

I would use `res.send()` when I need to send dynamic content (like JSON data from a database or a simple string message), and `res.sendFile()` when I have static HTML files that I want to serve, like in this coffee shop website where we have complete HTML pages already created.

### 2. Why is the `path` module necessary when serving files? What could go wrong if you just used a relative path like `'public/index.html'`?

The `path` module is necessary because it handles file paths in a way that works across different operating systems. Windows uses backslashes (`\`) for paths while Mac and Linux use forward slashes (`/`). The `path.join()` method automatically uses the correct separator for whatever system the code is running on.

If I just used a relative path like `'public/index.html'`, several things could go wrong:
- The path might be interpreted relative to where Node.js was started from, not where the server.js file is located
- On Windows systems, the forward slashes might cause issues
- If someone runs the server from a different directory, the relative path would break

Using `path.join(__dirname, 'public', 'index.html')` ensures the path always points to the correct location because `__dirname` gives us the absolute path to the directory containing server.js.

### 3. How would you add a third page (e.g., a menu page) to this server? What steps would you take?

To add a menu page, I would:

1. Create a new HTML file called `menu.html` in the `public` folder with the menu content
2. Add a new route handler in `server.js`:
   ```javascript
   app.get('/menu', (req, res) => {
     res.sendFile(path.join(__dirname, 'public', 'menu.html'));
   });
   ```
3. Update the navigation links in all existing HTML files (index.html and contact.html) to include a link to the menu page
4. Test by visiting `http://localhost:3000/menu` to make sure it works

The pattern is consistent - each page needs its own HTML file and its own route handler that uses `res.sendFile()` to serve that file.
