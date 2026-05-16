import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { AuditLog } from "../types";
import { 
  BarChart3, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Database, 
  Cpu, 
  ExternalLink,
  ChevronRight,
  TrendingUp,
  ShieldCheck,
  AlertTriangle
} from "lucide-react";

interface AnalyticsLedgerProps {
  history: AuditLog[];
  onClose: () => void;
}

export function AnalyticsLedger({ history, onClose }: AnalyticsLedgerProps) {
  const stats = {
    total: history.length,
    success: history.filter(h => h.status === "SUCCESS").length,
    failed: history.filter(h => h.status === "FAILED").length,
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 flex flex-col bg-sentinel-bg"
    >
      <div className="p-8 border-b border-sentinel-border bg-sentinel-surface/20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white uppercase tracking-tighter mb-1">Interactive Performance & Historical Ledger</h1>
            <p className="text-[10px] text-sentinel-muted uppercase tracking-widest font-mono">Real-time audit traceability across global sentinel nodes</p>
          </div>
          <button 
            onClick={onClose}
            className="px-4 py-2 border border-sentinel-border hover:bg-white hover:text-black transition-all text-[10px] font-bold uppercase tracking-widest"
          >
            Exit Ledger
          </button>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <MetricCard 
            label="Total Diagnostic Triggers" 
            value={stats.total} 
            icon={<TrendingUp className="w-4 h-4 text-white" />} 
          />
          <MetricCard 
            label="Successful Handshakes" 
            value={stats.success} 
            icon={<CheckCircle className="w-4 h-4 text-sentinel-primary" />} 
            color="text-sentinel-primary"
          />
          <MetricCard 
            label="Rejected / Network Faults" 
            value={stats.failed} 
            icon={<XCircle className="w-4 h-4 text-sentinel-danger" />} 
            color="text-sentinel-danger"
          />
          <MetricCard 
            label="Reliability Rate" 
            value={stats.total ? `${Math.round((stats.success / stats.total) * 100)}%` : "0%"} 
            icon={<ShieldCheck className="w-4 h-4 text-sentinel-warning" />} 
          />
        </div>
      </div>

      {/* Ledger Table */}
      <div className="p-8 bg-black/20">
        <div className="border border-sentinel-border rounded-sm bg-sentinel-surface/10 overflow-hidden">
          <table className="w-full text-left font-mono">
            <thead>
              <tr className="bg-sentinel-surface border-b border-sentinel-border text-[10px] uppercase font-bold text-sentinel-muted tracking-widest">
                <th className="p-4">Timestamp</th>
                <th className="p-4">Target System Core</th>
                <th className="p-4">Execution Model</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Data Payload</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sentinel-border/50">
              {history.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-sentinel-muted text-[10px] uppercase tracking-widest opacity-30">
                    No historical logs detected in current session
                  </td>
                </tr>
              ) : (
                history.map((log) => (
                  <AuditRow key={log.id} log={log} />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

const AuditRow = ({ log }: { log: AuditLog; key?: string }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <>
      <tr className={`hover:bg-white/5 transition-colors ${isExpanded ? "bg-white/5" : ""}`}>
        <td className="p-4">
          <div className="text-[11px] text-white/80">{log.timestamp.includes(' ') ? log.timestamp.split(' ')[1] : new Date(log.timestamp).toLocaleTimeString()}</div>
          <div className="text-[9px] text-sentinel-muted">{log.timestamp.includes(' ') ? log.timestamp.split(' ')[0] : new Date(log.timestamp).toLocaleDateString()}</div>
        </td>
        <td className="p-4">
          <div className="flex items-center gap-2 text-[10px] text-white/60">
            <Database className="w-3 h-3 text-sentinel-muted" />
            {log.targetSystem}
          </div>
        </td>
        <td className="p-4">
          <div className="flex items-center gap-2 text-[10px] text-sentinel-muted uppercase">
            <Cpu className="w-3 h-3" />
            {log.model}
          </div>
        </td>
        <td className="p-4">
          <span className={`text-[9px] font-bold px-2 py-0.5 border ${
            log.status === "SUCCESS" 
              ? "bg-sentinel-primary/10 text-sentinel-primary border-sentinel-primary/30" 
              : "bg-sentinel-danger/10 text-sentinel-danger border-sentinel-danger/30"
          }`}>
            {log.status}
          </span>
        </td>
        <td className="p-4 text-right">
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className={`text-[10px] flex items-center gap-1 justify-end ml-auto transition-colors ${isExpanded ? "text-sentinel-gold" : "text-white hover:text-sentinel-primary"}`}
          >
             {isExpanded ? "[ HIDE PAYLOAD ]" : "VIEW FULL JSON PAYLOAD"} <ExternalLink className="w-3 h-3" />
          </button>
        </td>
      </tr>
      <AnimatePresence>
        {isExpanded && (
          <tr>
            <td colSpan={5} className="p-0 border-b border-sentinel-border bg-black/40">
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-sentinel-border/30 pb-2">
                    <span className="text-[9px] uppercase font-bold text-sentinel-muted tracking-widest">Cryptographic Audit Hash Payload</span>
                    <span className="text-[9px] font-mono text-sentinel-primary uppercase">Node Active: Verified</span>
                  </div>
                  <pre className="p-4 bg-black border border-sentinel-border/50 text-[11px] text-white/80 font-mono overflow-x-auto rounded-sm leading-relaxed">
                    {JSON.stringify(log.payload || { 
                      status: log.status === "SUCCESS" ? "resolved" : "error", 
                      node_id: "0x29C8...", 
                      credits_deducted: 0,
                      error_code: log.error ? "AUTH_HANDSHAKE_FAULT" : undefined
                    }, null, 2)}
                  </pre>
                </div>
              </motion.div>
            </td>
          </tr>
        )}
      </AnimatePresence>
    </>
  );
}

function MetricCard({ label, value, icon, color = "text-white" }: { label: string; value: string | number; icon: React.ReactNode; color?: string }) {
  return (
    <div className="p-4 border border-sentinel-border bg-sentinel-surface rounded-sm relative overflow-hidden group">
       <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-30 transition-opacity">
        {icon}
      </div>
      <div className="text-[9px] text-sentinel-muted uppercase font-bold tracking-widest mb-2">{label}</div>
      <div className={`text-2xl font-mono tracking-tighter ${color}`}>{value}</div>
    </div>
  );
}
