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
    const Fastify = require('fastify');
    const fastify = Fastify({ logger: false });

    fastify.get('/sample', async (request, reply) => {
        return { message: 'Hello World!' };
    });

    const start = async () => {
        try {
            await fastify.listen({ port: 8080, host: '0.0.0.0' });
            console.log(`Worker ${process.pid} listening on http://0.0.0.0:8080`);
        } catch (err) {
            console.error(err);
            process.exit(1);
        }
    };

    start();
}
