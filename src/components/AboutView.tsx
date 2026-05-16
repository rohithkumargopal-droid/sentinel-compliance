import React from "react";
import { motion } from "motion/react";
import { Cpu, ShieldCheck, Zap, Layers, Network, Fingerprint } from "lucide-react";

export function AboutView() {
  const architectures = [
    {
      title: "Reasoning Matrix",
      icon: <Cpu className="w-8 h-8 text-sentinel-gold" />,
      description: "Powered directly by the Gemini 3 Flash Preview backbone to process task contexts and structural constraints within your execution lattice.",
      tags: ["Gemini 3", "Contextual Reasoning", "Real-time Audits"]
    },
    {
      title: "Egress Handler",
      icon: <ShieldCheck className="w-8 h-8 text-sentinel-primary" />,
      description: "Mapping direct cloud connection tokens with strict zero-trust permission multi-tenant switching. Secure data tunnels for authoritative enforcement.",
      tags: ["Zero-Trust", "Token Shifting", "OAuth 2.1"]
    },
    {
      title: "Enforcement Core",
      icon: <Zap className="w-8 h-8 text-sentinel-warning" />,
      description: "Driving automated function-calling integrations to turn protocol failures into real-world accountability alerts and automated remediation steps.",
      tags: ["Auto-Enforce", "Webhook Triggers", "Remediation"]
    }
  ];

  return (
    <div className="flex-1 p-8 lg:p-24 bg-sentinel-bg flex flex-col items-center">
      <div className="max-w-6xl w-full">
        <div className="mb-16 text-center space-y-4">
          <h1 className="text-4xl lg:text-5xl font-bold text-white uppercase tracking-tighter">The Agent Architecture Story</h1>
          <p className="text-[11px] text-sentinel-muted uppercase tracking-[0.4em] font-mono leading-relaxed max-w-2xl mx-auto">
            Deep-tier compliance infrastructure designed for the modern serverless era. We don't just alert; we enforce.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {architectures.map((arch, idx) => (
            <motion.div
              key={arch.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ 
                translateY: -10,
                perspective: "1000px",
                rotateX: "2deg"
              }}
              className="p-8 bg-white/[0.02] border border-sentinel-border rounded-lg relative group transition-all hover:bg-white/[0.05] hover:border-sentinel-gold/30 flex flex-col items-center text-center shadow-lg backdrop-blur-sm"
            >
              <div className="mb-6 p-4 bg-black border border-sentinel-border rounded-sm group-hover:border-sentinel-gold/50 transition-colors">
                {arch.icon}
              </div>
              <h3 className="text-xl font-bold text-white uppercase tracking-widest mb-4 font-sans">{arch.title}</h3>
              <p className="text-xs text-sentinel-muted leading-relaxed mb-8 font-mono opacity-80">
                {arch.description}
              </p>
              
              <div className="mt-auto flex flex-wrap justify-center gap-2">
                {arch.tags.map(tag => (
                  <span key={tag} className="text-[8px] uppercase tracking-widest px-2 py-1 bg-black border border-sentinel-border text-sentinel-muted">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Decorative Glassmorphism Lift Overlay */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-sentinel-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        <div className="mt-24 border border-sentinel-border bg-sentinel-surface p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
             <Network className="w-64 h-64 text-white" />
          </div>
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white uppercase font-sans tracking-wide">Multi-Tenant Profile Routing</h2>
              <p className="text-sm text-sentinel-muted leading-relaxed font-mono">
                sentinel-compliance nodes are partitioned by design. Every enterprise entity operates within an isolated cryptographic container, ensuring that metadata leakage is mathematically impossible across cross-node audits.
              </p>
              <div className="flex items-center gap-4">
                 <div className="flex items-center gap-2">
                    <Fingerprint className="w-4 h-4 text-sentinel-primary" />
                    <span className="text-[10px] text-sentinel-primary uppercase tracking-widest font-bold">Biometric Auth</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-sentinel-warning" />
                    <span className="text-[10px] text-sentinel-warning uppercase tracking-widest font-bold">Encrypted Sharding</span>
                 </div>
              </div>
            </div>
            <div className="bg-black/40 border border-sentinel-border p-6 font-mono text-[10px] text-sentinel-muted leading-loose overflow-hidden">
              <div className="text-sentinel-primary opacity-50 mb-2">// NODE_SPEC_ENFORCEMENT</div>
              <div>AUTH_TYPE: "Zero-Trust Service Mesh"</div>
              <div>COMPUTE_FABRIC: "Edge-Inference 3.1"</div>
              <div>DATA_RESIDENCY: "Authoritative Sovereignty"</div>
              <div className="mt-4 flex gap-1">
                {[1,2,3,4,5,6,1,2,3,1].map((n, i) => (
                  <div key={i} className="h-4 w-2 bg-sentinel-primary/20 animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
