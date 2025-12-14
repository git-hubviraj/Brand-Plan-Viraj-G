import { GoogleGenAI } from "@google/genai";
import { BrandData } from "../types";

const SYSTEM_INSTRUCTION = `
You are an expert Pharmaceutical Brand Strategy Consultant with 20+ years of experience in global pharma marketing. 
Your goal is to create robust, actionable, and data-driven Brand Plans. 
You strictly adhere to medical, legal, and regulatory (MLR) best practices by avoiding unsubstantiated claims, 
though you are generating a strategic internal document.
Your tone should be professional, strategic, and concise.
`;

export const generateBrandPlan = async (data: BrandData): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Create a comprehensive, professional Pharmaceutical Brand Plan for the following product.

    ### PRODUCT PROFILE
    **Product Name:** ${data.productName}
    **Molecule/Class:** ${data.moleculeType}
    **Indication:** ${data.indication}

    ### MARKET CONTEXT
    **Target Audience (HCPs/Patients/Payers):** ${data.targetAudience}
    **Key Competitors:** ${data.competitors}
    **Current Market Status:** ${data.marketStatus}

    ### STRATEGIC INPUTS
    **Unique Selling Proposition (USP):** ${data.uniqueSellingPoints}
    **Key Challenges/Barriers:** ${data.keyChallenges}
    ${data.timeHorizon ? `**Planning Horizon:** ${data.timeHorizon}` : ''}
    ${data.budget ? `**Budget Context:** ${data.budget}` : ''}

    ### OUTPUT REQUIREMENTS
    Generate the response in well-structured Markdown. 
    IMPORTANT: Use Markdown headers (start lines with # or ##) for each main section to facilitate parsing.

    The plan must include the following sections:

    # Executive Summary
    A high-level overview of the brand vision and key goals.

    # Situational Analysis
    *   *Disease State Overview*: Brief context on the pathology/unmet need.
    *   *Market Landscape*: Competitive dynamics.
    *   *Patient Journey*: Key leverage points.

    # SWOT Analysis
    *   Create a MARKDOWN TABLE (columns: Strengths, Weaknesses, Opportunities, Threats) to clearly display the analysis.

    # Strategic Imperatives
    *   Define 3-5 core strategic pillars essential for growth.

    # Tactical Plan
    *   For each strategic imperative, list specific, high-impact tactics (e.g., Medical Education, Digital, Sales Force, Access).

    # Key Performance Indicators (KPIs)
    *   Lagging indicators (Sales, Share) and Leading indicators (Share of Voice, Awareness).

    Ensure the plan is realistic, robust, and specifically tailored to the pharmaceutical industry context provided.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview', // Using the powerful model for complex reasoning
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7, // Balance creativity with professional structure
      },
    });

    if (response.text) {
      return response.text;
    } else {
      throw new Error("No content generated.");
    }
  } catch (error) {
    console.error("Error generating brand plan:", error);
    throw error;
  }
};