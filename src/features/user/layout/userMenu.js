import {
  LayoutDashboard,
  HandCoins,
  Blocks,
  List,
  Handshake,
  DollarSign,
  ArrowDownToLine,
  Trophy,
  Bell,
  Users,
  ChartCandlestick,
  TreePalm,
  ArrowUp,
  ArrowRightLeft,
  Layers,
  TrendingUp,
  Gift,
  Coins,
} from "lucide-react";

export const income = [
  {
    name: "ROI Earnings",
    to: "/user/transaction/roi_transaction/invest",
    icon: ChartCandlestick,
    submenu: [],
  },
  {
    name: "Referral Earnings",
    to: "/user/transaction/direct_transaction",
    icon: Handshake,
    submenu: [],
  },
  {
    name: "Level Income",
    to: "/user/transaction/invest_level_transaction/invest",
    icon: TrendingUp,
    submenu: [],
  },
  {
    name: "Activity Reward",
    to: "/user/transaction/reward_transaction",
    icon: Gift,
    submenu: [],
  },
  {
    name: "Salary Income",
    to: "/user/salary/transaction",
    icon: Coins,
    submenu: [],
  },
  {
    name: "TTO Income",
    to: "/user/transaction/team_royalty_transaction",
    icon: Trophy,
    submenu: [],
  },
  {
    name: "CTO Income",
    to: "/user/transaction/cto_transaction",
    icon: DollarSign,
    submenu: [],
  },
    {
    name: "Upline Income",
    to: "/user/upline_transaction",
    icon: DollarSign,
    submenu: [],
  },
  {
    name: "Income Detail",
    to: "/user/income",
    icon: HandCoins,
    submenu: [],
  },
];

export const userMenuSections = [
  {
    name: "Overview",
    menus: [
      { name: "Dashboard", to: "/user/dashboard", icon: LayoutDashboard },
      { name: "Alerts", to: "/user/notifications", icon: Bell },
    ],
  },
  {
    name: "Wallet",
    menus: [
      { name: "Crypto Deposit", to: "/user/web3-deposit", icon: ArrowDownToLine },
      { name: "Withdrawal", to: "/user/withdrawal", icon: Layers },
      { name: "Fund Transfer", to: "/user/transfer-fund", icon: ArrowRightLeft },
    ],
  },
  {
    name: "Investments",
    menus: [
      { name: "Subscription", to: "/user/subscription", icon: Users },
      { name: "Upgrade", to: "/user/topup", icon: ArrowUp },
      { name: "Activity", to: "/user/rewards", icon: Trophy },
    ],
  },
  {
    name: "Network",
    menus: [
      {
        name: "Referral",
        to: "/user/referral-tree",
        icon: TreePalm,
        submenu: [
          { name: "Referral Tree", to: "/user/referral-tree", icon: Blocks },
          { name: "Referral History", to: "/user/direct-members", icon: List },
        ],
      },
      { name: "Income", to: "/user/income", icon: HandCoins, submenu: income },
    ],
  },
];

export const userMenus = userMenuSections.flatMap((section) => section.menus);
