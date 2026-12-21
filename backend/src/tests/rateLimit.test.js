const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const express = require('express');
const { rateLimit } = require('express-rate-limit');

// Reproduit la production : nginx → socket local → Express.
const source = fs.readFileSync(path.join(__dirname, '../server.js'), 'utf8');
const trustProxy = Number(source.match(/app\.set\('trust proxy', (\d+)\)/)?.[1]);

describe('Quota de requêtes derrière le proxy', () => {
    it('compte chaque visiteur séparément, même avec un en-tête falsifié', async () => {
        const app = express();
        app.set('trust proxy', trustProxy);
        app.use(rateLimit({ windowMs: 60000, max: 1 }));
        app.get('/', (req, res) => res.send(req.ip));

        const name = `mia-rl-${process.pid}`;
        const socketPath = process.platform === 'win32' ? `\\\\.\\pipe\\${name}` : path.join(os.tmpdir(), `${name}.sock`);
        const server = app.listen(socketPath);
        await new Promise(resolve => server.once('listening', resolve));
        const status = (forwarded) => new Promise((resolve, reject) => {
            http.get({ socketPath, path: '/', agent: false, headers: { 'X-Forwarded-For': forwarded } }, (res) => {
                res.resume();
                res.on('end', () => resolve(res.statusCode));
            }).on('error', reject);
        });

        try {
            assert.equal(await status('1.1.1.1'), 200);
            assert.equal(await status('2.2.2.2'), 200);
            assert.equal(await status('1.1.1.1'), 429);
            assert.equal(await status('9.9.9.9, 1.1.1.1'), 429);
        } finally {
            server.close();
        }
    });
});
