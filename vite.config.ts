import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Custom API mock plugin to expose real endpoints for WSL curl commands and browser requests
const apiMockPlugin = () => ({
  name: 'api-mock-plugin',
  configureServer(server: any) {
    server.middlewares.use((req: any, res: any, next: any) => {
      if (req.url && req.url.startsWith('/api')) {
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Headers', '*');
        res.setHeader('Access-Control-Allow-Methods', '*');
        
        if (req.method === 'OPTIONS') {
          res.statusCode = 200;
          res.end();
          return;
        }

        const parsedUrl = new URL(req.url, 'http://localhost');
        const pathname = parsedUrl.pathname;

        // Collect request body payload
        let body = '';
        req.on('data', (chunk: any) => {
          body += chunk;
        });

        req.on('end', () => {
          // --- 1. Login Endpoint (Challenge 1 & 11) ---
          if (pathname === '/api/login') {
            try {
              let username = '';
              let password = '';
              
              if (req.headers['content-type']?.includes('application/json')) {
                const data = JSON.parse(body || '{}');
                username = data.username || '';
                password = data.password || '';
              } else {
                // Fallback to URL-encoded form values
                const params = new URLSearchParams(body);
                username = params.get('username') || '';
                password = params.get('password') || '';
              }

              // Check SQL Injection
              const lowerUser = username.toLowerCase();
              const isSQLi = lowerUser.includes("admin'") && (lowerUser.includes("--") || lowerUser.includes("or") || lowerUser.includes("1=1") || lowerUser.includes("'1'='1"));
              
              if (isSQLi) {
                res.statusCode = 200;
                res.end(JSON.stringify({ success: true, message: 'Database Authentication Bypassed via SQLi!', flag: 'CTF{sqli_auth_bypass_success}' }));
                return;
              }

              if (username === 'admin' && password === 'security_rockstar_99') {
                res.statusCode = 200;
                res.end(JSON.stringify({ success: true, message: 'Login successful!', flag: 'CTF{brute_force_dictionary_success_77a}' }));
              } else {
                res.statusCode = 401;
                res.end(JSON.stringify({ error: 'Invalid credentials. Access Denied.' }));
              }
            } catch (e) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Bad Request Payload' }));
            }
          }
          // --- 2. IDOR Profile Endpoint (Challenge 10) ---
          else if (pathname === '/api/users/profile') {
            const id = parsedUrl.searchParams.get('id');
            if (id === '1') {
              res.statusCode = 200;
              res.end(JSON.stringify({ id: 1, name: 'Administrator', role: 'owner', flag: 'CTF{idor_api_leak_981c2}' }));
            } else if (id === '5') {
              res.statusCode = 200;
              res.end(JSON.stringify({ id: 5, name: 'Guest User', role: 'member' }));
            } else {
              res.statusCode = 404;
              res.end(JSON.stringify({ error: 'User profile not found.' }));
            }
          }
          // --- 3. HTTP Admin status (Challenge 4) ---
          else if (pathname === '/api/admin') {
            const referer = req.headers['referer'] || '';
            if (referer === 'http://admin-portal.ctf') {
              res.setHeader('X-Clue', 'CTF{http_headers_part1_');
              res.statusCode = 200;
              res.end(JSON.stringify({ success: true, message: "Welcome Admin!", flag: "CTF{http_headers_part1_referer_spoofed_88b}" }));
            } else {
              res.setHeader('X-Clue', 'CTF{http_headers_part1_');
              res.statusCode = 403;
              res.end(JSON.stringify({ error: "Access denied. Only requests referring from 'http://admin-portal.ctf' are allowed." }));
            }
          }
          // --- 4. Checkout Endpoint (Challenge 8) ---
          else if (pathname === '/api/checkout') {
            try {
              let price = 999;
              if (req.headers['content-type']?.includes('application/json')) {
                const data = JSON.parse(body || '{}');
                price = Number(data.price);
              } else {
                const params = new URLSearchParams(body);
                price = Number(params.get('price'));
              }
              
              if (price <= 10) {
                res.statusCode = 200;
                res.end(JSON.stringify({ success: true, message: 'Purchase successful!', flag: 'CTF{burp_repeater_price_bypass}' }));
              } else {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: `Insufficient funds. Wallet balance: $10.00. Requested price: $${price}` }));
              }
            } catch (e) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Bad Request Payload' }));
            }
          } else {
            res.statusCode = 404;
            res.end('404 Not Found');
          }
        });
        return;
      }
      next();
    });
  }
});

export default defineConfig({
  plugins: [react(), apiMockPlugin()],
})
