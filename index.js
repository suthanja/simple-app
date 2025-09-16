// index.js
const http = require('http');
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.end('Hello from Docker + Jenkins on AWS EC2!');
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
