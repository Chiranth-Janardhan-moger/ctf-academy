# Challenge 1 Solution: Authentication Brute Force (Dictionary Attack)

This guide provides the complete solution walkthrough for **Challenge 1: Authentication Brute Force (Dictionary Attack)** in the AppSec Academy portal.

---

## 📊 Challenge Metadata
*   **Vulnerability Type**: Authentication Bypass via Brute Force / Dictionary Attack
*   **Target Endpoint**: `/api/login` (POST request)
*   **Default Username**: `admin`
*   **Correct Password**: `security_rockstar_99`
*   **Flag Retrieved**: `CTF{brute_force_dictionary_success_77a}`

---

## 🛠️ Solution Methods

You can solve this challenge using three different techniques supported by the simulator:

### Method 1: Manual Web Form Entry (Simplest)
1. In the **Vulnerability Laboratory** pane, look at the **Wordlist (credentials.txt)** scrollbox on the right.
2. Observe the list of 20 credentials. They are listed in `username:password` format.
3. Manually test the passwords from the list in the login form on the left.
4. When you enter the following combination:
   *   **Username**: `admin`
   *   **Password**: `security_rockstar_99`
5. Click **Log In**.
6. The dashboard will authenticate you and print the flag below the form.

---

### Method 2: WSL Terminal curl Query (Automated)
Instead of typing passwords into the form manually, you can use the built-in terminal console to query the authentication endpoint directly:

1. Click on the **WSL Terminal** tab in the bottom workspace panel.
2. Confirm the directory contents by listing files:
   ```bash
   ls
   ```
   *Output: `credentials.txt   README.txt`*
3. Read the wordlist to inspect the credentials:
   ```bash
   cat credentials.txt
   ```
4. Query the authentication backend using the `curl` utility by testing the correct password payload in a JSON POST body:
   ```bash
   curl -X POST /api/login -d '{"username":"admin","password":"security_rockstar_99"}'
   ```
5. The API returns a successful response containing the flag:
   ```json
   {
     "success": true,
     "message": "Login successful!",
     "flag": "CTF{brute_force_dictionary_success_77a}"
   }
   ```

---

### Method 3: Browser DevTools Network Inspection
You can analyze request structures and verify login attempts:
1. Open the **Browser DevTools** simulator at the bottom.
2. Go to the **Network** tab.
3. Submit a dummy login in the form (e.g., `admin` / `password123`).
4. A network request row appears: `POST /api/login 401`.
5. Click on the request row in the table to open the detailed inspector panel.
6. Review the **Response Body** payload to understand server feedback:
   ```json
   {
     "error": "Invalid credentials. Access Denied."
   }
   ```
7. Once you find the correct password from the wordlist, submit it in the form. A new request row appears: `POST /api/login 200`. Inspect the response to extract the flag.

---

## 🏁 Flag Submission
Copy the flag:
```text
CTF{brute_force_dictionary_success_77a}
```
Paste it into the **Submit Security Flag** field in the Laboratory dashboard and click **Verify Flag** to complete the challenge!
