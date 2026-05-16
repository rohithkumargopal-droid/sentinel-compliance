import { DomainAnalysis } from "../types";
import { StatusBadge } from "./StatusBadge";
import { Shield, AlertTriangle, CheckCircle2, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import React from 'react';

interface DomainCardProps {
  data: DomainAnalysis;
  index: number;
}

export const DomainCard: React.FC<DomainCardProps> = ({ data, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="border border-sentinel-border p-4 flex flex-col justify-between bg-sentinel-surface"
    >
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wide text-white mb-2">
          {index + 1}. {data.domain}
        </h3>
        <p className="text-[10px] text-sentinel-muted leading-tight mb-4">
          {data.overview}
        </p>
      </div>

      <div className="flex-1 space-y-2 mb-4">
        <div className="text-[10px] text-sentinel-primary leading-tight font-medium flex items-start gap-2">
          <span className="shrink-0 font-bold">S:</span>
          <span className="opacity-90">{data.strength}</span>
        </div>
        <div className="text-sentinel-danger text-[10px] leading-tight font-medium flex items-start gap-2">
          <span className="shrink-0 font-bold">G:</span>
          <span className="opacity-90">{data.gap}</span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="p-2 bg-black/40 border border-sentinel-border rounded-[2px]">
          <p className="text-[9px] text-[#94A3B8] italic leading-tight">
            Rec: {data.recommendation}
          </p>
        </div>
        <StatusBadge status={data.status} />
      </div>
    </motion.div>
  );
};
