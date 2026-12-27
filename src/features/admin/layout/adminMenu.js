import {
  DollarSign,
  Folder,
  Heart,
  Home,
  QrCode,
  Scroll,
  Trophy,
  User,
  Users,
  BarChart3,
  Calendar,
  CreditCard,
  Download,
  TrendingDown,
  Upload,
  Plus,
  Settings,
  Bell,
  BellRing,
  Award,
  ArrowRightLeft
} from 'lucide-react'

const Salaries = [
  { name: "Salary Analysis", to: "/admin/salary-analysis", icon: BarChart3, current: true },
  { name: "Today Salary", to: "/admin/salary-today", icon: Calendar, current: false },
  { name: "Salary Transactions", to: "/admin/salary-transactions", icon: CreditCard, current: false },
];

const Requests = [
  { name: "Withdrawal", to: "/admin/withdrawals", icon: Download, current: true },
  { name: "ROI Withdrawal", to: "/admin/roi-request", icon: TrendingDown, current: false },
  { name: "Deposit", to: "/admin/deposits", icon: Upload, current: false },
  { name: "Top Up", to: "/admin/topup", icon: Plus, current: false },
];


// Main menu configuration
export const adminMenuSections = [
  {
    name: "Overview",
    menus: [
    { name: "Dashboard", to: "/admin/dashboard", icon: Home, current: true, submenu: [] },
    { name: "Users", to: "/admin/users", icon: Users, current: false, submenu: [] },
    ],
  },
  {
    name: "Membership & income",
    menus: [
    { name: "Membership Plans", to: "/admin/plans", icon: Folder, current: false, submenu: [] },
    { name: "CTO", to: "/admin/tto-cto", icon: User, current: false, submenu: [] },
    { name: "Upline Income", to: "/admin/upline-income", icon: User, current: false, submenu: [] },
    { name: "TTO", to: "/admin/tto", icon: Award, current: false, submenu: [] },
    { name: "Income", to: "/admin/income", icon: DollarSign, current: false, submenu: [] },
    { name: "Rewards", to: "/admin/reward-plans", icon: Trophy, current: false, submenu: [] },
    { name: "Salary Transactions", to: "/admin/salary-transactions", icon: Heart, current: false, submenu: [] },
    ],
  },
  {
    name: "Operations",
    menus: [
    { name: "Reports", to: "/admin/reports", icon: Scroll, current: false, submenu: [] },
    { name: "Fund Transfer History", to: "/admin/transfers", icon: ArrowRightLeft, current: false, submenu: [] },
    { name: "QR Setting", to: "/admin/web3", icon: QrCode, current: false, submenu: [] },
    { name: "Transactions", to: "/admin/pending-withdrawal-request", icon: CreditCard, current: false, submenu: Requests },
    ],
  },
  {
    name: "Settings & activity",
    menus: [
    { name: "General", to: "/admin/settings", icon: Settings, current: false, submenu: [] },
    { name: "Create Notification", to: "/admin/notifications", icon: Bell, current: false, submenu: [] },
    { name: "Notification List", to: "/admin/notification/list", icon: BellRing, current: false, submenu: [] },
    { name: "Activities", to: "/admin/activity", icon: BellRing, current: false, submenu: [] },
    ],
  },
];

export const adminMenu = adminMenuSections.flatMap((section) => section.menus);
