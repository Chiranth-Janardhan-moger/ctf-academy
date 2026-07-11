export interface VirtualFile {
  name: string;
  content: string;
}

export interface VirtualFS {
  [path: string]: VirtualFile[];
}

export interface SandboxState {
  // Elements Tab
  htmlContent: string;
  // Network Tab simulated calls
  networkRequests: Array<{
    method: 'GET' | 'POST';
    url: string;
    status: number;
    headers: Record<string, string>;
    body?: string;
    responseHeaders: Record<string, string>;
    responseBody: string;
  }>;
  // Application Tab
  cookies: Record<string, string>;
  localStorage: Record<string, string>;
  sessionStorage: Record<string, string>;
  // Sources Tab
  sources: Record<string, string>;
  // Filesystem for WSL terminal
  filesystem: VirtualFS;
  // Custom interactive state variables
  variables?: Record<string, any>;
  // Instructions specific to sandbox
  sandboxInstruction: string;
}

export interface Challenge {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  shortDesc: string;
  concept: string;
  ctfRealWorld: string;
  walkthrough: string;
  sandboxState: SandboxState;
  flag: string;
}

export const CHALLENGES: Challenge[] = [
  {
    id: 'bruteforce',
    title: '1. Authentication Brute Force (Dictionary Attack)',
    difficulty: 'Easy',
    category: 'Authentication',
    shortDesc: 'Brute-force a login portal by downloading a credentials wordlist and verifying the correct password using browser dev tools or WSL.',
    concept: `### Brute Force & Dictionary Attacks
A **Brute Force** attack involves trying all possible combinations of passwords until the correct one is found. 

A **Dictionary Attack** is a more refined version where an attacker uses a pre-compiled list of common passwords (a "wordlist" or "dictionary") instead of guessing randomly. This is highly effective because users often reuse common words or patterns.

### WSL Terminal & Curl Automation
You can test passwords manually, but in CTFs you often automate this. You can run commands in the terminal using \`curl\`.
For example, to test a password:
\`curl -X POST /api/login -d '{"username":"admin","password":"password123"}'\`

### Browser DevTools
You can also inspect the login form using browser DevTools:
- **Network Tab**: Inspect the request sent on login. Look at parameters and cookies returned.
- **Console**: Write a quick JS loop or test variables.`,
    ctfRealWorld: `Brute force challenges are very common in CTFs. You are given a login page and a text file of passwords (sometimes a large wordlist like RockYou). You either run a tool like Hydra, write a python script, or write a bash loop with curl in WSL to find the password that returns a "Welcome" or "Flag" message.`,
    walkthrough: `1. Under the VULNERABILITY LABORATORY, you will see a login form and a list of 20 credentials.
2. You can download this credentials list by clicking "Download credentials.txt" to save it locally.
3. In the WSL Terminal below, the file is also available at \`/home/user/credentials.txt\`. You can read it by running:
   \`cat credentials.txt\`
4. Look through the list. You can test these passwords manually in the login form, or run a simulated curl request in the Terminal to find the correct one!
   For example:
   \`curl -X POST /api/login -d '{"username":"admin","password":"security_rockstar_99"}'\`
5. Try logging in with the correct credentials:
   Username: \`admin\`
   Password: \`security_rockstar_99\`
6. Once you submit the correct credentials, the dashboard will log you in and reveal the flag: \`CTF{brute_force_dictionary_success_77a}\`!`,
    flag: 'CTF{brute_force_dictionary_success_77a}',
    sandboxState: {
      htmlContent: `<!-- Dictionary attack credentials listed on the side -->
<div class="sandbox-container">
  <h3>Secure Login Gateway</h3>
  <p>Authenticating access to corporate resources.</p>
</div>`,
      networkRequests: [],
      cookies: {},
      localStorage: {},
      sessionStorage: {},
      sources: {
        'login.js': `// Authentication script
function login(username, password) {
  return fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
}`
      },
      filesystem: {
        '/home/user': [
          {
            name: 'credentials.txt',
            content: `admin:password123
admin:qwerty
admin:admin123
admin:welcome
admin:login123
admin:secret
admin:root
admin:letmein
admin:hacker
admin:football
admin:shadow
admin:monkey
admin:dragon
admin:master
admin:spring2026
admin:security_rockstar_99
admin:picoctf
admin:trustnoone
admin:cybersecurity
admin:password`
          },
          { name: 'README.txt', content: 'Perform a dictionary attack using credentials.txt. Run: cat credentials.txt to read the passwords.' }
        ]
      },
      sandboxInstruction: 'Brute force the login form. You can download the wordlist or read it in the WSL Terminal using "cat credentials.txt". Enter the correct credentials to get the flag.'
    }
  },
  {
    id: 'devtools',
    title: '2. Chrome/Firefox DevTools (DOM Inspection)',
    difficulty: 'Easy',
    category: 'DevTools & DOM',
    shortDesc: 'Inspect the DOM tree, modify element attributes, and search comments to bypass client-side locks.',
    concept: `### Chrome/Firefox DevTools
Web browsers include built-in Developer Tools (DevTools) that let you inspect, edit, and debug HTML, CSS, and JavaScript in real-time.

Key panels used in Web CTFs:
1. **Elements (Chrome) / Inspector (Firefox)**: Shows the live DOM tree. You can modify tag names, edit attributes (like removing \`disabled\` or \`readonly\`), change CSS styles, or read commented-out notes left by developers.
2. **Sources (Chrome) / Debugger (Firefox)**: View all assets loaded by the page, including HTML, CSS, and JavaScript. Very useful for reading client-side validation logic and finding secrets.
3. **Console**: A JavaScript shell. You can run code, inspect global variables, call functions, and change application states.
4. **Network**: Tracks HTTP requests/responses, parameters, and headers.
5. **Application (Chrome) / Storage (Firefox)**: Access Cookies, LocalStorage, and SessionStorage.

### DOM Tampering
Developers sometimes implement client-side protections (e.g. disabling a button, hiding a link, or validating input length) and forget that users have full control over the client code. By double-clicking an attribute in the **Elements** panel, you can delete \`disabled\` or change \`type="hidden"\` to \`type="text"\` to bypass these restrictions.`,
    ctfRealWorld: `In many entry-level CTF challenges (like picoCTF's "Inspect HTML" or "Insp3ct0r"), flags or clues are hidden directly inside HTML/CSS comments, or the "Submit" button is locked. An attacker simply opens the inspector, searches for "flag" or "CTF{", or modifies the disabled input element to submit their exploit.`,
    walkthrough: `1. Open the **Simulated DevTools** panel at the bottom of the workspace.
2. Go to the **Elements** tab.
3. Look through the HTML tree. You will notice a commented-out section:
   \`<!-- HIDDEN CLUE: CTF{devtools_dom_inspection_9a3} -->\` (This is Part 1 of the flag!).
4. Find the button element: \`<button id="flag-btn" disabled style="display: none;">Generate Flag</button>\`.
5. Double-click the \`disabled\` attribute and delete it.
6. Double-click the \`style="display: none;"\` attribute and delete it (or change it to display: block).
7. Now look at the interactive challenge box. The "Generate Flag" button is visible and active! Click it to reveal Part 2 of the flag.
8. Combine them or submit the solved state to win!`,
    flag: 'CTF{devtools_dom_inspection_9a3_dom_tampering_expert}',
    sandboxState: {
      htmlContent: `<!-- Welcome to the DevTools Challenge! -->
<div class="sandbox-container">
  <h3>Secure Portal Panel</h3>
  <p>The system generated button is locked by client-side configuration parameters.</p>
  
  <!-- HIDDEN CLUE: CTF{devtools_dom_inspection_9a3} -->
  
  <div style="margin: 20px 0;">
    <button id="flag-btn" disabled style="display: none; padding: 10px 20px; background: var(--accent); color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">
      Generate Flag Part 2
    </button>
  </div>
  
  <p class="text-muted" style="font-size: 13px;">Hint: Real web devs often comment details or use CSS 'display: none' to hide unfinished options.</p>
</div>`,
      networkRequests: [],
      cookies: {},
      localStorage: {},
      sessionStorage: {},
      sources: {
        'index.html': `<!-- View the Elements tab to inspect live structure and edit button attributes -->`
      },
      filesystem: {
        '/': [
          { name: 'README.txt', content: 'Use the browser DevTools Elements tab to find comments and activate the disabled button.' }
        ]
      },
      sandboxInstruction: 'Inspect the DOM in the Elements tab. Find the hidden comment (Part 1 of the flag) and modify the disabled button attributes to render it, then click it to get Part 2.'
    }
  },
  {
    id: 'http',
    title: '3. HTTP Requests & Responses (Headers)',
    difficulty: 'Medium',
    category: 'HTTP & Network',
    shortDesc: 'Analyze HTTP headers, simulate requests, and forge cookies/referers to bypass server verification.',
    concept: `### HTTP Requests & Responses
Web browsers interact with servers using HTTP (Hypertext Protocol). 

An HTTP Request consists of:
1. **Method**: \`GET\` (fetch data), \`POST\` (send data), \`PUT\` (update), \`DELETE\`.
2. **Path / URL**: The resource target (e.g., \`/api/admin\`).
3. **Headers**: Key-value pairs providing metadata. Common headers:
   - \`User-Agent\`: Tells the server what browser/OS you are using.
   - \`Referer\`: The URL of the page that linked to the request.
   - \`Cookie\`: Sent by the browser to authenticate sessions.
4. **Body**: The actual data sent (mostly in POST/PUT).

An HTTP Response consists of:
1. **Status Code**: \`200 OK\`, \`301/302 Redirect\`, \`401 Unauthorized\`, \`403 Forbidden\`, \`404 Not Found\`, \`500 Internal Error\`.
2. **Headers**: Server details, session cookies, security configurations.
3. **Body**: HTML, JSON, or images.

### Exploitation via Headers
Web apps sometimes trust headers too much. Developers might check the \`Referer\` header to ensure a request came from their official admin portal, or check \`User-Agent\` to ensure it came from a specific device. Attackers can forge these headers using tools like curl or Burp Suite to trick the server.`,
    ctfRealWorld: `CTF challenges frequently restrict page access using client rules. For example, "This portal is only viewable by users using the custom 'HackerOS' browser" (User-Agent bypass) or "Only access requests from local ip addresses are allowed" (using headers like \`X-Forwarded-For: 127.0.0.1\`). Headers can be inspected in the DevTools **Network** tab or modified via proxies.`,
    walkthrough: `1. Look at the Sandbox challenge widget. Click the **"Check Admin Status"** button.
2. Open the **Simulated DevTools** panel and navigate to the **Network** tab.
3. You will see a request to \`/api/admin\`. Click it to inspect.
4. Look at the **Response Body**: \`{"error": "Access denied. Only requests referring from 'http://admin-portal.ctf' are allowed."}\`.
5. Look at the **Response Headers**; there is a header \`X-Clue: CTF{http_headers_part1_\`. (Excellent! Part 1 found).
6. To forge the \`Referer\` header, go to the **Burp Suite** tab.
7. Click the **Intercept** sub-tab and make sure Intercept is **ON**.
8. Go back to the Sandbox and click **"Check Admin Status"** again. The request is intercepted!
9. In the Intercept textarea, you see the raw HTTP request. Add a new header:
   \`Referer: http://admin-portal.ctf\`
10. Click **Forward** at the top of the Burp panel.
11. View the response in the Sandbox (or Network tab). The server validates the referer and returns the full flag: \`CTF{http_headers_part1_referer_spoofed_88b}\`.`,
    flag: 'CTF{http_headers_part1_referer_spoofed_88b}',
    sandboxState: {
      htmlContent: `<div class="sandbox-container">
  <h3>HTTP Security Gate</h3>
  <p>The backend restricts access to administrators navigating from the official CTF dashboard.</p>
  
  <div style="margin: 20px 0;">
    <button id="admin-req-btn" style="padding: 10px 20px; background: var(--accent); color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">
      Check Admin Status
    </button>
  </div>
  
  <div id="http-response-box" style="padding: 12px; background: var(--code-bg); border-radius: 4px; border: 1px solid var(--border); font-family: var(--mono); font-size: 14px; text-align: left;">
    Click "Check Admin Status" to send HTTP request...
  </div>
</div>`,
      networkRequests: [
        {
          method: 'GET',
          url: '/api/admin',
          status: 403,
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0',
            'Accept': 'application/json'
          },
          responseHeaders: {
            'Content-Type': 'application/json',
            'X-Clue': 'CTF{http_headers_part1_'
          },
          responseBody: JSON.stringify({ error: "Access denied. Only requests referring from 'http://admin-portal.ctf' are allowed." })
        }
      ],
      cookies: {},
      localStorage: {},
      sessionStorage: {},
      sources: {},
      filesystem: {},
      sandboxInstruction: 'Click "Check Admin Status" and inspect the Network request. Note the error and the X-Clue response header. Forge a "Referer: http://admin-portal.ctf" header using Burp Intercept to get the flag.'
    }
  },
  {
    id: 'cookies',
    title: '4. Cookies & Session Tampering',
    difficulty: 'Easy',
    category: 'Cookies & Auth',
    shortDesc: 'Tamper with browser session state and decode base64 authentication cookies to escalate privileges.',
    concept: `### Cookies & Sessions
Since HTTP is stateless, servers use **Cookies** to remember who you are. A cookie is a small key-value pair stored in your browser.

When you log in, the server sends a response header:
\`Set-Cookie: session_token=abc123xyz; Path=/; HttpOnly\`
On subsequent requests, the browser automatically attaches:
\`Cookie: session_token=abc123xyz\`

### Privilege Escalation via Cookies
If developer security is weak, cookies might store user details directly in plaintext or easily decodable formats:
- Plaintext: \`role=guest\`
- Base64: \`role=Z3Vlc3Q=\` (decodes to "guest")
- JSON strings: \`{"username":"bob","isAdmin":false}\`

An attacker can modify these values locally in their browser. If the server trusts the cookie content directly without signing/verifying it (e.g. using cryptographically secure tokens like HMAC), the server will process the modified cookie and elevate the user's privileges.`,
    ctfRealWorld: `In "cookie tampering" challenges, you are logged in as a normal user. By inspecting cookies in DevTools (under **Application -> Cookies**), you find variables like \`admin=0\` or \`user_level=guest\`. Setting them to \`admin=1\` or \`user_level=administrator\` and reloading the page bypasses authentication.`,
    walkthrough: `1. Look at the Sandbox. It says: "Welcome guest. Only users with the cookie 'auth_role' set to 'admin' can view the flag."
2. Open the **Simulated DevTools** panel and navigate to the **Application** tab.
3. Click on **Cookies** in the left menu.
4. You will see a cookie: Key = \`auth_role\`, Value = \`guest\`.
5. Double-click the Value \`guest\` and change it to \`admin\`.
6. (Optional) Alternatively, there is a cookie \`session_token\` which is Base64 encoded \`dXNlcj1ndWVzdA==\` ("user=guest").
7. To solve the primary check: Change the \`auth_role\` value to \`admin\`.
8. Go to the Sandbox panel and click **"Refresh Dashboard"**.
9. The sandbox reads the updated cookie and displays the flag: \`CTF{cookie_tampering_admin_privs}\`!`,
    flag: 'CTF{cookie_tampering_admin_privs}',
    sandboxState: {
      htmlContent: `<div class="sandbox-container">
  <h3>Corporate Admin Dashboard</h3>
  <div style="padding: 15px; border-radius: 4px; background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); margin-bottom: 15px;">
    <strong>Access Level:</strong> Guest
  </div>
  <p>Authorized personnel only. Flag database locked.</p>
  
  <div style="margin: 20px 0;">
    <button id="refresh-cookie-btn" style="padding: 10px 20px; background: var(--accent); color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">
      Refresh Dashboard
    </button>
  </div>
</div>`,
      networkRequests: [],
      cookies: {
        'auth_role': 'guest',
        'session_token': 'dXNlcj1ndWVzdA=='
      },
      localStorage: {},
      sessionStorage: {},
      sources: {},
      filesystem: {},
      sandboxInstruction: 'Open DevTools -> Application -> Cookies. Find the cookie "auth_role" with value "guest". Change it to "admin", then click "Refresh Dashboard" in the sandbox.'
    }
  },
  {
    id: 'storage',
    title: '5. Browser Storage (LocalStorage & SessionStorage)',
    difficulty: 'Easy',
    category: 'Storage',
    shortDesc: 'Investigate client-side key-value stores to retrieve cached tokens and sensitive configuration parameters.',
    concept: `### LocalStorage vs SessionStorage
HTML5 introduced Web Storage APIs that allow web applications to store key-value pairs locally in the user's browser:

1. **LocalStorage**:
   - Persists even after the browser window is closed.
   - Has no expiration time.
   - Shared across all tabs/windows from the same origin.
2. **SessionStorage**:
   - Cleared when the page session ends (when the browser tab is closed).
   - Isolated to the specific tab that opened it.

### Security Concerns
Unlike Cookies, storage items:
- Are **never** sent automatically to the server in HTTP headers. They must be read via client-side JavaScript.
- Cannot use the \`HttpOnly\` flag. This means **any JavaScript running on the page can read LocalStorage/SessionStorage**. If the site is vulnerable to Cross-Site Scripting (XSS), attackers can steal everything stored here.
- Should never contain sensitive authentication secrets or user credentials.`,
    ctfRealWorld: `Many CTF challenges simulate poor developer hygiene by caching sensitive flags, backup API tokens, or encryption keys in the user's LocalStorage. You can view them instantly via **DevTools -> Application (or Storage) -> Local Storage**.`,
    walkthrough: `1. Open the **Simulated DevTools** panel.
2. Go to the **Application** tab.
3. In the left navigation tree, expand **Local Storage** and select the active domain.
4. You will see a list of key-value pairs.
5. Identify the key named \`secret_backup_flag\`.
6. Copy its value: \`CTF{local_storage_secrets_are_bad}\`.
7. You can also inspect **Session Storage** to see the session details.
8. Submit the retrieved flag!`,
    flag: 'CTF{local_storage_secrets_are_bad}',
    sandboxState: {
      htmlContent: `<div class="sandbox-container">
  <h3>Secure Cache Manager</h3>
  <p>The application initializes configuration tokens and saves a offline backup file in the local client vault.</p>
  <div style="padding: 10px; background: var(--code-bg); border-radius: 4px; border: 1px solid var(--border); font-family: var(--mono); text-align: left; font-size: 14px; margin: 15px 0;">
    Initializing storage cache... Done.<br/>
    Loading user preferences... Done.
  </div>
  <p class="text-muted" style="font-size: 13px;">Hint: Client-side storage keeps data in plain text in the browser. Inspect the Application tab.</p>
</div>`,
      networkRequests: [],
      cookies: {},
      localStorage: {
        'secret_backup_flag': 'CTF{local_storage_secrets_are_bad}',
        'user_theme': 'cyberpunk-light',
        'is_logged_in': 'true'
      },
      sessionStorage: {
        'session_expiry': '1773099999',
        'temp_session_token': 'tok_77a288c3f9'
      },
      sources: {},
      filesystem: {},
      sandboxInstruction: 'Open DevTools -> Application -> Local Storage. Look for the key "secret_backup_flag" and extract the flag.'
    }
  },
  {
    id: 'js',
    title: '6. JavaScript Inspection & Console Exploits',
    difficulty: 'Medium',
    category: 'JavaScript Debugging',
    shortDesc: 'Trace obfuscated validation scripts, inspect global scopes, and override runtime parameters via the Console.',
    concept: `### JavaScript Inspection
Modern websites run heavy client-side JavaScript. In a CTF, you often inspect JS files to find hidden functionality, API routes, or input validation logic.

### Debugging with the Console
The DevTools **Console** lets you interact with the active JavaScript context:
1. **Inspecting Globals**: You can type \`window\` or check variable names (e.g. \`config\`) to read configuration states.
2. **Method Overriding / Monkey Patching**: You can redefine functions on the fly! If a button runs a validation function:
   \`\`\`javascript
   function checkLicense() { return false; }
   \`\`\`
   You can open the console and type:
   \`\`\`javascript
   checkLicense = function() { return true; }
   \`\`\`
   Now, when you click the button, it returns \`true\` and grants access.
3. **Triggering Events**: You can force actions by invoking them in code: \`document.getElementById("secret-btn").click()\`.`,
    ctfRealWorld: `In client-side JS CTF challenges (often called "Client-Side Validation"), a form asks for a password. The JS file verifies it by checking characters or running a hashing/decryption block. An attacker can set breakpoints in the **Sources** tab, inspect variables at the verification step, or redefine the verification logic in the **Console** to instantly display the flag.`,
    walkthrough: `1. Look at the Sandbox. It has a field asking for a "Secure Verification PIN".
2. Enter any PIN (e.g., \`1234\`) and click **Verify PIN**. You get an error: "Invalid PIN".
3. Open the **Simulated DevTools** panel and select the **Sources** tab.
4. Click on the file \`auth-helper.js\` to inspect the code.
5. In the code, you will see a function:
   \`\`\`javascript
   function verifyPIN() {
     var pin = document.getElementById("pin-input").value;
     // The core check is obfuscated or refers to global:
     if (pin === window.correctPin || window.bypassAuth === true) {
       alert("Success! Flag: " + window.api_flag);
     }
   }
   \`\`\`
6. You have two ways to solve this using the **Console** tab:
   - **Method A (Read variable)**: Go to the **Console** tab. Type \`window.correctPin\` (or just \`correctPin\`) and press Enter. It prints \`"9852"\`. Enter \`9852\` in the sandbox PIN field and click Verify!
   - **Method B (Tamper state)**: Go to the **Console** tab. Type \`window.bypassAuth = true\` and press Enter. Now go back to the Sandbox, type anything in the PIN field, and click Verify!
7. The alert (or display box) reveals the flag: \`CTF{js_console_variable_tampering_992}\`.`,
    flag: 'CTF{js_console_variable_tampering_992}',
    sandboxState: {
      htmlContent: `<div class="sandbox-container">
  <h3>Secure Gatekeeper Portal</h3>
  <p>Please enter the 4-digit master PIN to unlock the security vault.</p>
  
  <div style="margin: 15px 0;">
    <input type="text" id="pin-input" placeholder="Enter PIN" style="padding: 8px; border: 1px solid var(--border); border-radius: 4px; background: var(--code-bg); color: var(--text-h); font-family: var(--mono); width: 120px; text-align: center;">
    <button id="pin-submit-btn" style="margin-left: 10px; padding: 8px 16px; background: var(--accent); color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">
      Verify PIN
    </button>
  </div>
  
  <div id="pin-feedback" style="font-size: 14px; min-height: 20px; color: #ef4444;"></div>
</div>`,
      networkRequests: [],
      cookies: {},
      localStorage: {},
      sessionStorage: {},
      sources: {
        'auth-helper.js': `// Authenticating user via master keys
window.correctPin = "9852";
window.bypassAuth = false;
window.api_flag = "CTF{js_console_variable_tampering_992}";

document.getElementById("pin-submit-btn").addEventListener("click", function() {
  const pin = document.getElementById("pin-input").value;
  const feedback = document.getElementById("pin-feedback");
  
  if (pin === window.correctPin || window.bypassAuth === true) {
    feedback.style.color = "#10b981";
    feedback.innerHTML = "Access Granted! Flag: " + window.api_flag;
  } else {
    feedback.style.color = "#ef4444";
    feedback.innerHTML = "Invalid PIN. Access Denied.";
  }
});`
      },
      filesystem: {},
      sandboxInstruction: 'Open DevTools -> Sources -> auth-helper.js. Notice how it checks for "window.correctPin" or "window.bypassAuth". Open the Console tab. Either read the pin variable, or type "window.bypassAuth = true", then click Verify.'
    }
  },
  {
    id: 'burp',
    title: '7. Burp Suite Interception & Repeater',
    difficulty: 'Medium',
    category: 'Interception Proxies',
    shortDesc: 'Intercept client traffic, bypass frontend business logic validation, and forge price parameters.',
    concept: `### Burp Suite
Burp Suite is a local web proxy tool. When configured, all traffic from your browser goes through Burp Suite before hitting the internet. This allows you to **intercept, modify, and repeat** requests.

Key Tools in Burp Suite:
1. **Proxy Intercept**: Pauses outgoing HTTP requests. You can edit parameters, headers, or cookies before clicking "Forward" to send them to the server.
2. **Repeater**: Lets you manually edit a specific HTTP request and send it repeatedly to analyze server responses. Excellent for testing SQLi, API tampering, and XSS.
3. **Intruder**: Automates customized attacks (like brute-forcing passwords or scanning IDs).

### Bypassing Client Restrictions
Frontend developers write code to restrict user actions:
- Hiding a field: \`<input type="hidden" name="discount" value="0">\`
- Enforcing values: A dropdown where price is only \`999\` or \`1500\`.

However, the user owns the browser! Using Burp Suite, you can ignore the frontend constraints entirely. Even if a form doesn't let you submit a negative price, once the request is sent, you can intercept it and change the price to a negative value or \`0\` before it reaches the backend.`,
    ctfRealWorld: `In "E-Commerce logic bypass" challenges, you have a limited balance (e.g. $10) and want to buy an item costing $1000. You click "Buy", intercept the POST request in Burp Suite, and change the price parameter from \`1000\` to \`0.01\` or change the quantity to \`-1\` to credit your account.`,
    walkthrough: `1. Look at the Sandbox. You have a wallet balance of **$10.00**.
2. There is a flag item listed for sale: **Hacker Flag v1.0 - Price: $999.00**.
3. If you click **"Purchase Flag"**, you get an error: "Insufficient funds. You only have $10.00."
4. Go to the **Burp Suite** tab in the Hacker Workspace.
5. In the **Intercept** sub-tab, toggle Intercept to **ON** (glowing green).
6. Go back to the Sandbox and click **"Purchase Flag"** again. The request is now paused in Burp!
7. Inspect the raw request body: \`{"item":"flag","price":999,"quantity":1}\`.
8. Modify the price from \`999\` to \`1\` in the request text.
9. Click the **Forward** button at the top of the Burp panel.
10. The server processes the modified request, deducts $1.00 from your account, and successfully delivers the flag: \`CTF{burp_repeater_price_bypass}\`!`,
    flag: 'CTF{burp_repeater_price_bypass}',
    sandboxState: {
      htmlContent: `<div class="sandbox-container">
  <h3>Secure Checkout Portal</h3>
  <div style="display: flex; justify-content: space-between; margin-bottom: 15px; padding: 10px; background: var(--code-bg); border-radius: 4px; border: 1px solid var(--border);">
    <span><strong>User Wallet:</strong> $10.00</span>
    <span><strong>Cart:</strong> 1 Item</span>
  </div>
  
  <div style="border: 1px dashed var(--accent); padding: 15px; border-radius: 4px; text-align: left;">
    <h4 style="margin: 0 0 5px 0;">🚩 Security Flag Artifact</h4>
    <p style="margin: 0; font-size: 13px; color: var(--text);">Exploit checkout parameters. Bypass client controls.</p>
    <div style="margin-top: 10px; display: flex; justify-content: space-between; align-items: center;">
      <span style="font-weight: bold; color: var(--accent);">$999.00</span>
      <button id="buy-flag-btn" style="padding: 6px 12px; background: var(--accent); color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 13px;">
        Purchase Flag
      </button>
    </div>
  </div>
  
  <div id="checkout-feedback" style="margin-top: 15px; font-size: 14px; font-weight: bold; color: #ef4444;"></div>
</div>`,
      networkRequests: [
        {
          method: 'POST',
          url: '/api/checkout',
          status: 400,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ item: 'flag', price: 999, quantity: 1 }),
          responseHeaders: { 'Content-Type': 'application/json' },
          responseBody: JSON.stringify({ success: false, error: 'Insufficient funds. Wallet balance: $10.00' })
        }
      ],
      cookies: {},
      localStorage: {},
      sessionStorage: {},
      sources: {},
      filesystem: {},
      sandboxInstruction: 'Enable Burp Intercept (ON). Click "Purchase Flag" to intercept the checkout POST request. Edit the price parameter in the request body from 999 to 1 (or 0), then click Forward.'
    }
  },
  {
    id: 'crypto',
    title: '8. Basic Cryptography & Encoding',
    difficulty: 'Easy',
    category: 'Cryptography',
    shortDesc: 'Decode multi-layered encoding schemes (Base64, ROT13) and check hash signatures.',
    concept: `### Encoding vs Encryption vs Hashing
Understanding the difference between these three is crucial in cryptography CTFs:

1. **Encoding (e.g. Base64, Hex)**:
   - **Purpose**: Translates binary data to safe ASCII text for transmission.
   - **Security**: **Zero security**. Anyone can decode it instantly without a key.
   - **Identification**: Base64 often ends in \`=\` or \`==\`. Hex consists strictly of characters \`0-9\` and \`a-f\`.
2. **Encryption (e.g. ROT13, Caesar, AES, RSA)**:
   - **Purpose**: Hides text using mathematical transformations.
   - **Security**: Secure *if* the key is private. Weak ciphers (Caesar, ROT13) can be cracked instantly.
   - **ROT13**: A simple Caesar substitution cipher that shifts characters by 13 spots (e.g., A -> N, B -> O). Repeating ROT13 decodes it back.
3. **Hashing (e.g. MD5, SHA-256)**:
   - **Purpose**: Produces a fixed-size signature (hash) of input.
   - **Security**: **One-way**. You cannot reverse a hash back to text. However, you can crack weak hashes (MD5) using lookup tables (like CrackStation).

### Piping Tools in terminal
In CTF challenges, you often chain commands:
\`echo "string" | rot13\` or \`echo -n "flag" | openssl md5\``,
    ctfRealWorld: `Crypto challenges often provide files containing scrambled text. You analyze the characters (e.g., looking at spacing, patterns, or trailing equal signs) to identify if it is ROT13, Base64, or Hex, then use simple bash tools or scripts to decode them in sequence.`,
    walkthrough: `1. Look at the Sandbox. The spy's message is:
   \`ROT13 Part:\` \`PGs{ebg13_\`
   \`Base64 Part:\` \`Y3J5cHRvX2Z1bl9kM2MwdDNkfQ==\`
2. Open the **WSL Linux Terminal** tab.
3. Decode the ROT13 segment by piping it into our custom \`rot13\` tool:
   \`echo "PGs{ebg13_" | rot13\`
   Output: \`CTF{rot13_\`
4. Decode the Base64 segment:
   \`echo "Y3J5cHRvX2Z1bl9kM2MwdDNkfQ==" | base64 -d\`
   Output: \`crypto_fun_d3c0d3d}\`
5. Concatenate both parts: \`CTF{rot13_crypto_fun_d3c0d3d}\`.
6. Enter this flag in the CTF challenge validator!`,
    flag: 'CTF{rot13_crypto_fun_d3c0d3d}',
    sandboxState: {
      htmlContent: `<div class="sandbox-container">
  <h3>Decryption Terminal Workspace</h3>
  <p>An encrypted transmission has been intercepted. The spy left two encoded parts:</p>
  
  <div style="background: var(--code-bg); padding: 15px; border-radius: 4px; border: 1px solid var(--border); font-family: var(--mono); font-size: 14px; text-align: left; margin: 15px 0;">
    <strong>Part 1 (ROT13 cipher):</strong> PGs{ebg13_<br/>
    <strong>Part 2 (Base64 encoding):</strong> Y3J5cHRvX2Z1bl9kM2MwdDNkfQ==
  </div>
  
  <p>Combine Part 1 and Part 2 to construct the final CTF flag.</p>
</div>`,
      networkRequests: [],
      cookies: {},
      localStorage: {},
      sessionStorage: {},
      sources: {},
      filesystem: {
        '/home/user': [
          { name: 'intercepted.txt', content: 'Part 1 (ROT13): PGs{ebg13_\nPart 2 (Base64): Y3J5cHRvX2Z1bl9kM2MwdDNkfQ==' }
        ]
      },
      sandboxInstruction: 'Use the Terminal below to decode the two components: pipe the ROT13 text into "rot13" and the Base64 string into "base64 -d". Join them for the flag.'
    }
  },
  {
    id: 'api',
    title: '9. API Testing & IDOR Vulnerabilities',
    difficulty: 'Medium',
    category: 'API Exploitation',
    shortDesc: 'Exploit Insecure Direct Object References (IDOR) to query undocumented API endpoints.',
    concept: `### API Testing & Security
Modern web apps use backend APIs (typically returning JSON) to populate the frontend dashboard. 

In a secure app, accessing a user profile calls \`/api/users/profile?id=5\`. The server must verify that the user requesting \`id=5\` actually has the permission to view it.

### Insecure Direct Object Reference (IDOR)
An **IDOR** vulnerability occurs when:
1. The server exposes a direct reference to an internal database object (e.g. an ID parameter \`?id=5\`).
2. The server fails to perform authorization checks.

An attacker logged in as \`id=99\` (Guest) can modify the query parameter to \`?id=1\` (Admin). If the server responds with the administrator's profile data (which might contain passwords, flags, or private emails), the attacker has exploited an IDOR vulnerability.

### Command Line API Testing
Hackers often bypass the browser frontend and query APIs directly using \`curl\`:
\`curl -X GET "http://target-api/api/users/profile?id=1" -H "Authorization: Bearer token"\``,
    ctfRealWorld: `In IDOR challenges, the webpage displays your user details by requesting an API endpoint. By opening the Network tab, you find the API URL (e.g., \`/api/user_data/12\`). Changing the ID from 12 to 1 or 2 inside your request reveals flags or private details belonging to other users.`,
    walkthrough: `1. Look at the Sandbox. Click **"Get Profile"** to fetch profile details.
2. It fetches profile information for user ID \`5\` (which is a guest account: \`{"id":5,"name":"Guest User","role":"member"}\`).
3. Open the **WSL Linux Terminal** tab.
4. Let's query the API using curl! Run:
   \`curl /api/users/profile?id=5\`
   This outputs the Guest JSON.
5. Let's tamper with the object reference parameter. Try querying the administrative index (\`id=1\`).
6. Run:
   \`curl /api/users/profile?id=1\`
7. The API responds with the administrator's private profile details, revealing the flag:
   \`{"id":1,"name":"Administrator","role":"owner","flag":"CTF{idor_api_leak_981c2}"}\`.
8. Submit this flag!`,
    flag: 'CTF{idor_api_leak_981c2}',
    sandboxState: {
      htmlContent: `<div class="sandbox-container">
  <h3>User Directory API Client</h3>
  <p>Click the button below to load your active member profile statistics.</p>
  
  <div style="margin: 15px 0;">
    <button id="api-fetch-btn" style="padding: 8px 16px; background: var(--accent); color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold;">
      Get Profile (ID: 5)
    </button>
  </div>
  
  <div id="api-result-box" style="padding: 12px; background: var(--code-bg); border-radius: 4px; border: 1px solid var(--border); font-family: var(--mono); font-size: 14px; text-align: left; min-height: 50px;">
    Click button to trigger API request...
  </div>
</div>`,
      networkRequests: [
        {
          method: 'GET',
          url: '/api/users/profile?id=5',
          status: 200,
          headers: {},
          responseHeaders: { 'Content-Type': 'application/json' },
          responseBody: JSON.stringify({ id: 5, name: 'Guest User', role: 'member' })
        }
      ],
      cookies: {},
      localStorage: {},
      sessionStorage: {},
      sources: {},
      filesystem: {},
      sandboxInstruction: 'Click "Get Profile" and notice it calls /api/users/profile?id=5. Go to the Terminal and run "curl /api/users/profile?id=1" to bypass frontend restrictions and retrieve the admin flag.'
    }
  },
  {
    id: 'sqli',
    title: '10. SQL Injection (Authentication Bypass)',
    difficulty: 'Hard',
    category: 'SQL Injection',
    shortDesc: 'Inject SQL queries into inputs to bypass login authentications and dump flag tables.',
    concept: `### SQL Injection (SQLi)
SQL Injection is a vulnerability where an attacker can manipulate database queries by injecting malicious SQL code into input fields.

### Authentication Bypass
Consider a vulnerable backend login query:
\`\`\`sql
SELECT * FROM users WHERE username = '\${username}' AND password = '\${password}'
\`\`\`
If you input the username:
\`admin' OR '1'='1\`

The query becomes:
\`\`\`sql
SELECT * FROM users WHERE username = 'admin' OR '1'='1' AND password = '...'
\`\`\`
Since \`'1'='1'\` is always true, the entire query evaluates to true. The database ignores password validation and returns the administrator's record.

Alternatively, you can comment out the rest of the query using SQL comment characters (\`--\` in SQLite/PostgreSQL, \`#\` in MySQL):
Username: \`admin' --\`

The query becomes:
\`\`\`sql
SELECT * FROM users WHERE username = 'admin' --' AND password = '...'
\`\`\`
Everything after \`--\` is treated as a comment and ignored, logging you in as admin without needing a password.`,
    ctfRealWorld: `SQL Injection is a classic CTF challenge. You are presented with a login form or a search bar. By inputting special characters like single quotes (\`'\`), double quotes (\`"\`), or dashes (\`--\`), you test if the application returns a database error, then exploit it to bypass authentication or dump arbitrary database rows.`,
    walkthrough: `1. Look at the Sandbox login form.
2. In the **Username** field, type:
   \`admin' --\`
3. Leave the **Password** field completely blank.
4. Click **Log In**.
5. The simulated query runs:
   \`SELECT * FROM users WHERE username = 'admin' --' AND password = ''\`
6. The query succeeds and logs you in as the \`admin\` user, revealing the flag:
   \`CTF{sqli_auth_bypass_success}\`!`,
    flag: 'CTF{sqli_auth_bypass_success}',
    sandboxState: {
      htmlContent: `<div class="sandbox-container">
  <h3>Database Authentication Portal</h3>
  <p>Enter administrative credentials. Concatenated queries execute directly against SQLite.</p>
  
  <form id="sqli-form" onsubmit="return false;" style="display: flex; flex-direction: column; gap: 10px; max-width: 300px; margin: 0 auto; text-align: left;">
    <div>
      <label style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 4px;">Username</label>
      <input type="text" id="sqli-username" placeholder="admin" style="width: 100%; padding: 8px; border: 1px solid var(--border); border-radius: 4px; background: var(--code-bg); color: var(--text-h); box-sizing: border-box;">
    </div>
    <div>
      <label style="display: block; font-size: 13px; font-weight: bold; margin-bottom: 4px;">Password</label>
      <input type="password" id="sqli-password" placeholder="••••••••" style="width: 100%; padding: 8px; border: 1px solid var(--border); border-radius: 4px; background: var(--code-bg); color: var(--text-h); box-sizing: border-box;">
    </div>
    <button id="sqli-submit" style="margin-top: 10px; padding: 10px; background: var(--accent); color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; text-align: center;">
      Log In
    </button>
  </form>
  
  <div id="sqli-feedback" style="margin-top: 15px; font-size: 14px; color: #ef4444; min-height: 20px; font-family: var(--mono); text-align: center;"></div>
</div>`,
      networkRequests: [],
      cookies: {},
      localStorage: {},
      sessionStorage: {},
      sources: {},
      filesystem: {},
      sandboxInstruction: 'Input a SQL injection auth bypass payload (e.g. "admin\' --" or "admin\' OR \'1\'=\'1") in the Username field, leave the Password field blank, and click Log In.'
    }
  }
];
