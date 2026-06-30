import { ComplianceReport } from "../types";

export async function initiateDiagnosis(metadata: string): Promise<ComplianceReport> {
  const response = await fetch("/api/diagnosis", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ metadata }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to generate diagnosis report");
  }

  return await response.json() as ComplianceReport;
}
