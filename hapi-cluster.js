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
    const Hapi = require('@hapi/hapi');

    const init = async () => {
        const server = Hapi.server({
            port: 8080,
            host: '0.0.0.0'
        });

        server.route({
            method: 'GET',
            path: '/sample',
            handler: (request, h) => {
                return { message: 'Hello World!' };
            }
        });

        await server.start();
        console.log(`Worker ${process.pid} listening on http://0.0.0.0:8080`);
    };

    init();
}
