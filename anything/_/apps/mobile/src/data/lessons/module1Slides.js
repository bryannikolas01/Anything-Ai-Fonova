import {
  TrendingUp,
  Fuel,
  Settings,
  Shield,
  Zap,
  Timer,
  AlertTriangle,
  Target,
  Lightbulb,
  DollarSign,
  ArrowUpRight,
  CheckCircle2,
  BarChart3,
} from "lucide-react-native";

export const MODULE_1_SLIDES = [
  {
    id: "s1",
    title: "Wealth ≠ Income",
    icon: TrendingUp,
    lines: [
      "Wealth is measured by net worth: Assets minus Liabilities.",
      "A person earning $200K/year with $180K in debt has less wealth than someone earning $50K with $60K saved.",
      "Income is a flow. Wealth is a position.",
    ],
    insight: "Positions compound — paychecks do not.",
  },
  {
    id: "s2",
    title: "Income Is Fuel",
    icon: Fuel,
    lines: [
      "Every dollar earned splits into two paths: spent or retained.",
      "The retained portion — your surplus — is the only part that builds wealth.",
      "Without controlled surplus, higher income simply funds a more expensive life.",
    ],
    insight:
      "Wealth requires directing surplus into assets before lifestyle absorbs it.",
  },
  {
    id: "s3",
    title: "The Wealth Engine",
    icon: Settings,
    type: "framework",
    framework: [
      {
        icon: DollarSign,
        title: "Earn",
        description: "Generate income through labor or enterprise.",
      },
      {
        icon: Shield,
        title: "Retain",
        description: "Control spending to maintain surplus.",
      },
      {
        icon: ArrowUpRight,
        title: "Multiply",
        description: "Deploy surplus into assets that grow.",
      },
      {
        icon: CheckCircle2,
        title: "Protect",
        description: "Preserve wealth through risk management.",
      },
    ],
    insight:
      "Most people optimize only for Earn. The disciplined optimize all four.",
  },
  {
    id: "s4",
    title: "Asset Bias",
    icon: Target,
    lines: [
      "Assets put money in your pocket. Liabilities take money out.",
      "Examples of assets: index funds, rental property, business equity.",
      "Examples of liabilities: car loans, credit card debt, depreciating purchases.",
    ],
    insight:
      "Every surplus dollar is directed toward ownership, not consumption.",
  },
  {
    id: "s5",
    title: "Time Leverage",
    icon: Timer,
    illustration: true,
    lines: [
      "Time is the most powerful multiplier in wealth building.",
      "An investment growing at 8% annually doubles roughly every 9 years.",
      "Starting 10 years earlier can mean 2-3x the final outcome — with the same monthly contribution.",
    ],
    insight:
      "You cannot recover lost time. Early action is a permanent advantage.",
  },
  {
    id: "s6",
    type: "comparison",
    title: "Start Early vs Start Late",
    icon: Zap,
    scenarioA: {
      label: "Start at 22",
      detail: "$300/month · 30 years · 8% return",
      contributed: 108000,
      growth: 339000,
      finalValue: 447000,
      barColor: "#6EC6FF",
    },
    scenarioB: {
      label: "Start at 32",
      detail: "$300/month · 20 years · 8% return",
      contributed: 72000,
      growth: 104000,
      finalValue: 176000,
      barColor: "#D1D5DB",
    },
    difference: 271000,
    insight: "10 years of delay costs approximately $271,000 in final value.",
  },
  {
    id: "s7",
    title: "Common Mistake: Lifestyle Inflation",
    icon: AlertTriangle,
    lines: [
      "Lifestyle inflation occurs when spending rises in proportion to income.",
      "A raise that funds a nicer car instead of investments destroys surplus.",
      "Over a career, unchecked lifestyle inflation can cost hundreds of thousands in unrealized growth.",
    ],
    insight: "Upgrade assets before lifestyle.",
  },
  {
    id: "s8",
    type: "comparison",
    title: "Disciplined Investor vs High Earner",
    icon: BarChart3,
    scenarioA: {
      label: "Person A: Invests $500/mo",
      detail: "$500/month · 10 years · 8% return",
      contributed: 60000,
      growth: 31000,
      finalValue: 91000,
      barColor: "#6EC6FF",
    },
    scenarioB: {
      label: "Person B: Invests $0/mo",
      detail: "$0/month · 10 years · 0% return",
      contributed: 0,
      growth: 0,
      finalValue: 0,
      barColor: "#D1D5DB",
    },
    difference: 91000,
    insight:
      "Discipline without high income still outperforms income without discipline.",
  },
  {
    id: "s9",
    title: "Strategic Insight",
    icon: Lightbulb,
    lines: [
      "Wealth is engineered through systems, not motivation.",
      "Automate contributions before spending decisions are made.",
      "Consistency removes the need for willpower.",
    ],
    insight:
      "A $300/month automated investment requires no daily discipline — only an initial decision.",
  },
  {
    id: "s10",
    title: "Framework Summary",
    icon: CheckCircle2,
    lines: [
      "The four levers of wealth: Earn, Retain, Multiply, Protect.",
      "Net worth — not income — is the measure that matters.",
      "Time is a multiplier. Surplus is the fuel. Assets are the vehicle.",
    ],
    insight: "Progress recorded. Continue to Module 2.",
  },
];
