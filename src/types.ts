export enum EvaluationStatus {
  COMPLIANT = "COMPLIANT",
  RISK_WARNING = "RISK WARNING",
  NON_COMPLIANT = "NON-COMPLIANT",
}

export interface DomainAnalysis {
  domain: string;
  overview: string;
  strength: string;
  gap: string;
  recommendation: string;
  status: EvaluationStatus;
}

export interface RiskItem {
  threat: string;
  impact: "High" | "Medium" | "Low";
  likelihood: "High" | "Medium" | "Low";
}

export interface AuditLog {
  id: string;
  timestamp: string;
  targetSystem: string;
  model: string;
  status: "SUCCESS" | "FAILED";
  payload?: any;
  error?: string;
}

export interface ComplianceReport {
  timestamp: string;
  targetSystem: string;
  domains: DomainAnalysis[];
  riskMatrix: RiskItem[];
  nextReviewDate: string;
}
