const express = require('express');

const app = express();

app.get('/sample', (req, res) => {
    res.json({ message: 'Hello World!' });
});

app.listen(8080, '0.0.0.0', () => {
    console.log('Express server listening on http://0.0.0.0:8080');
});
