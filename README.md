# 🚀 Node.js HTTP Framework Benchmark

> **Compare performance of Node.js HTTP frameworks: Express, Fastify, Koa, Hapi, Polka, and vanilla HTTP**

[![Node.js](https://img.shields.io/badge/Node.js-22.x-green.svg)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

Automated benchmarking suite to test and compare the performance of popular Node.js HTTP frameworks on your own hardware. Run a single command and get comprehensive results!

## 📊 Quick Results (Ryzen 5 8600G, 12 threads)

| Framework | Single Thread | Clustered | Peak (req/s) |
|-----------|---------------|-----------|--------------|
| **Fastify** ⚡ | 57,267 | 32,060 | **57,267** |
| Vanilla HTTP | 33,012 | 46,857 | **127,396** |
| Koa | 46,221 | 22,396 | 46,633 |
| Polka | 35,732 | 24,928 | 41,110 |
| Hapi | 19,881 | 16,591 | 21,316 |
| Express | 11,352 | 11,339 | 11,352 |

> **Winner:** Fastify for frameworks, Vanilla HTTP (clustered) for raw performance

## 🏃 Quick Start

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/nodejs-http-framework-benchmark.git
cd nodejs-http-framework-benchmark

# Install dependencies
npm install

# Run full benchmark (takes ~45 mins)
npm run bench:all
```

## 📋 Available Commands

### Run Individual Servers

```bash
npm run http          # Vanilla HTTP (single thread, with --watch)
npm run express       # Express.js
npm run fastify       # Fastify
npm run koa           # Koa
npm run hapi          # Hapi
npm run polka         # Polka

# Clustered versions (multi-core)
npm run http:cluster
npm run express:cluster
npm run fastify:cluster
npm run koa:cluster
npm run hapi:cluster
npm run polka:cluster
```

### Run Benchmarks

```bash
# Individual benchmarks (requires a server running)
npm run bench         # Light: 100 connections, 10s
npm run bench:warm    # With warmup phase
npm run bench:heavy   # Heavy: 500 connections, 30s
npm run bench:max     # Max: 500 connections, 30s, 6 worker threads

# Full automated benchmark
npm run bench:all     # Tests ALL frameworks with ALL benchmark types
```

## 🧪 Benchmark Types

| Benchmark | Connections | Duration | Workers | Use Case |
|-----------|-------------|----------|---------|----------|
| `bench` | 100 | 10s | 1 | Quick sanity check |
| `bench:warm` | 100 | 5s | 1 | With JIT warmup |
| `bench:heavy` | 500 | 30s | 1 | Sustained load |
| `bench:max` | 500 | 30s | 6 | Maximum throughput |

## 📁 Project Structure

```
├── http.js              # Vanilla HTTP server
├── express.js           # Express server
├── fastify.js           # Fastify server
├── koa.js               # Koa server
├── hapi.js              # Hapi server
├── polka.js             # Polka server
├── *-cluster.js         # Clustered versions (multi-core)
├── run-all-bench.js     # Benchmark orchestration script
├── all-bench.txt        # Results output file
└── package.json
```

## 🔧 How It Works

1. **Single-threaded servers** run on a single CPU core
2. **Clustered servers** fork workers for each CPU core using Node.js `cluster` module
3. **Benchmarks** use [autocannon](https://github.com/mcollina/autocannon) to generate HTTP load
4. **Results** are saved to `all-bench.txt` with timestamps

## 💡 Key Insights

### Why Fastify Wins (Single Thread)
- Zero overhead routing with [find-my-way](https://github.com/delvedor/find-my-way)
- Schema-based validation and serialization
- Highly optimized request/response handling

### Why Clustered HTTP Wins (Multi-threaded)
- No framework overhead at all
- Direct TCP socket handling
- Perfect horizontal scaling across cores

### Express Performance
Express is ~5x slower than Fastify due to:
- Middleware chaining overhead
- Regular expression-based routing
- Legacy compatibility layers

## 🖥️ System Requirements

- **Node.js** 18.11.0+ (for `--watch` support) or Node.js 22+ recommended
- **npm** 8+
- Multi-core CPU for cluster benchmarks

## 🤝 Contributing

1. Fork the repository
2. Run benchmarks on your hardware
3. Open a PR with your results!

Add your results to the community benchmarks by creating an issue with:
- CPU model
- Node.js version
- OS
- Results summary

## 📜 License

MIT © 2024

---

⭐ **Star this repo** if you found it useful!

🔗 **Share** your benchmark results in the Issues!
