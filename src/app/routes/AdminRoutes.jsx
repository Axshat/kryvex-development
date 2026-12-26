import React from "react";
import { Route } from "react-router-dom";

const AdminPrivateRoute = React.lazy(() => import("./guards/AdminPrivateRoutes"));
const Dashboard = React.lazy(() => import("../../features/admin/pages/Dashboard"));
const Plans = React.lazy(() => import("../../features/admin/pages/Plans"));
const Users = React.lazy(() => import("../../features/admin/pages/Users"));
const TicketsTable = React.lazy(() => import("../../features/admin/tickets/TicketsTable"));
const TicketChat = React.lazy(() => import("../../features/admin/tickets/TicketChat"));
const Reports = React.lazy(() => import("../../features/admin/pages/Reports"));
const Web3Address = React.lazy(() => import("../../features/admin/pages/Web3Address"));
const Income = React.lazy(() => import("../../features/admin/pages/Income"));
const Setting = React.lazy(() => import("../../features/admin/pages/Setting"));
const AdminProfile = React.lazy(() => import("../../features/admin/pages/AdminProfile"));
const WithdrawalRequests = React.lazy(() => import("../../features/admin/pages/WithdrawalRequests"));
const RoiRequest = React.lazy(() => import("../../features/admin/pages/RoiRequest"));
const Deposits = React.lazy(() => import("../../features/admin/pages/Deposits"));
const RewardTransactions = React.lazy(() => import("../../features/admin/pages/RewardTransactions"));
const TopupList = React.lazy(() => import("../../features/admin/pages/TopupList"));
const RewardsList = React.lazy(() => import("../../features/admin/pages/RewardsList"));
const Ttoctoadmin = React.lazy(() => import("../../features/admin/pages/Ttoctoadmin"));
const Admintto = React.lazy(() => import("../../features/admin/pages/Admintto"));
const DemoUsers = React.lazy(() => import("../../features/admin/pages/DemoUsers"));
const AdminDisplayBusiness = React.lazy(() => import("../../features/admin/pages/AdminDisplayBusiness"));
const ActivityLogs = React.lazy(() => import("../../features/admin/pages/ActivityLogs"));
const TokenManager = React.lazy(() => import("../../features/admin/pages/TokenManager"));
const TokenDashboard = React.lazy(() => import("../../features/admin/pages/TokenDashboard"));
const AdminUplineTransactions = React.lazy(() => import("../../features/admin/pages/AdminUplineTransactions"));
const AdminSalaryTransactions = React.lazy(() => import("../../features/admin/pages/AdminSalaryTransactions"));
const UserDetails = React.lazy(() => import("../../features/admin/pages/UserDetails"));
const NotificationForm = React.lazy(() => import("../../features/admin/pages/NotificationForm"));
const NotificationsTable = React.lazy(() => import("../../features/admin/pages/NotificationTable"));
const TransactionDashboard = React.lazy(() => import("../../features/admin/pages/Achievers"));
const InvestmentDashboard = React.lazy(() => import("../../features/admin/pages/Investments"));
const AdminBankDetails = React.lazy(() => import("../../features/admin/pages/AdminBankDetails"));
const AdminPrWithReq = React.lazy(() => import("../../features/admin/pages/AdminPrWithReq"));
const AdminTransfer = React.lazy(() => import("../../features/admin/pages/AdminTransfer"));

export const adminRoutes = (
  <Route element={<AdminPrivateRoute />}>
    <Route path="/admin/dashboard" element={<Dashboard />} />
    <Route path="/admin/plans" element={<Plans />} />
    <Route path="/admin/tto-cto" element={<Ttoctoadmin />} />
    <Route path="/admin/tto" element={<Admintto />} />
    <Route path="/admin/team-royalty" element={<Admintto />} />
    <Route path="/admin/users" element={<Users />} />
    <Route path="/admin/demo/users" element={<DemoUsers />} />
    <Route path="/admin/display/business" element={<AdminDisplayBusiness />} />
    <Route path="/admin/tickets" element={<TicketsTable />} />
    <Route path="/admin/reports" element={<Reports />} />
    <Route path="/admin/income" element={<Income />} />
    <Route path="/admin/web3" element={<Web3Address />} />
    <Route path="/admin/settings" element={<Setting />} />
    <Route path="/admin/profile" element={<AdminProfile />} />
    <Route path="/admin/transfers" element={<AdminTransfer />} />
    <Route path="/admin/activity" element={<ActivityLogs />} />
    <Route path="/admin/withdrawals" element={<WithdrawalRequests />} />
    <Route path="/admin/token" element={<TokenManager />} />
    <Route path="/admin/token-dashboard" element={<TokenDashboard />} />
    <Route path="/admin/roi-request" element={<RoiRequest />} />
    <Route path="/admin/deposits" element={<Deposits />} />
    <Route path="/admin/upline-income" element={<AdminUplineTransactions />} />
    <Route path="/admin/topup" element={<TopupList />} />
    <Route path="/admin/ticket/:ticketId" element={<TicketChat />} />
    <Route path="/admin/reward-plans" element={<RewardsList />} />
    <Route path="/admin/reward-transactions" element={<RewardTransactions />} />
    <Route path="/admin/salary-transactions" element={<AdminSalaryTransactions />} />
    <Route path="/admin/check/profile/:id" element={<UserDetails />} />
    <Route path="/admin/notifications" element={<NotificationForm />} />
    <Route path="/admin/notification/list" element={<NotificationsTable />} />
    <Route path="/admin/achivers" element={<TransactionDashboard />} />
    <Route path="/admin/investments" element={<InvestmentDashboard />} />
    <Route path="/admin/bank-details" element={<AdminBankDetails />} />
    <Route path="/admin/pending-principle-withdrawal-request" element={<AdminPrWithReq />} />
  </Route>
);