import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, CreditCard, ShieldCheck, ArrowLeft, RefreshCw, CheckCircle2 } from "lucide-react";

interface PaymentGatewayProps {
  plan: {
    name: string;
    type: string;
    price: string;
  };
  onClose: () => void;
  onSuccess: () => void;
}

export function PaymentGateway({ plan, onClose, onSuccess }: PaymentGatewayProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate cryptographic checkout process
    await new Promise(r => setTimeout(r, 2000));
    setIsProcessing(false);
    setIsDone(true);
    await new Promise(r => setTimeout(r, 1500));
    onSuccess();
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-24 bg-sentinel-bg">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full bg-sentinel-surface border border-sentinel-border p-8 lg:p-12 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-sentinel-gold/30" />
        
        <button 
          onClick={onClose}
          className="absolute top-6 left-6 text-sentinel-muted hover:text-white transition-colors flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest"
        >
          <ArrowLeft className="w-3 h-3" /> Back
        </button>

        <AnimatePresence mode="wait">
          {!isDone ? (
            <motion.div 
              key="checkout"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-10"
            >
              <div className="text-center space-y-2 pt-4">
                <h2 className="text-2xl font-bold text-white uppercase tracking-tighter">Secure Checkout</h2>
                <p className="text-[10px] text-sentinel-muted uppercase tracking-[0.4em] font-mono">NODE_TX_ENCRYPTION: ACTIVE</p>
              </div>

              {/* Plan Summary */}
              <div className="bg-black/40 border border-sentinel-border p-6 rounded-sm">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[9px] text-sentinel-muted uppercase font-bold tracking-widest">{plan.type}</span>
                    <h3 className="text-lg font-bold text-white uppercase">{plan.name}</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-sentinel-gold font-mono">{plan.price}</div>
                    <div className="text-[9px] text-sentinel-muted uppercase font-mono">Billed Monthly</div>
                  </div>
                </div>
              </div>

              {/* Dummy Credit Card Form */}
              <form onSubmit={handleCheckout} className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase font-bold text-sentinel-muted tracking-widest px-1">Operator Card Identity</label>
                    <div className="relative">
                      <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sentinel-muted" />
                      <input 
                        required
                        type="text" 
                        placeholder="4444 4444 4444 4444" 
                        className="w-full bg-black border border-sentinel-border p-4 pl-12 text-sm text-white font-mono focus:outline-none focus:border-sentinel-gold/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase font-bold text-sentinel-muted tracking-widest px-1">Exp Date</label>
                      <input 
                        required
                        type="text" 
                        placeholder="MM/YY" 
                        className="w-full bg-black border border-sentinel-border p-4 text-sm text-white font-mono focus:outline-none focus:border-sentinel-gold/50 transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase font-bold text-sentinel-muted tracking-widest px-1">Node CVV</label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sentinel-muted" />
                        <input 
                          required
                          type="password" 
                          placeholder="***" 
                          className="w-full bg-black border border-sentinel-border p-4 pl-12 text-sm text-white font-mono focus:outline-none focus:border-sentinel-gold/50 transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <button 
                  disabled={isProcessing}
                  type="submit"
                  className="w-full py-5 bg-sentinel-gold text-black font-bold uppercase tracking-[0.3em] text-[11px] hover:bg-white transition-all flex items-center justify-center gap-3 relative overflow-hidden"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-black" />
                      ENCRYPTING TRANSACTION...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      [ SECURE CRYPTOGRAPHIC CHECKOUT ]
                    </>
                  )}
                </button>
              </form>

              <div className="text-center pt-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-sentinel-primary/10 border border-sentinel-primary/20 rounded-full">
                  <ShieldCheck className="w-3 h-3 text-sentinel-primary" />
                  <span className="text-[8px] font-bold text-sentinel-primary uppercase tracking-widest">PCI-DSS Compliant Infrastructure</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12 flex flex-col items-center justify-center text-center space-y-6"
            >
              <div className="w-20 h-20 bg-sentinel-primary/10 border border-sentinel-primary/30 rounded-full flex items-center justify-center">
                 <CheckCircle2 className="w-10 h-10 text-sentinel-primary" />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-bold text-white uppercase tracking-tighter">Auth Authorized</h2>
                <p className="text-xs text-sentinel-muted font-mono uppercase tracking-[0.2em]">Transaction broadcasted to global hash ledger</p>
              </div>
              <div className="font-mono text-[9px] text-sentinel-primary">
                TX_ID: {Math.random().toString(36).substring(7).toUpperCase()}...{Math.random().toString(36).substring(7).toUpperCase()}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
