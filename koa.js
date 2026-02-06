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
    console.log('Koa server listening on http://0.0.0.0:8080');
});
