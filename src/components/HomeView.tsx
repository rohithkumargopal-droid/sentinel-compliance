import React, { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Shield, Zap, Terminal, Lock, Globe } from "lucide-react";

interface HomeViewProps {
  onAccessTerminal: () => void;
  onViewDocumentation: () => void;
}

export function HomeView({ onAccessTerminal, onViewDocumentation }: HomeViewProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-4deg", "4deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-24 overflow-hidden relative">
      {/* Background Ambient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sentinel-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sentinel-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8 z-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-sentinel-primary/30 bg-sentinel-primary/5 rounded-full">
            <span className="w-2 h-2 bg-sentinel-primary rounded-full animate-pulse" />
            <span className="text-[10px] font-bold text-sentinel-primary uppercase tracking-[0.2em]">v3.0.0 Stable Node</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight tracking-tighter uppercase font-sans">
            Execution <br />
            <span className="text-sentinel-gold">Enforcer</span>
          </h1>

          <p className="text-lg text-sentinel-muted leading-relaxed font-mono tracking-tight max-w-xl">
            Autonomous Task Enforcement and Protocol Alignment. Bridging the execution gap through automated calendar mandates and systematic accountability loops.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={onAccessTerminal}
              className="px-8 py-4 bg-sentinel-gold text-black font-bold uppercase tracking-[0.3em] text-xs hover:bg-white transition-all shadow-[0_0_30px_rgba(212,175,55,0.3)] flex items-center justify-center gap-3 group rounded-none"
            >
              <Terminal className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              [ INITIALIZE GATEWAY ]
            </button>
            <button 
              onClick={onViewDocumentation}
              className="px-8 py-4 border border-sentinel-border text-white font-bold uppercase tracking-[0.3em] text-xs hover:bg-white hover:text-black transition-all"
            >
              Documentation
            </button>
          </div>
        </motion.div>

        {/* 3D Interactive Card Preview */}
        <div 
          className="relative hidden lg:block"
          style={{ perspective: "1200px" }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="w-full aspect-[4/3] bg-sentinel-surface border border-sentinel-border p-8 rounded-lg shadow-2xl relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-lg pointer-events-none" />
            
            {/* Simulated UI Content */}
            <div className="space-y-6 relative" style={{ transform: "translateZ(50px)" }}>
              <div className="flex justify-between items-center border-b border-sentinel-border pb-4">
                 <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-sentinel-danger/40" />
                    <div className="w-3 h-3 rounded-full bg-sentinel-warning/40" />
                    <div className="w-3 h-3 rounded-full bg-sentinel-primary/40" />
                 </div>
                 <div className="text-[9px] uppercase font-mono text-sentinel-muted tracking-widest">Global Status: SECURE</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="h-24 bg-black/40 border border-sentinel-border p-3 space-y-2">
                  <div className="w-full h-1 bg-sentinel-primary/20 rounded-full overflow-hidden">
                    <motion.div 
                      animate={{ width: ["20%", "80%", "40%"] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="h-full bg-sentinel-primary" 
                    />
                  </div>
                  <div className="text-[10px] text-sentinel-muted font-mono uppercase">Inference Load</div>
                  <div className="text-xl text-white font-mono">0.82ms</div>
                </div>
                <div className="h-24 bg-black/40 border border-sentinel-border p-3 space-y-2">
                  <div className="text-[10px] text-sentinel-muted font-mono uppercase">Threat Mitigation</div>
                  <div className="text-xl text-sentinel-primary font-mono tracking-tighter">99.9%</div>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(i => <div key={i} className="w-1.5 h-1.5 bg-sentinel-primary/40 rounded-full" />)}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                 {[1,2,3].map(i => (
                   <div key={i} className="flex items-center gap-3 text-[9px] font-mono text-sentinel-muted">
                      <span className="w-1 h-1 bg-sentinel-gold rounded-full" />
                      SECURE_NODE_SYNC_ACTIVE_{i}52
                      <span className="ml-auto text-sentinel-primary">ONLINE</span>
                   </div>
                 ))}
              </div>

              <div className="pt-4 border-t border-sentinel-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lock className="w-3 h-3 text-sentinel-gold" />
                  <span className="text-[8px] uppercase tracking-widest text-sentinel-gold">End-to-End Encrypted</span>
                </div>
                <Globe className="w-3 h-3 text-sentinel-muted animate-spin-slow" />
              </div>
            </div>
          </motion.div>

          {/* Decorative Layers for Depth */}
          <motion.div 
            style={{ rotateX, rotateY, transform: "translateZ(-20px)" }}
            className="absolute -inset-4 border border-sentinel-primary/10 rounded-xl -z-10" 
          />
          <motion.div 
            style={{ rotateX, rotateY, transform: "translateZ(-40px)" }}
            className="absolute -inset-8 border border-white/5 rounded-2xl -z-20" 
          />
        </div>
      </div>
    </div>
  );
}
