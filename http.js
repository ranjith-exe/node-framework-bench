const http = require('http');

const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/sample') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Hello World!' }));
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not Found' }));
    }
});

server.listen(8080, '0.0.0.0', () => {
    console.log('Vanilla HTTP server listening on http://0.0.0.0:8080');
});
