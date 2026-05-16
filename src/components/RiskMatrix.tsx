import { RiskItem } from "../types";
import { motion } from "motion/react";

export function RiskMatrix({ risks }: { risks: RiskItem[] }) {
  const getBadgeColor = (val: string) => {
    switch (val) {
      case "High": return "text-sentinel-danger";
      case "Medium": return "text-sentinel-warning";
      case "Low": return "text-sentinel-primary";
      default: return "text-sentinel-muted";
    }
  };

  const getStatusBulb = (impact: string) => {
    switch (impact) {
      case "High": return "bg-sentinel-danger";
      case "Medium": return "bg-sentinel-warning";
      default: return "bg-sentinel-primary";
    }
  };

  return (
    <div className="border border-sentinel-border bg-sentinel-sidebar p-4 flex flex-col overflow-hidden h-full">
      <h3 className="text-[10px] uppercase text-sentinel-muted mb-4 font-bold tracking-widest flex items-center gap-2">
        <span className="w-1 h-1 bg-white rounded-full animate-pulse" />
        Risk Assessment Matrix
      </h3>
      
      <div className="flex-1 flex flex-col md:flex-row md:space-x-8 items-start md:items-center">
        {/* Visual Gird Mockup from design */}
        <div className="grid grid-cols-4 grid-rows-4 gap-1 w-32 h-32 shrink-0 mb-6 md:mb-0">
          {Array.from({ length: 16 }).map((_, i) => (
            <div 
              key={i} 
              className={`${
                i < 4 ? "bg-sentinel-danger" : i < 8 ? "bg-sentinel-warning" : "bg-sentinel-primary"
              } opacity-40 hover:opacity-100 transition-opacity rounded-sm`} 
            />
          ))}
        </div>

        <div className="flex-1 space-y-4">
          {risks.slice(0, 3).map((risk, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + idx * 0.1 }}
              className="flex space-x-3 items-start"
            >
              <div className={`w-1.5 h-1.5 shrink-0 mt-1.5 rounded-full ${getStatusBulb(risk.impact)}`} />
              <div className="space-y-1">
                <p className="text-[10px] leading-tight lowercase first-letter:uppercase font-mono">
                  <span className="text-white font-bold opacity-100">{risk.threat}:</span>{" "}
                  <span className="text-sentinel-muted italic">Severity [{risk.impact}] / Probability [{risk.likelihood}]</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
