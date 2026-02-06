const polka = require('polka');

polka()
    .get('/sample', (req, res) => {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Hello World!' }));
    })
    .listen(8080, '0.0.0.0', () => {
        console.log('Polka server listening on http://0.0.0.0:8080');
    });
