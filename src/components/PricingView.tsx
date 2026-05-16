import React from "react";
import { motion } from "motion/react";
import { Check, Info, Server, Shield, Zap, Globe, MessageSquare } from "lucide-react";

interface PricingViewProps {
  onSelectPlan: (tier: any) => void;
}

export function PricingView({ onSelectPlan }: PricingViewProps) {
  const tiers = [
    {
      name: "AMATEUR CADET",
      type: "Sandbox",
      price: "$0",
      description: "Basic task logging and experimentation with autonomous compliance workflows.",
      features: [
        "50 Diagnostic Evaluations",
        "Basic Task Logging",
        "Standard Telemetry Counters",
        "Community Support Access"
      ],
      cta: "Initialize Cadet",
      highlight: false
    },
    {
      name: "ENFORCER PRO",
      type: "Core System",
      price: "$20",
      description: "Full-scale production infrastructure for growing teams and serious cyber deployments.",
      features: [
        "Unlimited Directive Executions",
        "Priority Gemini 3 Cloud Reasoning",
        "Strict JSON Schema Output Parsing",
        "Active Webhook Tracking",
        "Multi-User Team Permissions"
      ],
      cta: "Provision Enforcer",
      highlight: true
    },
    {
      name: "OVERLORD CORE",
      type: "Enterprise Suite",
      price: "Contact",
      description: "Bespoke orchestration for hyperscale enterprises and government-grade security requirements.",
      features: [
        "Automated Multi-Agent Orchestration",
        "Dedicated Secure Data Vaults",
        "Zero-Downtime SLA Validation",
        "On-Premise Node Deployments",
        "White-Glove Integration Ops"
      ],
      cta: "Contact Overlord Ops",
      highlight: false
    }
  ];

  return (
    <div className="flex-1 p-8 lg:p-24 bg-sentinel-bg flex flex-col items-center">
      <div className="max-w-6xl w-full">
        <div className="mb-20 text-center space-y-4">
          <h1 className="text-4xl lg:text-5xl font-bold text-white uppercase tracking-tighter">Commercial Scalability Ledger</h1>
          <p className="text-[11px] text-sentinel-muted uppercase tracking-[0.4em] font-mono leading-relaxed max-w-2xl mx-auto">
            Choose your deployment tier. All plans include peer-to-peer encryption and zero-knowledge storage across global nodes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`p-10 bg-white/[0.02] border rounded-lg flex flex-col relative transition-all duration-500 overflow-hidden ${
                tier.highlight 
                  ? "border-sentinel-gold shadow-[0_0_40px_rgba(212,175,55,0.15)] bg-white/[0.04]" 
                  : "border-sentinel-border hover:border-sentinel-border/80"
              }`}
            >
              {tier.highlight && (
                <div className="absolute top-0 right-0 p-2 bg-sentinel-gold text-black text-[8px] font-bold uppercase tracking-widest rounded-bl-lg">
                  Most Deployed
                </div>
              )}

              <div className="mb-8">
                <span className="text-[9px] text-sentinel-muted uppercase font-bold tracking-[0.3em] font-mono mb-2 block">{tier.type}</span>
                <h3 className="text-2xl font-bold text-white uppercase tracking-wider mb-4 font-sans">{tier.name}</h3>
                <div className="flex items-baseline gap-1">
                   <span className="text-5xl font-bold text-white font-mono tracking-tighter">{tier.price}</span>
                   {tier.price !== "Contact" && <span className="text-sentinel-muted text-sm font-mono">/mo</span>}
                </div>
              </div>

              <p className="text-xs text-sentinel-muted leading-relaxed mb-10 font-mono italic opacity-70">
                {tier.description}
              </p>

              <div className="space-y-4 mb-12">
                <div className="text-[10px] uppercase font-bold text-white tracking-widest flex items-center gap-2 mb-6">
                   <Info className="w-3 h-3 text-sentinel-muted" /> Included Ingress
                </div>
                {tier.features.map(feature => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className={`w-4 h-4 mt-0.5 ${tier.highlight ? "text-sentinel-gold" : "text-sentinel-primary"}`} />
                    <span className="text-[11px] text-white/80 font-mono tracking-tight">{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => onSelectPlan(tier)}
                className={`w-full py-4 font-bold uppercase tracking-[0.2em] text-[10px] border transition-all mt-auto ${
                tier.highlight 
                  ? "bg-sentinel-gold text-black border-sentinel-gold hover:bg-transparent hover:text-sentinel-gold" 
                  : "bg-white text-black border-white hover:bg-transparent hover:text-white"
              }`}>
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Global Scalability Footnote */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-8">
           <div className="p-6 border border-sentinel-border bg-black/20 flex flex-col items-center text-center">
              <Server className="w-6 h-6 text-sentinel-muted mb-4" />
              <div className="text-[9px] text-white uppercase font-bold tracking-widest">Distributed Ledger</div>
           </div>
           <div className="p-6 border border-sentinel-border bg-black/20 flex flex-col items-center text-center">
              <Shield className="w-6 h-6 text-sentinel-muted mb-4" />
              <div className="text-[9px] text-white uppercase font-bold tracking-widest">SOC-2 Type II Mesh</div>
           </div>
           <div className="p-6 border border-sentinel-border bg-black/20 flex flex-col items-center text-center">
              <Globe className="w-6 h-6 text-sentinel-muted mb-4" />
              <div className="text-[9px] text-white uppercase font-bold tracking-widest">Anycast Routing</div>
           </div>
           <div className="p-6 border border-sentinel-border bg-black/20 flex flex-col items-center text-center">
              <MessageSquare className="w-6 h-6 text-sentinel-muted mb-4" />
              <div className="text-[9px] text-white uppercase font-bold tracking-widest">24/7 Ops Channel</div>
           </div>
        </div>
      </div>
    </div>
  );
}
