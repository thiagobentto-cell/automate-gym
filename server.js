const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || '0.0.0.0';
const PUBLIC_DIR = path.join(__dirname, 'public');
const MAX_CONCURRENT_USERS = 4;
const CLIENT_TTL_MS = 10 * 60 * 1000;
const VERSION = 'v1.0.0-beta.1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon'
};

// In-memory rooms keyed by room code
const rooms = new Map();

function getRoom(code) {
  const safeCode = String(code || 'squad-oficial-84k').trim().slice(0, 48) || 'squad-oficial-84k';
  if (!rooms.has(safeCode)) {
    rooms.set(safeCode, {
      code: safeCode,
      members: new Map(), // clientId -> { clientId, slot, name, lastSeen, state }
      clients: new Set()  // active SSE responses
    });
  }
  const room = rooms.get(safeCode);
  const now = Date.now();
  for (const [cid, m] of room.members.entries()) {
    if (now - m.lastSeen > CLIENT_TTL_MS) {
      room.members.delete(cid);
    }
  }
  return room;
}

function serializeRoom(room) {
  return {
    code: room.code,
    version: VERSION,
    maxConcurrentUsers: MAX_CONCURRENT_USERS,
    activeUsers: room.members.size,
    members: [...room.members.values()].map((m) => ({
      clientId: m.clientId,
      slot: m.slot,
      name: m.name,
      lastSeen: m.lastSeen,
      state: m.state || null
    }))
  };
}

function broadcast(room, payload) {
  const msg = `data: ${JSON.stringify(payload)}\n\n`;
  for (const res of room.clients) {
    try {
      res.write(msg);
    } catch (err) {
      room.clients.delete(res);
    }
  }
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(data));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 100 * 1024) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
      }
    });
    req.on('end', () => {
      if (!body.trim()) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        resolve({});
      }
    });
    req.on('error', reject);
  });
}

function allocateSlot(room, requestedSlot) {
  const used = new Set([...room.members.values()].map((m) => m.slot));
  if (Number.isInteger(requestedSlot) && requestedSlot >= 1 && requestedSlot <= MAX_CONCURRENT_USERS && !used.has(requestedSlot)) {
    return requestedSlot;
  }
  for (let s = 1; s <= MAX_CONCURRENT_USERS; s++) {
    if (!used.has(s)) return s;
  }
  return 1;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;

  if (pathname === '/api/beta/info' && req.method === 'GET') {
    return sendJson(res, 200, {
      ok: true,
      app: 'Automate Gym',
      creator: 'Automate Team',
      version: VERSION,
      maxConcurrentUsers: MAX_CONCURRENT_USERS,
      activeRooms: rooms.size
    });
  }

  const roomMatch = pathname.match(/^\/api\/room\/([^/]+)\/(join|leave|sync|events|status)$/);
  if (roomMatch) {
    const code = decodeURIComponent(roomMatch[1]);
    const action = roomMatch[2];
    const room = getRoom(code);

    if (action === 'status' && req.method === 'GET') {
      return sendJson(res, 200, { ok: true, ...serializeRoom(room) });
    }

    if (action === 'join' && req.method === 'POST') {
      const body = await readJsonBody(req).catch(() => ({}));
      const clientId = String(body.clientId || '').trim() || ('cli-' + Date.now() + '-' + Math.floor(Math.random() * 1000));
      const existing = room.members.get(clientId);

      if (!existing && room.members.size >= MAX_CONCURRENT_USERS) {
        return sendJson(res, 429, {
          ok: false,
          error: 'MAX_4_USERS_REACHED',
          message: `Capacidade máxima do Build Beta atingida (${MAX_CONCURRENT_USERS}/${MAX_CONCURRENT_USERS} usuários simultâneos).`,
          maxConcurrentUsers: MAX_CONCURRENT_USERS,
          activeUsers: room.members.size
        });
      }

      const slot = existing ? existing.slot : allocateSlot(room, Number(body.slot));
      const record = {
        clientId,
        slot,
        name: String(body.name || `Atleta Vaga ${slot}`).slice(0, 60),
        lastSeen: Date.now(),
        state: existing ? existing.state : null
      };
      room.members.set(clientId, record);

      const snapshot = serializeRoom(room);
      broadcast(room, { type: 'join', ...snapshot });
      return sendJson(res, 200, { ok: true, clientId, slot, ...snapshot });
    }

    if (action === 'leave' && req.method === 'POST') {
      const body = await readJsonBody(req).catch(() => ({}));
      const clientId = String(body.clientId || '').trim();
      if (clientId && room.members.has(clientId)) {
        room.members.delete(clientId);
        broadcast(room, { type: 'leave', ...serializeRoom(room) });
      }
      return sendJson(res, 200, { ok: true, ...serializeRoom(room) });
    }

    if (action === 'sync' && req.method === 'POST') {
      const body = await readJsonBody(req).catch(() => ({}));
      const clientId = String(body.clientId || '').trim();
      if (clientId) {
        const existing = room.members.get(clientId);
        if (!existing && room.members.size >= MAX_CONCURRENT_USERS) {
          return sendJson(res, 429, {
            ok: false,
            error: 'MAX_4_USERS_REACHED',
            maxConcurrentUsers: MAX_CONCURRENT_USERS
          });
        }
        room.members.set(clientId, {
          clientId,
          slot: existing ? existing.slot : allocateSlot(room, Number(body.slot)),
          name: existing ? existing.name : String(body.name || 'Atleta Beta').slice(0, 60),
          lastSeen: Date.now(),
          state: {
            workoutId: body.workoutId || null,
            doneSets: Number(body.doneSets || 0),
            totalSets: Number(body.totalSets || 0),
            volumeKg: Number(body.volumeKg || 0),
            pct: Number(body.pct || 0),
            ts: Date.now()
          }
        });
      }
      const snapshot = serializeRoom(room);
      broadcast(room, { type: 'sync', ...snapshot });
      return sendJson(res, 200, { ok: true, ...snapshot });
    }

    if (action === 'events' && req.method === 'GET') {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive'
      });
      res.write(`data: ${JSON.stringify({ type: 'connected', ...serializeRoom(room) })}\n\n`);
      room.clients.add(res);
      req.on('close', () => {
        room.clients.delete(res);
      });
      return;
    }

    return sendJson(res, 405, { ok: false, error: 'METHOD_NOT_ALLOWED' });
  }

  // Static files
  let relPath = pathname === '/' ? '/index.html' : pathname;
  relPath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(PUBLIC_DIR, relPath);

  fs.readFile(filePath, (err, content) => {
    if (err) {
      // SPA fallback to index.html
      fs.readFile(path.join(PUBLIC_DIR, 'index.html'), (err2, fallback) => {
        if (err2) {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Not Found');
          return;
        }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
        res.end(fallback);
      });
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600'
    });
    res.end(content);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Automate Gym Build Beta (${VERSION}) by Automate Team listening on http://${HOST}:${PORT} (MAX_CONCURRENT_USERS=${MAX_CONCURRENT_USERS})`);
});
