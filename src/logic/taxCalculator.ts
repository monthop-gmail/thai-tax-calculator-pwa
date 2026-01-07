export interface TaxBracket {
    min: number;
    max: number | null;
    rate: number;
}

export const THAI_TAX_BRACKETS: TaxBracket[] = [
    { min: 0, max: 150000, rate: 0 },
    { min: 150000, max: 300000, rate: 0.05 },
    { min: 300000, max: 500000, rate: 0.10 },
    { min: 500000, max: 750000, rate: 0.15 },
    { min: 750000, max: 1000000, rate: 0.20 },
    { min: 1000000, max: 2000000, rate: 0.25 },
    { min: 2000000, max: 5000000, rate: 0.30 },
    { min: 5000000, max: null, rate: 0.35 },
];

export interface Deductions {
    personal: number; // 60,000
    spouse: number; // 60,000
    children: number; // 30,000 per child
    parents: number; // 30,000 per parent
    socialSecurity: number; // Max 9,000
    providentFund: number;
    insurance: number; // Max 100,000
    retirementFunds: number; // RMF/SSF Max 500,000 (combined)
    homeLoanInterest: number; // Max 100,000
    other: number;
}

export const calculateTax = (annualIncome: number, deductions: Deductions) => {
    // Standard expense (50% of income, capped at 100,000)
    const incomeExpense = Math.min(annualIncome * 0.5, 100000);

    // Total deductions
    const totalDeductions = Object.values(deductions).reduce((sum, val) => sum + val, 0);

    const taxableIncome = Math.max(0, annualIncome - incomeExpense - totalDeductions);

    let remainingTaxableIncome = taxableIncome;
    let totalTax = 0;
    const bracketBreakdown = [];

    for (const bracket of THAI_TAX_BRACKETS) {
        if (remainingTaxableIncome <= 0) break;

        const bracketRange = bracket.max ? bracket.max - bracket.min : Infinity;
        const taxableInThisBracket = Math.min(remainingTaxableIncome, bracketRange);

        const taxInThisBracket = taxableInThisBracket * bracket.rate;
        totalTax += taxInThisBracket;

        bracketBreakdown.push({
            ...bracket,
            taxableAmount: taxableInThisBracket,
            taxAmount: taxInThisBracket,
        });

        remainingTaxableIncome -= taxableInThisBracket;
    }

    return {
        annualIncome,
        incomeExpense,
        totalDeductions,
        taxableIncome,
        totalTax,
        monthlyTax: totalTax / 12,
        bracketBreakdown,
    };
};
