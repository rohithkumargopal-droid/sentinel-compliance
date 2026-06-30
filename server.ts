import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Gemini Initialization
  const ai = new GoogleGenAI({ 
    apiKey: process.env.GEMINI_API_KEY || "",
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Route for Diagnosis
  app.post("/api/diagnosis", async (req, res) => {
    try {
      const { metadata } = req.body;
      
      const prompt = `
        You are sentinel-compliance, an advanced, autonomous DevOps & Cyber Security Compliance Agent.
        Analyze the following Target System metadata and evaluate it against SOC2, ISO 27001, and NIST frameworks.
        
        Target System Data:
        ${metadata}
        
        Requirements for output:
        1. Break down into 5 domains: IAM, Data Protection, Audit Logs, Operational Resilience, Regulatory Compliance.
        2. For each domain: Overview, Strength, Gap, Recommendation, and Status ([COMPLIANT], [RISK WARNING], or [NON-COMPLIANT]).
        3. Include a Risk Assessment Matrix with 4 major threats.
        4. Include the Next Review Date (90 days from today).
        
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

      res.json(JSON.parse(response.text.trim()));
    } catch (error: any) {
      console.error("Diagnosis Error:", error);
      res.status(500).json({ error: error.message || "Internal Server Error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
