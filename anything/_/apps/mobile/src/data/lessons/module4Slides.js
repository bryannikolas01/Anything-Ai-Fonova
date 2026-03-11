import {
  CreditCard,
  Percent,
  ArrowDownCircle,
  Calculator,
  Scale,
  Building2,
  Gauge,
  ShieldAlert,
  CheckCircle2,
} from "lucide-react-native";

export const MODULE_4_SLIDES = [
  {
    id: "m4s1",
    title: "A Credit Card Is a Loan",
    icon: CreditCard,
    lines: [
      "When you swipe, you are borrowing money.",
      "The bank pays the merchant. You owe the bank.",
      "If you do not pay the full statement balance, interest begins immediately on the remaining amount.",
    ],
    insight: null,
  },
  {
    id: "m4s2",
    title: "What APR Actually Does",
    icon: Percent,
    type: "aprmath",
    lines: [
      "APR (Annual Percentage Rate) is the cost of borrowing.",
      "If your card has 22% APR, interest is calculated monthly on your remaining balance.",
    ],
    mathExample: {
      balance: 3000,
      apr: 22,
      monthlyRate: "1.83%",
      month1Start: "$3,000",
      month1End: "$3,054.90",
      month2Note: "Interest applies to $3,054.90",
    },
    flowSteps: ["Balance", "Interest", "Higher Balance", "More Interest"],
    closingLine: "Interest compounds monthly on the remaining balance.",
    insight: null,
  },
  {
    id: "m4s3",
    title: "Why Minimum Payments Keep You Stuck",
    icon: ArrowDownCircle,
    lines: ["Banks set minimum payments low on purpose."],
    bullets: [
      "It keeps you in debt longer",
      "It increases total interest paid",
      "It feels manageable",
    ],
    closingLine: "Minimum payments protect the bank. Not you.",
    closingLines: ["Low payments extend the repayment timeline dramatically."],
    insight: null,
  },
  {
    id: "m4s4",
    title: "The Minimum Payment Trap",
    icon: Calculator,
    type: "paymentbreakdown",
    mathExample: {
      balance: "$3,000",
      apr: "22% APR",
      minimumPayment: "$75",
    },
    lines: [
      "Only a small portion reduces principal.",
      "Most goes to interest.",
      "This can take years to repay.",
      "Thousands may be paid in interest.",
      "Over time, interest can exceed the original purchase cost.",
    ],
    insight: null,
  },
  {
    id: "m4s5",
    title: "Tool or Trap?",
    icon: Scale,
    type: "toolortrap",
    badUse: ["Carrying balances", "Impulse purchases", "Paying minimums"],
    goodUse: [
      "Paying in full every month",
      "Using rewards strategically",
      "Building credit history",
    ],
    example: {
      card: "Capital One Savor",
      category: "dining and entertainment",
      rate: "3%",
      monthlySpend: "$500/month",
      monthlyReturn: "$15/month",
      annualReturn: "$180/year",
    },
    closingLine: "Rewards only work when balances are paid in full.",
    insight: null,
  },
  {
    id: "m4s6",
    title: "Why Credit Matters",
    icon: Building2,
    type: "creditmodal",
    bullets: [
      "Loan approval",
      "Mortgage rates",
      "Car financing",
      "Insurance premiums",
    ],
    modalTitle: "How Credit Impacts Your Life",
    modalItems: [
      {
        term: "Loan Approval",
        definition:
          "Banks use your credit score to decide if you qualify for loans.",
      },
      {
        term: "Mortgage Rates",
        definition:
          "A mortgage is a loan used to buy a home. Higher scores can lower interest rates. Even small differences can cost thousands over time.",
      },
      {
        term: "Car Financing",
        definition:
          "Car financing means borrowing money to purchase a vehicle. Lower credit scores often result in higher interest rates, increasing total vehicle cost.",
      },
      {
        term: "Insurance Premiums",
        definition:
          "Some insurers use credit data to help determine pricing. Lower scores may increase monthly costs.",
      },
    ],
    modalFooter: "Your credit profile reflects long-term behavior.",
    insight: null,
  },
  {
    id: "m4s7",
    title: "The 30% Rule",
    icon: Gauge,
    lines: [
      "If your credit limit is $5,000, keep your balance below $1,500.",
      "Utilization is recorded in your credit history.",
      "Even if you pay on time, consistently carrying high balances can lower your score.",
      "Your credit report records financial behavior patterns over time — not just single payments.",
    ],
    insight: null,
  },
  {
    id: "m4s8",
    title: "When Not to Use a Credit Card",
    icon: ShieldAlert,
    type: "selfcheck",
    lines: ["Credit cards amplify existing financial behavior."],
    checkItems: [
      "Frequently carry balances",
      "Make impulse purchases",
      "Do not track spending",
      "Struggle with budgeting",
    ],
    closingLines: [
      "Interest compounds against poor habits.",
      "If discipline is not established, use debit until structure is built.",
      "Credit is leverage.",
      "Leverage helps the disciplined. It harms the impulsive.",
    ],
    insight: null,
  },
  {
    id: "m4s9",
    title: "What You Now Understand",
    icon: CheckCircle2,
    bullets: [
      "A credit card is a short-term loan",
      "APR compounds monthly",
      "Minimum payments extend debt",
      "Rewards only work if paid in full",
      "Credit behavior affects long-term borrowing power",
    ],
    closingLine:
      "Credit is leverage. Leverage rewards discipline and punishes impulse.",
    endLabel: "Module 4 Complete.",
    insight: null,
  },
];
