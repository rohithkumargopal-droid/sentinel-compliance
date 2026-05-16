import { EvaluationStatus } from "../types";

export function StatusBadge({ status }: { status: EvaluationStatus }) {
  const getColors = () => {
    switch (status) {
      case EvaluationStatus.COMPLIANT:
        return "bg-sentinel-primary/10 text-sentinel-primary border-sentinel-primary/30";
      case EvaluationStatus.RISK_WARNING:
        return "bg-sentinel-warning/10 text-sentinel-warning border-sentinel-warning/30";
      case EvaluationStatus.NON_COMPLIANT:
        return "bg-sentinel-danger/10 text-sentinel-danger border-sentinel-danger/30";
      default:
        return "bg-sentinel-muted/10 text-sentinel-muted border-sentinel-muted/30";
    }
  };

  return (
    <div className={`text-[10px] font-mono py-1 px-2 border leading-tight text-center ${getColors()}`}>
      [{status}]
    </div>
  );
}
