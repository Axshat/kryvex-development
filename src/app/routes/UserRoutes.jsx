import React from "react";
import { Route } from "react-router-dom";

const PrivateRoute = React.lazy(() => import("./guards/PrivateRoutes"));
const PrincipleWithdrawal = React.lazy(() => import("../../features/user/modals/PrincipleWithdrawal"));
const Profile = React.lazy(() => import("../../features/user/pages/Profile"));
const UserDashboard = React.lazy(() => import("../../features/user/pages/dashboard-page/DashboardPage"));
const Deposit = React.lazy(() => import("../../features/user/pages/Deposit"));
const MyBankDetails = React.lazy(() => import("../../features/user/pages/MyBankDetails"));
const Notifications = React.lazy(() => import("../../features/user/pages/Notifications"));
const DepositHistory = React.lazy(() => import("../../features/user/pages/DepositHistory"));
const BankDeposit = React.lazy(() => import("../../features/user/pages/BankDeposit"));
const Nowpayments = React.lazy(() => import("../../features/user/pages/Nowpayment"));
const UserDirectMember = React.lazy(() => import("../../features/user/pages/UserDirectMember"));
const UserIncome = React.lazy(() => import("../../features/user/pages/UserIncome"));
const UserReferralTree = React.lazy(() => import("../../features/user/pages/UserReferralTree"));
const InvestmentViewer = React.lazy(() => import("../../features/user/pages/UserInvestments"));
const InvestmentPlans = React.lazy(() => import("../../features/user/pages/InvestmentPlans"));
const Tokens = React.lazy(() => import("../../features/user/pages/Tokens"));
const TokenTransactions = React.lazy(() => import("../../features/user/pages/TokenTransactions"));
const UserTopup = React.lazy(() => import("../../features/user/pages/UserTopup"));
const UserRetopup = React.lazy(() => import("../../features/user/pages/UserRetopup"));
const Withdrawals = React.lazy(() => import("../../features/user/pages/Withdrawals"));
const Tradings = React.lazy(() => import("../../features/user/pages/Tradings"));
const UserIncomeTransaction = React.lazy(() => import("../../features/user/pages/UserIncomeTransaction"));
const Transfer = React.lazy(() => import("../../features/user/pages/Transfer"));
const TradeTransactions = React.lazy(() => import("../../features/user/pages/TradeTransactions"));
const SalaryTransactions = React.lazy(() => import("../../features/user/pages/SalaryTransactions"));
const UplineTransactions = React.lazy(() => import("../../features/user/pages/UplineTransactions"));
const MyTransactions = React.lazy(() => import("../../features/user/pages/MyTransactions"));
const CompoundLevelTable = React.lazy(() => import("../../features/user/pages/CompoundLevel"));
const Rewards = React.lazy(() => import("../../features/user/pages/Rewards"));
const QueryList = React.lazy(() => import("../../features/user/query/QueryList"));
const QueryChat = React.lazy(() => import("../../features/user/query/QueryChat"));
const AddQuery = React.lazy(() => import("../../features/user/query/AddQuery"));

export const userRoutes = (
  <Route element={<PrivateRoute />}>
    {/* USer Dashboard */}



    <Route path="/user/principle-withdrawal" element={<PrincipleWithdrawal />} />
    <Route path="/user/profile/:id" element={<Profile />} />
    <Route path="/user/profile" element={<Profile />} />
    <Route path="/user/account" element={<Profile />} />
    <Route path="/account" element={<Profile />} />
    <Route path="/user/dashboard" element={<UserDashboard />} />
    <Route path="/user/web3-deposit" element={<Deposit />} />
    <Route path="/user/bank-detail" element={<MyBankDetails />} />
    <Route path="/user/notifications" element={<Notifications />} />
    <Route path="/user/deposit-history" element={<DepositHistory />} />
    <Route path="/user/bank-deposit" element={<BankDeposit />} />
    <Route path="/user/scanner" element={<Nowpayments />} />
    <Route path="/user/direct-members" element={<UserDirectMember />} />
    <Route path="/user/income" element={<UserIncome />} />
    <Route path="/user/referral-tree" element={<UserReferralTree />} />
    <Route path="/user/refferral-tree" element={<UserReferralTree />} />
    <Route path="/user/user-investments" element={<InvestmentViewer view="list" />} />
    <Route path="/user/subscription" element={<InvestmentPlans />} />
    <Route path="/user/tokens" element={<Tokens />} />
    <Route path="/user/token-transactions" element={<TokenTransactions />} />
    <Route path="/user/topup" element={<UserTopup />} />
    <Route path="/user/retopup" element={<UserRetopup />} />
    <Route path="/user/withdrawal" element={<Withdrawals />} />
    <Route path="/user/trading" element={<Tradings />} />
    <Route path="/user/transaction/:table_name/:fit" element={<UserIncomeTransaction />} />
    <Route path="/user/transfer-fund" element={<Transfer />} />
    <Route path="/user/transaction/roi_transaction/invest" element={<TradeTransactions />} />
    <Route path="/user/salary/transaction" element={<SalaryTransactions />} />
    <Route path="/user/upline_transaction" element={<UplineTransactions />} />
    <Route path="/user/transaction/:table_name" element={<UserIncomeTransaction />} />
    <Route path="/transactions/:source" element={<MyTransactions />} />
    <Route path="/compound-level" element={<CompoundLevelTable />} />
    <Route path="/transactions/compound-roi" element={<MyTransactions transaction_type="compound_roi" />} />
    <Route path="/user/rewards" element={<Rewards />} />
    <Route path="/user/queries" element={<QueryList />} />
    <Route path="/user/queries/:ticketId" element={<QueryChat />} />
    <Route path="/user/query/create" element={<AddQuery />} />
  </Route>
);