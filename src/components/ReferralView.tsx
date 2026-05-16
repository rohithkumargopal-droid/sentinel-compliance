import React from "react";
import { motion } from "motion/react";
import { Gift, Share2, Users, Copy, CheckCircle2, Star, ShieldCheck } from "lucide-react";

export function ReferralView() {
  const [copied, setCopied] = React.useState(false);
  const referralCode = "SENTINEL-COMPLIANCE-X-7742";

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 p-8 lg:p-24 bg-sentinel-bg flex flex-col items-center">
      <div className="max-w-4xl w-full">
        <div className="mb-20 text-center space-y-4">
          <h1 className="text-4xl lg:text-5xl font-bold text-white uppercase tracking-tighter flex items-center justify-center gap-4">
            <Gift className="w-10 h-10 text-sentinel-gold" />
            Refer & Earn Terminal
          </h1>
          <p className="text-[11px] text-sentinel-muted uppercase tracking-[0.4em] font-mono leading-relaxed max-w-2xl mx-auto">
            Expand the sentinel-compliance network. Successful node onboarding rewards both parties with premium execution credits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-white/[0.02] border border-sentinel-border p-8 rounded-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Share2 className="w-24 h-24 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-white uppercase mb-6 flex items-center gap-2">
                <Star className="w-4 h-4 text-sentinel-gold" />
                Active Referral Node
              </h3>

              <div className="space-y-4">
                <label className="text-[9px] uppercase font-bold text-sentinel-muted tracking-widest">Your Unique Execution ID</label>
                <div className="flex gap-2">
                  <div className="flex-1 bg-black border border-sentinel-border p-4 font-mono text-white text-lg tracking-widest uppercase">
                    {referralCode}
                  </div>
                  <button 
                    onClick={handleCopy}
                    className="px-6 bg-sentinel-gold text-black font-bold uppercase text-[10px] tracking-widest flex items-center gap-2 hover:bg-white transition-all"
                  >
                    {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="mt-8 p-4 bg-sentinel-primary/5 border border-sentinel-primary/20 rounded-sm">
                <p className="text-xs text-sentinel-primary font-mono leading-relaxed">
                  Earn <span className="font-bold underline">100 CREDITS</span> for every operator who finishes their first diagnostic run using your ID.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div className="p-6 border border-sentinel-border bg-black/40 text-center space-y-2">
                  <div className="text-2xl font-bold text-white font-mono">12</div>
                  <div className="text-[8px] text-sentinel-muted uppercase tracking-widest">Total Refers</div>
               </div>
               <div className="p-6 border border-sentinel-border bg-black/40 text-center space-y-2">
                  <div className="text-2xl font-bold text-sentinel-gold font-mono">1,200</div>
                  <div className="text-[8px] text-sentinel-muted uppercase tracking-widest">Credits Earned</div>
               </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest border-b border-sentinel-border pb-4">Onboarding Protocols</h3>
            
            <div className="space-y-6">
              {[
                { title: "Transmit ID", desc: "Share your cryptographic referral ID with other cloud operators.", icon: <Share2 className="w-4 h-4" /> },
                { title: "Node Induction", desc: "A new operator signs up and enters your ID in their profile node.", icon: <Users className="w-4 h-4" /> },
                { title: "Verification", desc: "They execute a full system diagnosis using Gemini 3 Flash.", icon: <ShieldCheck className="w-4 h-4" /> },
                { title: "Reward Sync", desc: "100 credits are automatically broadcasted to both wallets.", icon: <Gift className="w-4 h-4" /> }
              ].map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full border border-sentinel-border bg-black flex items-center justify-center text-[10px] text-sentinel-gold font-mono">
                    {idx + 1}
                  </div>
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold text-white uppercase tracking-wider">{step.title}</div>
                    <div className="text-[10px] text-sentinel-muted font-mono leading-relaxed">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full py-4 mt-8 border border-white text-white font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-white hover:text-black transition-all">
               Generate Social Broadcast Payload
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
