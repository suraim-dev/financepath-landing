import { UserProfile, DashboardStats, RoadmapStep, PricingTier } from "./types";

// ============================================================
// Mock User
// ============================================================
export const mockUser: UserProfile = {
    id: "user_01",
    name: "Alex Johnson",
    email: "alex@example.com",
    avatar: null,
    subscriptionTier: "free",
    joinedAt: "2024-01-15T10:00:00Z",
};

// ============================================================
// Dashboard Stats
// ============================================================
export const mockDashboardStats: DashboardStats = {
    financialLevel: 3,
    progressPercent: 28,
    savingsGoal: { current: 4200, target: 15000 },
    debtPayoff: { current: 8500, target: 12000, monthsLeft: 18 },
    emergencyFund: { current: 2100, target: 9000, monthsCovered: 1.4 },
    nextAction: {
        title: "Build Your Emergency Fund",
        description: "You should have 3–6 months of expenses saved. Start by saving $500 this month.",
        stepId: "step_03",
    },
};

// ============================================================
// Roadmap Steps
// ============================================================
export const mockRoadmapSteps: RoadmapStep[] = [
    {
        id: "step_01",
        stepNumber: 1,
        title: "Create a Monthly Budget",
        description: "Track every dollar in and out. Use the 50/30/20 rule to allocate income between needs, wants, and savings.",
        category: "savings",
        isCompleted: true,
        isLocked: false,
        requiredTier: "free",
        estimatedTime: "1 week",
        impact: "high",
    },
    {
        id: "step_02",
        stepNumber: 2,
        title: "Stop the Bleeding: Cancel Unused Subscriptions",
        description: "Audit all recurring charges. Cancel anything you haven't used in the past 30 days.",
        category: "savings",
        isCompleted: true,
        isLocked: false,
        requiredTier: "free",
        estimatedTime: "2 hours",
        impact: "medium",
    },
    {
        id: "step_03",
        stepNumber: 3,
        title: "Build a $1,000 Starter Emergency Fund",
        description: "Before aggressively paying debt, save $1,000 as a buffer for unexpected expenses.",
        category: "emergency",
        isCompleted: false,
        isLocked: false,
        requiredTier: "free",
        estimatedTime: "2–3 months",
        impact: "high",
    },
    {
        id: "step_04",
        stepNumber: 4,
        title: "List and Avalanche Your Debts",
        description: "List all debts from highest to lowest interest rate. Pay minimums on all, put extra money toward the highest rate first.",
        category: "debt",
        isCompleted: false,
        isLocked: false,
        requiredTier: "free",
        estimatedTime: "Ongoing",
        impact: "high",
    },
    {
        id: "step_05",
        stepNumber: 5,
        title: "Maximize Your Employer 401(k) Match",
        description: "If your employer matches contributions, contribute at least enough to get the full match — that's a 100% return.",
        category: "investment",
        isCompleted: false,
        isLocked: false,
        requiredTier: "free",
        estimatedTime: "1 day",
        impact: "high",
    },
    {
        id: "step_06",
        stepNumber: 6,
        title: "Build a Full 3–6 Month Emergency Fund",
        description: "Expand your emergency fund to cover 3–6 months of essential expenses.",
        category: "emergency",
        isCompleted: false,
        isLocked: true,
        requiredTier: "pro",
        estimatedTime: "6–12 months",
        impact: "high",
    },
    {
        id: "step_07",
        stepNumber: 7,
        title: "Invest in a Roth IRA",
        description: "Open and max-contribute to a Roth IRA ($7,000/year). Tax-free growth for retirement.",
        category: "investment",
        isCompleted: false,
        isLocked: true,
        requiredTier: "pro",
        estimatedTime: "1 week",
        impact: "high",
    },
    {
        id: "step_08",
        stepNumber: 8,
        title: "Get Adequate Insurance Coverage",
        description: "Review health, life, disability, and renters/homeowners insurance. Fill any gaps.",
        category: "insurance",
        isCompleted: false,
        isLocked: true,
        requiredTier: "pro",
        estimatedTime: "2 weeks",
        impact: "medium",
    },
    {
        id: "step_09",
        stepNumber: 9,
        title: "Start Investing in Index Funds",
        description: "Open a brokerage account. Invest in low-cost index funds like VOO or VTI consistently.",
        category: "investment",
        isCompleted: false,
        isLocked: true,
        requiredTier: "plus",
        estimatedTime: "2 days",
        impact: "high",
    },
    {
        id: "step_10",
        stepNumber: 10,
        title: "Optimize Your Tax Strategy",
        description: "Use tax-advantaged accounts (HSA, FSA, 529). Consider working with a fee-only financial advisor.",
        category: "savings",
        isCompleted: false,
        isLocked: true,
        requiredTier: "plus",
        estimatedTime: "1 month",
        impact: "high",
    },
];

// ============================================================
// Pricing Tiers
// ============================================================
export const mockPricingTiers: PricingTier[] = [
    {
        id: "free",
        name: "Starter",
        monthlyPrice: 0,
        yearlyPrice: 0,
        description: "Get started on your financial journey with the essentials.",
        features: [
            "Basic financial roadmap",
            "Up to 5 action steps",
            "Budget calculator",
            "Emergency fund tracker",
            "Mobile-friendly dashboard",
        ],
        isHighlighted: false,
        ctaLabel: "Get Started Free",
    },
    {
        id: "pro",
        name: "Pro",
        monthlyPrice: 12,
        yearlyPrice: 115,
        description: "Everything you need to take serious control of your finances.",
        features: [
            "Full roadmap (10+ steps)",
            "AI financial coach",
            "Monthly progress review",
            "Debt payoff calculator",
            "Investment guidance basics",
            "Priority support",
            "Custom financial reports",
        ],
        isHighlighted: true,
        ctaLabel: "Start Pro — $12/mo",
    },
    {
        id: "plus",
        name: "Plus",
        monthlyPrice: 29,
        yearlyPrice: 278,
        description: "Advanced insights for those ready to build serious wealth.",
        features: [
            "Everything in Pro",
            "Advanced investment insights",
            "Portfolio allocation guide",
            "Tax optimization strategies",
            "Custom financial reports",
            "Weekly email check-ins",
            "1-on-1 strategy session (quarterly)",
        ],
        isHighlighted: false,
        ctaLabel: "Start Plus — $29/mo",
    },
];

// ============================================================
// FAQ
// ============================================================
export const mockFAQ = [
    {
        question: "How does FinancePath create my roadmap?",
        answer: "We ask you a few questions about your income, debts, savings, and goals. Based on your answers, we generate a prioritized, step-by-step financial plan that's proven to work for people in your situation.",
    },
    {
        question: "Do I need to connect my bank account?",
        answer: "No. FinancePath uses the information you provide manually. We never ask for bank credentials or financial account access.",
    },
    {
        question: "What if I'm starting from zero with no savings?",
        answer: "That's exactly who FinancePath is built for. We start from the basics and guide you step-by-step, regardless of where you are today.",
    },
    {
        question: "Can I cancel my subscription anytime?",
        answer: "Yes. Cancel anytime with no questions asked. You keep access until the end of your billing period.",
    },
    {
        question: "Is my financial data secure?",
        answer: "We take data privacy seriously. All data is encrypted in transit and at rest. We never sell your information to third parties.",
    },
    {
        question: "What's the difference between Pro and Plus?",
        answer: "Pro gives you the full roadmap and AI coaching for most people's needs. Plus adds advanced investment guidance, tax strategies, and quarterly advisor sessions for those building serious wealth.",
    },
];
