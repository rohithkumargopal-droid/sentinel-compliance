import React from "react";
import { motion } from "motion/react";
import { Cpu, Coins, ShieldCheck, XCircle, Terminal, Book, Server, Network, CreditCard, ChevronRight, Key, Calendar, Gift } from "lucide-react";

interface DocumentationViewProps {
  onClose: () => void;
}

export function DocumentationView({ onClose }: DocumentationViewProps) {
  return (
    <div className="flex-1 bg-[#050505] overflow-y-auto">
      <div className="max-w-5xl mx-auto p-8 lg:p-16 relative">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-16 border-b border-[#334155] pb-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Book className="w-5 h-5 text-sentinel-gold" />
              <h1 className="text-3xl font-bold text-white uppercase tracking-tighter">sentinel-compliance Documentation</h1>
            </div>
            <p className="text-[10px] text-sentinel-muted uppercase font-mono tracking-[0.4em]">Integrated Intelligence & Enforcement Handbook v3.4.0</p>
          </div>
          
          <button 
            onClick={onClose}
            className="hidden md:flex items-center gap-2 px-4 py-2 border border-white/20 text-[10px] font-bold text-white uppercase tracking-widest hover:bg-white hover:text-black transition-all cursor-pointer"
          >
            [ CLOSE / RETURN TO ACTIVE FRAME ] <XCircle className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Close Button */}
        <button 
          onClick={onClose}
          className="md:hidden fixed top-24 right-8 z-[70] bg-black border border-white/20 p-3 rounded-full shadow-xl"
        >
          <XCircle className="w-5 h-5 text-white" />
        </button>

        <div className="space-y-24">
          {/* Section 1: SYSTEM ARCHITECTURE */}
          <section id="architecture" className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-sentinel-primary/10 border border-sentinel-primary/30 flex items-center justify-center">
                <Network className="w-6 h-6 text-sentinel-primary" />
              </div>
              <h2 className="text-xl font-bold text-white uppercase tracking-widest">📡 System Architecture</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4 text-sentinel-muted text-[13px] leading-relaxed">
                <p>sentinel-compliance utilizes a zero-latency stream handler to synchronize infrastructure telemetry directly to the <span className="text-white font-bold">Gemini 3 Flash</span> cloud engine.</p>
                <p>Our distributed node network intercepts configuration payloads before deployment, evaluating them against SOC2 and ISO 27001 compliance vectors in real-time.</p>
                <div className="p-4 bg-white/[0.02] border-l-2 border-sentinel-primary font-mono text-[11px] text-white/70">
                  // Telemetry Stream Definition<br/>
                  protocol: mTLS 1.3 over TLS 1.3<br/>
                  encoding: Protobuf V3<br/>
                  latency: &lt; 450ms RTT
                </div>
              </div>
              <div className="border border-[#334155] p-6 bg-black/40">
                <h3 className="text-[10px] font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Server className="w-3 h-3 text-sentinel-primary" /> Core Service Stack
                </h3>
                <ul className="space-y-4">
                  {[
                    "Ingress Controller: NGINX Hyper-Route",
                    "Intelligence Layer: Google GenAI SDK",
                    "Active Ledger: LevelDB Cryptographic Logs",
                    "Gateway Auth: Firebase mTLS Integration"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-[11px] font-mono">
                      <ChevronRight className="w-3 h-3 text-sentinel-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Section 2: TOKEN ECONOMY */}
          <section id="economy" className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-sentinel-gold/10 border border-sentinel-gold/30 flex items-center justify-center">
                <Coins className="w-6 h-6 text-sentinel-gold" />
              </div>
              <h2 className="text-xl font-bold text-white uppercase tracking-widest">🪙 Token Economy Handbook</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { 
                  title: "Daily Login Bonus", 
                  desc: "Operators receive a mandatory +50 to +75 credit baseline for every 24h node cycle verification.",
                  icon: <Calendar className="w-4 h-4 text-sentinel-gold" />,
                  credits: "+50"
                },
                { 
                  title: "Referral Bounty", 
                  desc: "Broadcast your unique ID to secure 100 credits per successful operator induction.",
                  icon: <Gift className="w-4 h-4 text-sentinel-gold" />,
                  credits: "+1,000"
                },
                { 
                  title: "Premium Tiers", 
                  desc: "Upgrade to ELITE or FOUNDER nodes for uncapped multi-model execution limits.",
                  icon: <CreditCard className="w-4 h-4 text-sentinel-gold" />,
                  credits: "N/A"
                }
              ].map((item, idx) => (
                <div key={idx} className="p-6 border border-[#334155] bg-black/60 space-y-4 hover:border-sentinel-gold/30 transition-all">
                  <div className="flex items-center justify-between">
                    {item.icon}
                    <span className="text-[12px] font-mono font-bold text-sentinel-gold">{item.credits}</span>
                  </div>
                  <h3 className="text-[11px] font-bold text-white uppercase tracking-widest">{item.title}</h3>
                  <p className="text-[11px] text-sentinel-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: SECURE GATEWAY */}
          <section id="security" className="space-y-8 mb-20">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-sentinel-primary/10 border border-sentinel-primary/30 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-sentinel-primary" />
              </div>
              <h2 className="text-xl font-bold text-white uppercase tracking-widest">🛡️ Secure Gateway Enforcement</h2>
            </div>

            <div className="bg-[#0A0A0C] border border-[#334155] p-8 space-y-6">
              <div className="flex items-start gap-4">
                <Key className="w-5 h-5 text-sentinel-primary mt-1" />
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wide">OAuth Account Scoping</h3>
                  <p className="text-[12px] text-sentinel-muted leading-relaxed">To maintain strict multi-tenant isolation, sentinel-compliance enforces the `prompt: 'select_account'` parameter on all Google Auth requests.</p>
                </div>
              </div>

              <div className="p-6 bg-black border border-[#334155] font-mono text-[11px] space-y-2">
                <div className="text-sentinel-primary uppercase mb-2">// Forced Account Selection Implementation</div>
                <div className="text-white/80">const provider = new GoogleAuthProvider();</div>
                <div className="text-white/80">provider.setCustomParameters(&#123; <span className="text-sentinel-gold">prompt: 'select_account'</span> &#125;);</div>
                <div className="text-white/80">signInWithPopup(auth, provider);</div>
              </div>

              <p className="text-[10px] text-sentinel-muted italic">Failure to present the account chooser results in an immediate security exception and node suspension. Operators must manually verify their workspace identity before each session initialization.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
