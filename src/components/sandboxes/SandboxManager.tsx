import React from 'react';
import BruteforceSandbox from './BruteforceSandbox';
import DevtoolsSandbox from './DevtoolsSandbox';
import HttpSandbox from './HttpSandbox';
import CookiesSandbox from './CookiesSandbox';
import StorageSandbox from './StorageSandbox';
import JsSandbox from './JsSandbox';
import BurpSandbox from './BurpSandbox';
import CryptoSandbox from './CryptoSandbox';
import ApiSandbox from './ApiSandbox';
import SqliSandbox from './SqliSandbox';
import { type Challenge } from '../../data/challenges';

interface SandboxManagerProps {
  activeChallenge: Challenge;
  
  // Challenge 1: Bruteforce
  bruteforceUsername: string;
  setBruteforceUsername: (u: string) => void;
  bruteforcePassword: string;
  setBruteforcePassword: (p: string) => void;
  bruteforceFeedback: string;
  onBruteforceSubmit: () => void;
  onDownloadWordlist: () => void;
  
  // Challenge 2: DevTools
  devtoolsShowPart2: boolean;
  
  // Challenge 4: HTTP
  onHttpCheckStatus: () => void;
  
  // Challenge 5: Cookies
  cookieRole: string;
  onCookieRefresh: () => void;
  
  // Challenge 7: JS Inspection
  pinInput: string;
  setPinInput: (p: string) => void;
  pinFeedback: string;
  onPINSubmit: () => void;
  
  // Challenge 8: Burp / Checkout
  checkoutFeedback: string;
  onPurchaseFlag: () => void;
  
  // Challenge 10: IDOR API
  onApiFetch: () => void;
  
  // Challenge 11: SQLi
  sqliUsername: string;
  setSqliUsername: (u: string) => void;
  sqliPassword: string;
  setSqliPassword: (p: string) => void;
  sqliFeedback: string;
  onSQLiSubmit: () => void;
}

export const SandboxManager: React.FC<SandboxManagerProps> = ({
  activeChallenge,
  
  bruteforceUsername,
  setBruteforceUsername,
  bruteforcePassword,
  setBruteforcePassword,
  bruteforceFeedback,
  onBruteforceSubmit,
  onDownloadWordlist,
  
  devtoolsShowPart2,
  
  onHttpCheckStatus,
  
  cookieRole,
  onCookieRefresh,
  
  pinInput,
  setPinInput,
  pinFeedback,
  onPINSubmit,
  
  checkoutFeedback,
  onPurchaseFlag,
  
  onApiFetch,
  
  sqliUsername,
  setSqliUsername,
  sqliPassword,
  setSqliPassword,
  sqliFeedback,
  onSQLiSubmit
}) => {
  switch (activeChallenge.id) {
    case 'bruteforce':
      return (
        <BruteforceSandbox
          username={bruteforceUsername}
          setUsername={setBruteforceUsername}
          password={bruteforcePassword}
          setPassword={setBruteforcePassword}
          feedback={bruteforceFeedback}
          onSubmit={onBruteforceSubmit}
          onDownloadWordlist={onDownloadWordlist}
          wordlistContent={activeChallenge.sandboxState.filesystem['/home/user']?.[0]?.content || ''}
        />
      );
    case 'devtools':
      return <DevtoolsSandbox showPart2={devtoolsShowPart2} />;
    case 'http':
      return <HttpSandbox onCheckStatus={onHttpCheckStatus} />;
    case 'cookies':
      return <CookiesSandbox cookieRole={cookieRole} onRefresh={onCookieRefresh} />;
    case 'storage':
      return <StorageSandbox />;
    case 'js':
      return (
        <JsSandbox
          pinInput={pinInput}
          setPinInput={setPinInput}
          pinFeedback={pinFeedback}
          onSubmit={onPINSubmit}
        />
      );
    case 'burp':
      return <BurpSandbox checkoutFeedback={checkoutFeedback} onPurchase={onPurchaseFlag} />;
    case 'crypto':
      return <CryptoSandbox />;
    case 'api':
      return <ApiSandbox onFetch={onApiFetch} />;
    case 'sqli':
      return (
        <SqliSandbox
          username={sqliUsername}
          setUsername={setSqliUsername}
          password={sqliPassword}
          setPassword={setSqliPassword}
          feedback={sqliFeedback}
          onSubmit={onSQLiSubmit}
        />
      );
    default:
      return <div style={{ padding: '20px' }}>Loading sandbox...</div>;
  }
};
export default SandboxManager;
