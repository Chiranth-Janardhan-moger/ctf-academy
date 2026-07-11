import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { CHALLENGES, type Challenge } from './data/challenges';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import FlagSubmission from './components/FlagSubmission';
import SandboxManager from './components/sandboxes/SandboxManager';

function App() {
  const [activeChallenge, setActiveChallenge] = useState<Challenge>(CHALLENGES[0]);
  const [solvedChallenges, setSolvedChallenges] = useState<string[]>(() => {
    const saved = localStorage.getItem('solved_challenges');
    return saved ? JSON.parse(saved) : [];
  });
  
  // Submission fields
  const [submissionFlag, setSubmissionFlag] = useState('');
  const [submissionFeedback, setSubmissionFeedback] = useState<{ status: 'success' | 'error' | null, text: string }>({ status: null, text: '' });
  const [showSuccessOverlay, setShowSuccessOverlay] = useState(false);
  
  // Custom sandbox states
  const [bruteforceUsername, setBruteforceUsername] = useState('admin');
  const [bruteforcePassword, setBruteforcePassword] = useState('');
  const [bruteforceFeedback, setBruteforceFeedback] = useState('');
  
  const [devtoolsShowPart2, setDevtoolsShowPart2] = useState(false);
  const [cookieRole, setCookieRole] = useState('guest');
  
  const [pinInput, setPinInput] = useState('');
  const [pinFeedback, setPinFeedback] = useState('');
  
  const [sqliUsername, setSqliUsername] = useState('');
  const [sqliPassword, setSqliPassword] = useState('');
  const [sqliFeedback, setSqliFeedback] = useState('');
  
  const [checkoutFeedback, setCheckoutFeedback] = useState('');
  
  // Sidebar collapsible state
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Sync state and run triggers when challenge changes
  useEffect(() => {
    setSubmissionFlag('');
    setSubmissionFeedback({ status: null, text: '' });
    
    // Reset custom sandbox inputs
    setBruteforceUsername('admin');
    setBruteforcePassword('');
    setBruteforceFeedback('');
    setDevtoolsShowPart2(false);
    setPinInput('');
    setPinFeedback('');
    setSqliUsername('');
    setSqliPassword('');
    setSqliFeedback('');
    setCheckoutFeedback('');

    // --- Challenge 5: Cookies setup ---
    if (activeChallenge.id === 'cookies') {
      if (!document.cookie.includes('auth_role=')) {
        document.cookie = "auth_role=guest; path=/";
      }
      
      const checkCookie = () => {
        const match = document.cookie.match(/(?:^|; )auth_role=([^;]*)/);
        const role = match ? decodeURIComponent(match[1]) : 'guest';
        setCookieRole(role);
      };
      
      checkCookie();
      const interval = setInterval(checkCookie, 500);
      return () => clearInterval(interval);
    }

    // --- Challenge 6: Storage setup ---
    if (activeChallenge.id === 'storage') {
      localStorage.setItem('secret_backup_flag', 'CTF{local_storage_secrets_are_bad}');
      sessionStorage.setItem('temp_session_token', 'tok_77a288c3f9');
    }

    // --- Challenge 7: Javascript Globals setup ---
    if (activeChallenge.id === 'js') {
      (window as any).bypassAuth = false;
      (window as any).correctPin = "9852";
      (window as any).api_flag = "CTF{js_console_variable_tampering_992}";
    }
  }, [activeChallenge]);

  // Bind click listener for Challenge 2 (DOM Inspection) button
  useEffect(() => {
    if (activeChallenge.id === 'devtools') {
      const btn = document.getElementById('flag-btn');
      const handleBtnClick = () => {
        setDevtoolsShowPart2(true);
      };
      btn?.addEventListener('click', handleBtnClick);
      return () => {
        btn?.removeEventListener('click', handleBtnClick);
      };
    }
  }, [activeChallenge, devtoolsShowPart2]);

  // Save solved state
  const saveSolved = (id: string) => {
    if (!solvedChallenges.includes(id)) {
      const updated = [...solvedChallenges, id];
      setSolvedChallenges(updated);
      localStorage.setItem('solved_challenges', JSON.stringify(updated));
      setShowSuccessOverlay(true);
    }
  };

  // Reset progress helper
  const resetProgress = () => {
    if (window.confirm('Are you sure you want to reset all challenge progress?')) {
      setSolvedChallenges([]);
      localStorage.removeItem('solved_challenges');
    }
  };

  // Flag submit handler
  const handleFlagSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submissionFlag.trim() === activeChallenge.flag) {
      setSubmissionFeedback({ status: 'success', text: 'Correct Flag! Challenge Solved.' });
      saveSolved(activeChallenge.id);
    } else {
      setSubmissionFeedback({ status: 'error', text: 'Incorrect Flag. Try again!' });
    }
  };

  // Download credentials helper (Challenge 1)
  const handleDownloadCredentials = () => {
    const fileContent = `admin:password123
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
admin:password`;

    const blob = new Blob([fileContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'credentials.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Action: Challenge 1 Brute Force login
  const handleBruteforceSubmit = async () => {
    setBruteforceFeedback('Authenticating...');
    try {
      const resp = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: bruteforceUsername, password: bruteforcePassword })
      });
      const data = await resp.json();
      if (resp.ok && data.success) {
        setBruteforceFeedback(`Success! Logged in as administrator.\nFlag: ${data.flag}`);
      } else {
        setBruteforceFeedback(`Error: ${data.error || 'Invalid credentials'}`);
      }
    } catch (e) {
      setBruteforceFeedback('Error: Failed to connect to server API.');
    }
  };

  // Action: Challenge 4 HTTP Headers referer check
  const handleAdminCheck = async () => {
    const box = document.getElementById('http-response-box');
    if (box) box.innerText = 'Sending HTTP request to /api/admin...';
    
    try {
      const resp = await fetch('/api/admin');
      const clue = resp.headers.get('X-Clue') || 'Not Found';
      const data = await resp.json();
      
      if (box) {
        box.innerHTML = `<strong>Status:</strong> ${resp.status}<br/>` +
          `<strong>Clue Header (X-Clue):</strong> <code>${clue}</code><br/>` +
          `<strong>Body:</strong> ${JSON.stringify(data)}`;
      }
    } catch (e) {
      if (box) box.innerText = 'Error: Failed to connect to server API.';
    }
  };

  // Action: Challenge 5 Cookies Refresh
  const handleCookieRefresh = () => {
    const match = document.cookie.match(/(?:^|; )auth_role=([^;]*)/);
    const role = match ? decodeURIComponent(match[1]) : 'guest';
    setCookieRole(role);
    if (role === 'admin') {
      alert('Access Granted! Administrator cookie role verified.');
    } else {
      alert('Access Denied. Current cookie value: ' + role);
    }
  };

  // Action: Challenge 7 PIN submit
  const handlePINSubmit = () => {
    const isBypassed = (window as any).bypassAuth === true;
    if (pinInput === "9852" || isBypassed) {
      setPinFeedback(`Success! Flag: ${(window as any).api_flag}`);
    } else {
      setPinFeedback('Invalid PIN. Access Denied.');
    }
  };

  // Action: Challenge 8 Burp shopping checkout
  const handlePurchaseFlag = async () => {
    setCheckoutFeedback('Processing checkout...');
    try {
      const resp = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ item: 'flag', price: 999, quantity: 1 })
      });
      const data = await resp.json();
      if (resp.ok && data.success) {
        setCheckoutFeedback(`Success! Flag: ${data.flag}`);
      } else {
        setCheckoutFeedback(`Error: ${data.error || 'Checkout failed.'}`);
      }
    } catch (e) {
      setCheckoutFeedback('Error: Failed to connect to checkout API.');
    }
  };

  // Action: Challenge 10 API testing
  const handleAPIFetch = async () => {
    const box = document.getElementById('api-result-box');
    if (box) box.innerText = 'Calling API...';
    
    try {
      const resp = await fetch('/api/users/profile?id=5');
      const data = await resp.json();
      if (box) {
        box.innerHTML = `<strong>Endpoint:</strong> /api/users/profile?id=5<br/><strong>Response:</strong><pre style="margin: 5px 0 0 0; background: var(--code-bg); border: 1px solid var(--border-muted);">${JSON.stringify(data)}</pre>`;
      }
    } catch (e) {
      if (box) box.innerText = 'Error calling API.';
    }
  };

  // Action: Challenge 11 SQLi Submit
  const handleSQLiSubmit = async () => {
    setSqliFeedback('Authenticating...');
    try {
      const resp = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: sqliUsername, password: sqliPassword })
      });
      const data = await resp.json();
      if (resp.ok && data.success) {
        setSqliFeedback(`Success! ${data.message}\nFlag: ${data.flag}`);
      } else {
        setSqliFeedback(`Error: ${data.error || 'Authentication Failed'}`);
      }
    } catch (e) {
      setSqliFeedback('Error: Failed to connect to authentication API.');
    }
  };

  return (
    <>
      <Header 
        solvedCount={solvedChallenges.length} 
        totalCount={CHALLENGES.length} 
        onReset={resetProgress} 
      />

      <div className="dashboard-container">
        <Sidebar 
          challenges={CHALLENGES} 
          activeId={activeChallenge.id} 
          solvedChallenges={solvedChallenges} 
          onSelect={setActiveChallenge} 
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        <main className="workspace">
          <div className="scrollable-content" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px', width: '100%', boxSizing: 'border-box' }}>
            
            {/* Question Details Card */}
            <div style={{ background: 'var(--bg-panel)', border: '1px solid var(--border-muted)', borderRadius: '12px', padding: '24px', textAlign: 'left', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)' }}>{activeChallenge.title}</h2>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span className={`badge ${activeChallenge.difficulty.toLowerCase()}`}>{activeChallenge.difficulty}</span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 'bold', padding: '2px 8px', borderRadius: '4px', background: 'var(--bg-dark)', color: 'var(--text-secondary)' }}>{activeChallenge.category}</span>
                </div>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5', margin: '0 0 16px 0' }}>
                {activeChallenge.shortDesc}
              </p>
              <div style={{ padding: '16px', background: 'var(--bg-darker)', borderRadius: '8px', borderLeft: '4px solid var(--accent-purple)' }}>
                <strong style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--accent-purple)', display: 'block', marginBottom: '4px', letterSpacing: '0.05em' }}>Flag Objective:</strong>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{activeChallenge.sandboxState.sandboxInstruction}</span>
              </div>
            </div>

            {/* Sandbox Card */}
            <div className="sandbox-frame">
              <SandboxManager
                activeChallenge={activeChallenge}
                
                bruteforceUsername={bruteforceUsername}
                setBruteforceUsername={setBruteforceUsername}
                bruteforcePassword={bruteforcePassword}
                setBruteforcePassword={setBruteforcePassword}
                bruteforceFeedback={bruteforceFeedback}
                onBruteforceSubmit={handleBruteforceSubmit}
                onDownloadWordlist={handleDownloadCredentials}
                
                devtoolsShowPart2={devtoolsShowPart2}
                
                onHttpCheckStatus={handleAdminCheck}
                
                cookieRole={cookieRole}
                onCookieRefresh={handleCookieRefresh}
                
                pinInput={pinInput}
                setPinInput={setPinInput}
                pinFeedback={pinFeedback}
                onPINSubmit={handlePINSubmit}
                
                checkoutFeedback={checkoutFeedback}
                onPurchaseFlag={handlePurchaseFlag}
                
                onApiFetch={handleAPIFetch}
                
                sqliUsername={sqliUsername}
                setSqliUsername={setSqliUsername}
                sqliPassword={sqliPassword}
                setSqliPassword={setSqliPassword}
                sqliFeedback={sqliFeedback}
                onSQLiSubmit={handleSQLiSubmit}
              />
            </div>

            {/* Flag Submission Card */}
            <FlagSubmission 
              submissionFlag={submissionFlag} 
              setSubmissionFlag={setSubmissionFlag} 
              onSubmit={handleFlagSubmit} 
              feedback={submissionFeedback} 
            />

          </div>
        </main>
      </div>

      {showSuccessOverlay && (
        <div className="success-overlay" onClick={() => setShowSuccessOverlay(false)}>
          <div className="success-card" onClick={(e) => e.stopPropagation()}>
            <div className="success-icon">🏆</div>
            <h3>Challenge Solved!</h3>
            <p>You have successfully decoded the flags and solved this security concept sandbox. +100 XP gained!</p>
            <button 
              className="btn-primary" 
              onClick={() => {
                setShowSuccessOverlay(false);
                const currentIndex = CHALLENGES.findIndex(c => c.id === activeChallenge.id);
                if (currentIndex < CHALLENGES.length - 1) {
                  setActiveChallenge(CHALLENGES[currentIndex + 1]);
                }
              }}
            >
              Continue to Next Challenge <ArrowRight size={16} style={{ display: 'inline', marginLeft: '4px', verticalAlign: 'middle' }} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
