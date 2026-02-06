const cluster = require('cluster');
const os = require('os');

const numCPUs = os.cpus().length;

if (cluster.isPrimary) {
    console.log(`Primary ${process.pid} is running`);
    console.log(`Starting ${numCPUs} workers...`);

    for (let i = 0; i < numCPUs; i++) {
        cluster.fork();
    }

    cluster.on('exit', (worker, code, signal) => {
        console.log(`Worker ${worker.process.pid} died. Restarting...`);
        cluster.fork();
    });
} else {
    const express = require('express');
    const app = express();

    app.get('/sample', (req, res) => {
        res.json({ message: 'Hello World!' });
    });

    app.listen(8080, '0.0.0.0', () => {
        console.log(`Worker ${process.pid} listening on http://0.0.0.0:8080`);
    });
}
