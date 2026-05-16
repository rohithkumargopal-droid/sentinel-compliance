import { GoogleGenAI, Type } from "@google/genai";
import { ComplianceReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function initiateDiagnosis(metadata: string): Promise<ComplianceReport> {
  const prompt = `
    You are sentinel-compliance, an advanced, autonomous DevOps & Cyber Security Compliance Agent.
    Analyze the following Target System metadata and evaluate it against SOC2, ISO 27001, and NIST frameworks.
    
    Target System Data:
    ${metadata}
    
    Requirements for output:
    1. Break down into 5 domains: IAM, Data Protection, Audit Logs, Operational Resilience, Regulatory Compliance.
    2. For each domain: Overview, Strength, Gap, Recommendation, and Status ([COMPLIANT], [RISK WARNING], or [NON-COMPLIANT]).
    3. Include a Risk Assessment Matrix with 4 major threats.
    4. Include the Next Review Date (90 days from May 16, 2026).
    
    Output MUST be in valid JSON format according to the provided schema.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        required: ["timestamp", "targetSystem", "domains", "riskMatrix", "nextReviewDate"],
        properties: {
          timestamp: { type: Type.STRING },
          targetSystem: { type: Type.STRING },
          domains: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              required: ["domain", "overview", "strength", "gap", "recommendation", "status"],
              properties: {
                domain: { type: Type.STRING },
                overview: { type: Type.STRING },
                strength: { type: Type.STRING },
                gap: { type: Type.STRING },
                recommendation: { type: Type.STRING },
                status: { type: Type.STRING, enum: ["COMPLIANT", "RISK WARNING", "NON-COMPLIANT"] },
              }
            }
          },
          riskMatrix: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              required: ["threat", "impact", "likelihood"],
              properties: {
                threat: { type: Type.STRING },
                impact: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
                likelihood: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
              }
            }
          },
          nextReviewDate: { type: Type.STRING }
        }
      }
    }
  });

  if (!response.text) {
    throw new Error("Failed to generate diagnosis report");
  }

  return JSON.parse(response.text.trim()) as ComplianceReport;
}
