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
    const Koa = require('koa');
    const app = new Koa();

    app.use(async (ctx) => {
        if (ctx.method === 'GET' && ctx.path === '/sample') {
            ctx.body = { message: 'Hello World!' };
        } else {
            ctx.status = 404;
            ctx.body = { error: 'Not Found' };
        }
    });

    app.listen(8080, '0.0.0.0', () => {
        console.log(`Worker ${process.pid} listening on http://0.0.0.0:8080`);
    });
}
