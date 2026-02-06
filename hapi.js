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
    console.log('Hapi server listening on http://0.0.0.0:8080');
};

init().catch(console.error);
