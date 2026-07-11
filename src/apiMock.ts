// Intercept window.fetch to simulate actual API routes inside the browser context
// This makes the app 100% production-ready for static deployments (Vercel, Netlify, GitHub Pages)
// while preserving real-world DevTools F12 console behavior.

const originalFetch = window.fetch;

window.fetch = async function (input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const urlString = typeof input === 'string' ? input : input instanceof URL ? input.toString() : (input as Request).url;
  
  // Only intercept /api routes
  if (urlString.includes('/api/')) {
    const url = new URL(urlString, window.location.origin);
    const pathname = url.pathname;
    
    // Read headers
    const reqHeaders = new Headers(init?.headers);
    
    // Read request body
    let bodyText = '';
    if (init?.body) {
      if (typeof init.body === 'string') {
        bodyText = init.body;
      } else if (init.body instanceof URLSearchParams) {
        bodyText = init.body.toString();
      }
    }

    let responseStatus = 200;
    let responseData: any = {};
    const resHeaders = new Headers({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*'
    });

    // --- 1. Login API Endpoint (/api/login) ---
    if (pathname === '/api/login') {
      try {
        let username = '';
        let password = '';
        
        const contentType = reqHeaders.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const data = JSON.parse(bodyText || '{}');
          username = data.username || '';
          password = data.password || '';
        } else {
          const params = new URLSearchParams(bodyText);
          username = params.get('username') || '';
          password = params.get('password') || '';
        }

        const lowerUser = username.toLowerCase();
        const isSQLi = lowerUser.includes("admin'") && (
          lowerUser.includes("--") || 
          lowerUser.includes("or") || 
          lowerUser.includes("1=1") || 
          lowerUser.includes("'1'='1")
        );
        
        if (isSQLi) {
          responseStatus = 200;
          responseData = { 
            success: true, 
            message: 'Database Authentication Bypassed via SQLi!', 
            flag: 'CTF{sqli_auth_bypass_success}' 
          };
        } else if (username === 'admin' && password === 'security_rockstar_99') {
          responseStatus = 200;
          responseData = { 
            success: true, 
            message: 'Login successful!', 
            flag: 'CTF{brute_force_dictionary_success_77a}' 
          };
        } else {
          responseStatus = 401;
          responseData = { error: 'Invalid credentials. Access Denied.' };
        }
      } catch (e) {
        responseStatus = 400;
        responseData = { error: 'Bad Request Payload' };
      }
    }
    // --- 2. IDOR Profile API Endpoint (/api/users/profile) ---
    else if (pathname === '/api/users/profile') {
      const id = url.searchParams.get('id');
      if (id === '1') {
        responseStatus = 200;
        responseData = { 
          id: 1, 
          name: 'Administrator', 
          role: 'owner', 
          flag: 'CTF{idor_api_leak_981c2}' 
        };
      } else if (id === '5') {
        responseStatus = 200;
        responseData = { id: 5, name: 'Guest User', role: 'member' };
      } else {
        responseStatus = 404;
        responseData = { error: 'User profile not found.' };
      }
    }
    // --- 3. Referer Headers API Endpoint (/api/admin) ---
    else if (pathname === '/api/admin') {
      const referer = reqHeaders.get('referer') || reqHeaders.get('Referer') || '';
      
      // We append a custom header clue for exploration
      resHeaders.set('X-Clue', 'CTF{http_headers_part1_');
      
      if (referer === 'http://admin-portal.ctf') {
        responseStatus = 200;
        responseData = { 
          success: true, 
          message: "Welcome Admin!", 
          flag: "CTF{http_headers_part1_referer_spoofed_88b}" 
        };
      } else {
        responseStatus = 403;
        responseData = { 
          error: "Access denied. Only requests referring from 'http://admin-portal.ctf' are allowed." 
        };
      }
    }
    // --- 4. Parameter Tampering API Endpoint (/api/checkout) ---
    else if (pathname === '/api/checkout') {
      try {
        let price = 999;
        const contentType = reqHeaders.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const data = JSON.parse(bodyText || '{}');
          price = Number(data.price);
        } else {
          const params = new URLSearchParams(bodyText);
          price = Number(params.get('price'));
        }
        
        if (price <= 10) {
          responseStatus = 200;
          responseData = { 
            success: true, 
            message: 'Purchase successful!', 
            flag: 'CTF{burp_repeater_price_bypass}' 
          };
        } else {
          responseStatus = 400;
          responseData = { 
            error: `Insufficient funds. Wallet balance: $10.00. Requested price: $${price}` 
          };
        }
      } catch (e) {
        responseStatus = 400;
        responseData = { error: 'Bad Request Payload' };
      }
    } else {
      responseStatus = 404;
      responseData = { error: 'Endpoint Not Found' };
    }

    // Return a mocked Response object
    const responseStream = new Blob([JSON.stringify(responseData)], { type: 'application/json' });
    const responseInit = {
      status: responseStatus,
      statusText: responseStatus === 200 ? 'OK' : 'Error',
      headers: resHeaders
    };
    
    return new Response(responseStream, responseInit);
  }

  // Fallback to standard fetch for non-API assets
  return originalFetch(input, init);
};
