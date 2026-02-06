const Fastify = require('fastify');

const fastify = Fastify({ logger: false });

fastify.get('/sample', async (request, reply) => {
    return { message: 'Hello World!' };
});

const start = async () => {
    try {   
        await fastify.listen({ port: 8080, host: '0.0.0.0' });
        console.log('Fastify server listening on http://0.0.0.0:8080');
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

start();
