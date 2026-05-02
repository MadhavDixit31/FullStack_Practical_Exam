const http = require('http');
const fs = require('fs');
const os = require('os');
const url = require('url');

const PORT = 3000;
const LOG_FILE = 'visitors.log';
const BACKUP_FILE = 'backup.log';

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;

    // Route: GET /updateUser
    if (req.method === 'GET' && path === '/updateUser') {
        const timestamp = new Date().toISOString() + '\n';

        fs.appendFile(LOG_FILE, timestamp, (err) => {
            if (err) {
                res.writeHead(500);
                return res.end('Error writing log');
            }
            res.end('Visitor added');
        });
    }

    // Route: GET /saveLog
    else if (req.method === 'GET' && path === '/saveLog') {
        fs.readFile(LOG_FILE, 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end('Error reading log');
            }
            res.end(data);
        });
    }

    // Route: POST /backup
    else if (req.method === 'POST' && path === '/backup') {
        fs.copyFile(LOG_FILE, BACKUP_FILE, (err) => {
            if (err) {
                res.writeHead(500);
                return res.end('Error creating backup');
            }
            res.end('Backup created');
        });
    }

    // Route: GET /clearLog
    else if (req.method === 'GET' && path === '/clearLog') {
        fs.writeFile(LOG_FILE, '', (err) => {
            if (err) {
                res.writeHead(500);
                return res.end('Error clearing log');
            }
            res.end('Log cleared');
        });
    }

    // Route: GET /serverInfo
    else if (req.method === 'GET' && path === '/serverInfo') {
        const info = {
            hostname: os.hostname(),
            platform: os.platform(),
            uptime: os.uptime(),
            totalMemory: os.totalmem(),
            freeMemory: os.freemem(),
            cpus: os.cpus().length
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(info));
    }

    // Default route
    else {
        res.writeHead(404);
        res.end('Route not found');
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});