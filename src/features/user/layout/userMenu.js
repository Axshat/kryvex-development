import {
  LayoutDashboard,
  HandCoins,
  Blocks,
  List,
  Handshake,
  DollarSign,
  ArrowDownToLine,
  Wallet,
  Trophy,
  Bell,
  Users,
  ChartCandlestick,
  Flag,
  Flame,
  ListChecks,
  TreePalm,
  ArrowUp,
 ArrowRightLeft,
  TrendingDown,
  Layers,
} from "lucide-react";

export const income = [
  {
    name: "Roi Earnings",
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
    icon: Flag,
    submenu: [],
  },
  {
    name: "Activity Reward",
    to: "/user/transaction/reward_transaction",
    icon: Flame,
    submenu: [],
  },
  {
    name: "Salary Income",
    to: "/user/salary/transaction",
    icon: Flame,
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
    icon: Flag,
    submenu: [],
  },
];

export const userMenus = [
  {
    name: "Dashboard",
    to: "/user/dashboard",
    icon: LayoutDashboard,
    submenu: [],
  },
  {
    name: "Crypto Deposit",
    to: "/user/web3-deposit",  
    icon: ArrowDownToLine,
    submenu: [],
  },
  {
    name: "Refer & Earn",
    to: "/user/referral-tree",
    icon: TreePalm,
    submenu: [
      {
        name: "Referral Tree",
        to: "/user/referral-tree",
        icon: Blocks,
        submenu: [],
      },
      {
        name: "Referral History",
        to: "/user/direct-members",
        icon: List,
        submenu: [],
      },
    ],
  },
  {
    name: "Returns",
    to: "/user/income",
    icon: HandCoins,
    submenu: income,
  },
  {

    name: "Withdraw",
    to: "/user/withdrawal",
    icon: Layers,
    submenu: []

  },
  {
    name: "Activity",
    to: "/user/rewards",
    icon: Trophy,
    submenu: [],
  },

  {
    name: "Transfer-Fund",
    to: "/user/transfer-fund",
    icon: ArrowRightLeft,
    submenu: [],
  },
  {
    name: "Upgrade",
    to: "/user/topup",
    icon: ArrowUp,
    submenu: [],
  },

  {
    name: "Alerts",
    to: "/user/notifications",
    icon: Bell,
    submenu: [],
  },
  {
    name: "My Plan",
    to: "/user/subscription",
    icon: Users,
    submenu: [],
  },

  // {
  //   name: "Support",
  //   to: "/user/queries",
  //   icon: Ticket,
  //   submenu: [],
  // },
];
