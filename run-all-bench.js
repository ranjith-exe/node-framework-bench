const { spawn, exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const OUTPUT_FILE = path.join(__dirname, 'all-bench.txt');
const STARTUP_DELAY = 3000; // Wait for server to start
const COOLDOWN_DELAY = 2000; // Cooldown between tests

// Framework configurations
const frameworks = [
    // Single-threaded versions
    { name: 'HTTP (Single Thread)', script: 'http.js', type: 'single' },
    { name: 'Express (Single Thread)', script: 'express.js', type: 'single' },
    { name: 'Fastify (Single Thread)', script: 'fastify.js', type: 'single' },
    { name: 'Koa (Single Thread)', script: 'koa.js', type: 'single' },
    { name: 'Hapi (Single Thread)', script: 'hapi.js', type: 'single' },
    { name: 'Polka (Single Thread)', script: 'polka.js', type: 'single' },
    // Clustered versions
    { name: 'HTTP (Clustered)', script: 'http-cluster.js', type: 'cluster' },
    { name: 'Express (Clustered)', script: 'express-cluster.js', type: 'cluster' },
    { name: 'Fastify (Clustered)', script: 'fastify-cluster.js', type: 'cluster' },
    { name: 'Koa (Clustered)', script: 'koa-cluster.js', type: 'cluster' },
    { name: 'Hapi (Clustered)', script: 'hapi-cluster.js', type: 'cluster' },
    { name: 'Polka (Clustered)', script: 'polka-cluster.js', type: 'cluster' },
];

// Benchmark configurations
const benchmarks = [
    { name: 'bench', cmd: 'autocannon -c 100 -d 10 http://localhost:8080/sample' },
    { name: 'warm', cmd: 'autocannon -c 100 -d 5 -W [-c 1 -d 2] http://localhost:8080/sample' },
    { name: 'heavy', cmd: 'autocannon -c 500 -d 30 http://localhost:8080/sample' },
    { name: 'max', cmd: 'autocannon -c 500 -d 30 -w 6 http://localhost:8080/sample' },
];

function log(message) {
    const timestamp = new Date().toISOString();
    const line = `[${timestamp}] ${message}\n`;
    console.log(message);
    fs.appendFileSync(OUTPUT_FILE, line);
}

function appendResult(result) {
    fs.appendFileSync(OUTPUT_FILE, result + '\n');
    console.log(result);
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function startServer(script) {
    return new Promise((resolve, reject) => {
        const server = spawn('node', [script], {
            cwd: __dirname,
            stdio: ['ignore', 'pipe', 'pipe']
        });

        let started = false;

        server.stdout.on('data', (data) => {
            const output = data.toString();
            console.log(output.trim());
            if (output.includes('listening') && !started) {
                started = true;
                setTimeout(() => resolve(server), 1000);
            }
        });

        server.stderr.on('data', (data) => {
            console.error(data.toString().trim());
        });

        server.on('error', reject);

        // Fallback timeout
        setTimeout(() => {
            if (!started) {
                started = true;
                resolve(server);
            }
        }, STARTUP_DELAY);
    });
}

function stopServer(server) {
    return new Promise((resolve) => {
        if (process.platform === 'win32') {
            exec(`taskkill /pid ${server.pid} /T /F`, () => {
                setTimeout(resolve, 1000);
            });
        } else {
            server.kill('SIGTERM');
            setTimeout(resolve, 1000);
        }
    });
}

function runBenchmark(cmd) {
    return new Promise((resolve, reject) => {
        exec(cmd, { cwd: __dirname, maxBuffer: 10 * 1024 * 1024 }, (error, stdout, stderr) => {
            if (error && !stdout) {
                reject(error);
                return;
            }
            resolve(stdout || stderr);
        });
    });
}

async function main() {
    // Clear/create output file
    fs.writeFileSync(OUTPUT_FILE, '');

    log('='.repeat(80));
    log('NODE.JS FRAMEWORK BENCHMARK RESULTS');
    log(`Date: ${new Date().toISOString()}`);
    log(`Platform: ${process.platform} ${process.arch}`);
    log(`Node.js: ${process.version}`);
    log(`CPUs: ${require('os').cpus().length} cores`);
    log('='.repeat(80));
    log('');

    for (const framework of frameworks) {
        log('');
        log('#'.repeat(80));
        log(`# FRAMEWORK: ${framework.name}`);
        log('#'.repeat(80));
        log('');

        let server;
        try {
            log(`Starting ${framework.script}...`);
            server = await startServer(framework.script);
            await sleep(STARTUP_DELAY);

            for (const bench of benchmarks) {
                log('');
                log('-'.repeat(60));
                log(`Benchmark: ${bench.name.toUpperCase()}`);
                log('-'.repeat(60));

                try {
                    const result = await runBenchmark(bench.cmd);
                    appendResult(result);
                } catch (err) {
                    log(`ERROR: ${err.message}`);
                }

                await sleep(COOLDOWN_DELAY);
            }
        } catch (err) {
            log(`ERROR starting server: ${err.message}`);
        } finally {
            if (server) {
                log(`Stopping ${framework.script}...`);
                await stopServer(server);
                await sleep(COOLDOWN_DELAY);
            }
        }
    }

    log('');
    log('='.repeat(80));
    log('BENCHMARK COMPLETE');
    log('='.repeat(80));
    console.log(`\nResults saved to: ${OUTPUT_FILE}`);
}

main().catch(console.error);
