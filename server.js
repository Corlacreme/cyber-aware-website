const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');

// Determine if the app is running in production or development
const dev = process.env.NODE_ENV !== 'production';
const port = process.env.PORT || 3000;

// Create the Next.js app instance
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => {
    // Parse the request URL to get the pathname and query
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  }).listen(port, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://localhost:${port}`);
  });
});
