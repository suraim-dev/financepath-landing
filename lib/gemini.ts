import { GoogleGenerativeAI } from "@google/generative-ai";
export interface GeneratedStep {
    step_number: number;
    title: string;
    description: string;
    category: "emergency" | "debt" | "savings" | "investment" | "insurance";
    estimated_time: string;
    impact: "low" | "medium" | "high";
    required_tier: "free" | "pro";
}

// Initialize the Gemini API client
// Keep this safe in environment variables!
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function generateRoadmapStepsGemini(params: {
    monthlyIncome: number;
    totalDebt: number;
    currentSavings: number;
    monthlyExpenses: number;
    riskPreference: string;
    country: string;
    subscriptionTier: string;
}): Promise<GeneratedStep[]> {
    const { monthlyIncome, totalDebt, currentSavings, monthlyExpenses, riskPreference, country, subscriptionTier } = params;
    const monthlySurplus = monthlyIncome - monthlyExpenses;
    const isPro = subscriptionTier === "pro" || subscriptionTier === "plus";

    if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is missing. Please add it to your .env.local file.");
    }

    const systemPrompt = `You are a certified financial planner creating a personalized financial roadmap for a user. 
You will generate exactly 10 actionable, ordered steps tailored to their financial situation.

Rules:
- Steps must be ordered from most urgent to longer-term goals
- Categories must be one of: emergency, debt, savings, investment, insurance
- impact must be one of: low, medium, high
- required_tier must be "free" for the first 4 steps, then alternately "pro" for advanced steps (if user is on free tier, these will appear locked)
- estimated_time should be practical (e.g. "1-2 weeks", "3-6 months", "1 year")
- Tailor advice to the country and risk preference provided
- Be specific and actionable, not generic

Return ONLY a valid JSON array of 10 step objects, no explanation, no markdown. Each object:
{
  "step_number": number,
  "title": string (max 60 chars),
  "description": string (2-3 sentences, specific and actionable),
  "category": "emergency" | "debt" | "savings" | "investment" | "insurance",
  "estimated_time": string,
  "impact": "low" | "medium" | "high",
  "required_tier": "free" | "pro"
}`;

    const userPrompt = `User Financial Profile:
- Monthly Income: $${monthlyIncome}
- Monthly Expenses: $${monthlyExpenses}
- Monthly Surplus: $${monthlySurplus} (${monthlySurplus < 0 ? "DEFICIT — critical" : monthlySurplus < 500 ? "tight budget" : "healthy surplus"})
- Total Debt: $${totalDebt} (${totalDebt === 0 ? "debt-free" : totalDebt > monthlyIncome * 12 ? "high debt burden" : "manageable debt"})
- Current Savings: $${currentSavings} (${currentSavings < monthlyExpenses ? "below 1 month expenses — no emergency fund" : `${(currentSavings / monthlyExpenses).toFixed(1)} months of expenses`})
- Risk Preference: ${riskPreference}
- Country: ${country}
- Subscription: ${subscriptionTier}

Generate their personalized 10-step financial roadmap now. Valid JSON array only.`;

    // Instantiate the generative model
    // Using gemini-3-pro-preview as requested
    const model = genAI.getGenerativeModel({
        model: "gemini-3-pro-preview",
        systemInstruction: systemPrompt,
        generationConfig: {
            temperature: 0.6,
            maxOutputTokens: 3000,
        }
    });

    const response = await model.generateContent(userPrompt);
    const content = response.response.text();

    if (!content) throw new Error("No response from AI");

    // Extract JSON even if wrapped in markdown code blocks
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    if (!jsonMatch) throw new Error("Invalid AI response format");

    const steps: GeneratedStep[] = JSON.parse(jsonMatch[0]);

    // Validate structure
    if (!Array.isArray(steps) || steps.length === 0) {
        throw new Error("Invalid steps array from AI");
    }

    // Sanitize: ensure required fields are valid
    return steps.map((s, i) => ({
        step_number: s.step_number ?? i + 1,
        title: String(s.title ?? ""),
        description: String(s.description ?? ""),
        category: (["emergency", "debt", "savings", "investment", "insurance"].includes(s.category) ? s.category : "savings") as GeneratedStep["category"],
        estimated_time: String(s.estimated_time ?? ""),
        impact: (["low", "medium", "high"].includes(s.impact) ? s.impact : "medium") as GeneratedStep["impact"],
        required_tier: (["free", "pro"].includes(s.required_tier) ? s.required_tier : "free") as GeneratedStep["required_tier"],
    }));
}
