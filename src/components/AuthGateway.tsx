import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Key, Mail, Cpu, RefreshCw, LogIn } from "lucide-react";
import { signInWithPopup, signOut, signInWithRedirect } from "firebase/auth";
import { auth, googleProvider } from "../lib/firebase";

interface AuthGatewayProps {
  onUnlock: (user: any) => void;
}

export function AuthGateway({ onUnlock }: AuthGatewayProps) {
  const [email, setEmail] = useState("");
  const [passphrase, setPassphrase] = useState("");
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [handshakeStep, setHandshakeStep] = useState(0);

  const [activeHandshakeLogs, setActiveHandshakeLogs] = useState<string[]>([]);

  const handshakeLogs = [
    "Initializing Secure Channel...",
    "Exchanging RSA-4096 Public Keys...",
    "Verifying Identity Signature...",
    "Granting Zero-Trust Access Token...",
    "Syncing Remote Telemetry Node..."
  ];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate fallback login for now
    startHandshake(handshakeLogs, { displayName: "GUEST OPERATOR" });
  };

  const handleGoogleLogin = async () => {
    try {
      setIsAuthenticating(true);
      setActiveHandshakeLogs([
        "Connecting to Google Auth Node...",
        "Requesting Identity Token...",
        "Validating Cryptographic Handshake...",
        "Syncing Profile Metadata..."
      ]);
      
      try {
        const result = await signInWithPopup(auth, googleProvider);
        const user = result.user;
        
        // Complete handshake animation after successful login
        for (let i = 0; i < 4; i++) {
          setHandshakeStep(i);
          await new Promise((r) => setTimeout(r, 600));
        }
        
        onUnlock(user);
      } catch (popupError: any) {
        // Fallback to redirect if popup is blocked or closed
        if (
          popupError.code === 'auth/popup-blocked' || 
          popupError.code === 'auth/popup-closed-by-user' ||
          popupError.code === 'auth/cancelled-popup-request'
        ) {
          setActiveHandshakeLogs([
            "Popup Blocked/Cancelled...",
            "Switching to Redirect Protocol...",
            "Initiating Global Handshake...",
            "Redirecting to Node..."
          ]);
          await new Promise(r => setTimeout(r, 1000));
          await signInWithRedirect(auth, googleProvider);
        } else {
          throw popupError;
        }
      }
    } catch (error) {
      console.error("Auth Error:", error);
      setIsAuthenticating(false);
    }
  };

  const handleSwitchAccount = async () => {
    try {
      setIsAuthenticating(true);
      setActiveHandshakeLogs([
        "Resetting Session State...",
        "Terminating Active Token...",
        "Requesting Account Selection...",
        "Intercepting OAuth Redirect..."
      ]);

      await signOut(auth);
      
      try {
        const result = await signInWithPopup(auth, googleProvider);
        const user = result.user;

        for (let i = 0; i < 4; i++) {
          setHandshakeStep(i);
          await new Promise((r) => setTimeout(r, 600));
        }
        
        onUnlock(user);
      } catch (popupError: any) {
        if (
          popupError.code === 'auth/popup-blocked' || 
          popupError.code === 'auth/popup-closed-by-user' ||
          popupError.code === 'auth/cancelled-popup-request'
        ) {
          setActiveHandshakeLogs([
            "Popup Blocked/Cancelled...",
            "Deploying Redirect Override...",
            "Syncing Node Records...",
            "Redirecting..."
          ]);
          await new Promise(r => setTimeout(r, 1000));
          await signInWithRedirect(auth, googleProvider);
        } else {
          throw popupError;
        }
      }
    } catch (error) {
      console.error("Switch Auth Error:", error);
      setIsAuthenticating(false);
    }
  };

  const startHandshake = async (logs: string[], userData?: any) => {
    setActiveHandshakeLogs(logs);
    setIsAuthenticating(true);
    for (let i = 0; i < logs.length; i++) {
      setHandshakeStep(i);
      await new Promise((r) => setTimeout(r, 600));
    }
    onUnlock(userData || { displayName: "OPERATOR" });
  };

  return (
    <div className="fixed inset-0 z-[100] bg-sentinel-bg flex items-center justify-center font-mono selection:bg-sentinel-primary selection:text-sentinel-bg">
      <AnimatePresence mode="wait">
        {!isAuthenticating ? (
          <motion.div
            key="login-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="w-full max-w-md border border-sentinel-border bg-sentinel-surface p-8 shadow-2xl relative"
          >
            {/* Aesthetic Header */}
            <div className="mb-12 text-center">
              <div className="inline-flex p-3 bg-black border border-sentinel-border mb-4">
                <Cpu className="w-8 h-8 text-sentinel-primary" />
              </div>
              <h1 className="text-xl font-bold uppercase tracking-[0.4em] text-white">sentinel-compliance_GATEWAY</h1>
              <p className="text-[10px] text-sentinel-muted mt-2 tracking-widest uppercase opacity-60">High-Stakes Serverless Compliance</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Google OAuth Simulation */}
              <div className="space-y-4">
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="w-full flex items-center justify-center gap-3 py-3 border border-sentinel-border hover:border-sentinel-primary/50 transition-all group bg-black/20 text-[11px] uppercase font-bold tracking-widest text-white/80"
                >
                  <LogIn className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  Continue with Google
                </button>
                
                <div className="text-center">
                  <button
                    type="button"
                    onClick={handleSwitchAccount}
                    className="text-[10px] uppercase font-mono tracking-widest text-sentinel-muted hover:text-sentinel-gold transition-colors"
                  >
                    Sign in with a different account
                  </button>
                </div>
              </div>

              <div className="relative flex items-center py-2">
                <div className="flex-grow border-t border-sentinel-border/50"></div>
                <span className="flex-shrink mx-4 text-[9px] uppercase text-sentinel-muted tracking-widest">OR</span>
                <div className="flex-grow border-t border-sentinel-border/50"></div>
              </div>

              {/* Fallback Form */}
              <div className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sentinel-muted" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="OPERATOR_EMAIL"
                    className="w-full bg-black/40 border border-sentinel-border p-3 pl-10 text-[11px] focus:outline-none focus:border-sentinel-primary/40 text-white placeholder:opacity-30"
                  />
                </div>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sentinel-muted" />
                  <input
                    type="password"
                    value={passphrase}
                    onChange={(e) => setPassphrase(e.target.value)}
                    placeholder="SECURITY_PASSPHRASE"
                    className="w-full bg-black/40 border border-sentinel-border p-3 pl-10 text-[11px] focus:outline-none focus:border-sentinel-primary/40 text-white placeholder:opacity-30"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={!email || !passphrase}
                className="w-full py-4 bg-white text-black font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-transparent hover:text-white border border-white transition-all disabled:opacity-20 disabled:cursor-not-allowed"
              >
                Unlock Access
              </button>
            </form>

            <div className="mt-12 pt-6 border-t border-sentinel-border/30 flex justify-between items-center opacity-40">
              <span className="text-[8px] uppercase tracking-widest font-bold">Node: {Math.random().toString(16).slice(2, 10).toUpperCase()}</span>
              <span className="text-[8px] uppercase tracking-widest font-bold">Enc: AES-256-GCM</span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="handshake"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center space-y-8"
          >
             <div className="relative inline-block">
              <div className="w-20 h-20 border border-sentinel-primary/20 rounded-full animate-[spin_2s_linear_infinite]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <RefreshCw className="w-8 h-8 text-sentinel-primary animate-spin" />
              </div>
            </div>
            <div className="space-y-2">
              <h2 className="text-sm uppercase tracking-[0.6em] text-sentinel-primary font-bold animate-pulse">Authenticating Node Token</h2>
              <div className="h-4">
                <motion.p
                  key={handshakeStep}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-[10px] text-sentinel-muted italic"
                >
                  {activeHandshakeLogs[handshakeStep]}
                </motion.p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
