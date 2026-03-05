// ============================================================
// FinancePath Types — Source of Truth: gemini.md §4
// ============================================================

export type SubscriptionTier = "free" | "pro" | "plus";
export type RiskPreference = "low" | "medium" | "high";
export type RoadmapCategory = "emergency" | "debt" | "savings" | "investment" | "insurance";

// 4.1 User Profile
export interface UserProfile {
    id: string;
    name: string;
    email: string;
    avatar: string | null;
    subscriptionTier: SubscriptionTier;
    joinedAt: string; // ISO8601
}

// 4.2 Financial Assessment Input
export interface FinancialAssessment {
    monthlyIncome: number;
    totalDebt: number;
    currentSavings: number;
    monthlyExpenses: number;
    riskPreference: RiskPreference;
    country: string;
}

// 4.3 Roadmap Step
export interface RoadmapStep {
    id: string;
    stepNumber: number;
    title: string;
    description: string;
    category: RoadmapCategory;
    isCompleted: boolean;
    isLocked: boolean;
    requiredTier: SubscriptionTier;
    estimatedTime?: string;
    impact?: "low" | "medium" | "high";
}

// 4.4 Dashboard Stats
export interface DashboardStats {
    financialLevel: number; // 1-10
    progressPercent: number; // 0-100
    savingsGoal: { current: number; target: number };
    debtPayoff: { current: number; target: number; monthsLeft: number };
    emergencyFund: { current: number; target: number; monthsCovered: number };
    nextAction: { title: string; description: string; stepId: string };
}

// 4.5 Pricing Tier
export interface PricingTier {
    id: SubscriptionTier;
    name: string;
    monthlyPrice: number;
    yearlyPrice: number;
    features: string[];
    isHighlighted: boolean;
    ctaLabel: string;
    description: string;
}

// UI State
export interface AssessmentFormState extends FinancialAssessment {
    currentStep: number;
}

export interface NavItem {
    label: string;
    href: string;
    icon?: string;
}
