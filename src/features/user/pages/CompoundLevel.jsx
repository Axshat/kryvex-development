// Dashboard.jsx
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getMyProfile, selectMyProfile } from "../../../redux/userSlice";
import { getTreeData } from "../../../redux/referralSlice";
import { getAllDepositeByid } from "../../../redux/depositeSlice";
import { getAllWithdrawalByid } from "../../../redux/withdrawalSlice";
import StatsGrid from "./DashboardPage/components/components/StatsGrid";
import ReferralCard from "./DashboardPage/components/components/ReferralCard";
import CustomersOverview from "./DashboardPage/components/components/UserOverview";
import IncomeDetails from "./DashboardPage/components/components/IncomeDetails";
import TradeNow from "./DashboardPage/components/components/TradeNow";
import UserTransactions from "./DashboardPage/components/components/UserTransactions";
import Loader from "../../../components/common/Loader";
import ViewChart from "../../../components/charts/ViewChart";
import CandleChart from "../../../components/charts/CandleChart";
import EURCard from "../../../components/charts/EURCard";
import GBPJPYCard from "../../../components/charts/GBPJPYCard";
import GBPCard from "../../../components/charts/GBPCard";
import XAUCard from "../../../components/charts/XAUCard";
import {
  calculateTotalEarnings,
  calculateBusinessForLegs,
  countTotalTeamWithActiveInactive,
  combineTransactions,
} from "../../../utils/dashboardUtils";
import { selectUser } from "../../../redux/authSlice";
import InvestmentViewer from "./UserInvestments";

export default function Dashboard() {
  const dispatch = useDispatch();
  const [limitModal, setLimitModal] = useState(false);
  const [totalBusiness, setTotalBusiness] = useState(0);
  const [topGenerations, setTopGenerations] = useState([]);
  const [pageLoading, setPageLoading] = useState(true);

  // Get loading states
  const { loading: userLoading } = useSelector((state) => state.users);
  const { singleDeposite, loading: depositeLoading } = useSelector((state) => state.alldeposite);
  const { singleWithdrawal, loading: withdrawalLoading } = useSelector((state) => state.allwithdrawal);
  const { treeData, loading: treeLoading } = useSelector((state) => state.referralTree);
  const user = useSelector(selectUser);
  const singleuser = useSelector(selectMyProfile);

  // Debug logs
  console.log("========== DASHBOARD DEBUG ==========");
  console.log("singleuser from Redux:", singleuser);
  console.log("userLoading:", userLoading);
  console.log("depositeLoading:", depositeLoading);
  console.log("withdrawalLoading:", withdrawalLoading);
  console.log("treeLoading:", treeLoading);
  console.log("=====================================");

  // Fetch profile on mount
  useEffect(() => {
    console.log("Dispatching getMyProfile...");
    dispatch(getMyProfile());
  }, [dispatch]);

  // Fetch additional data when user ID is available
  useEffect(() => {
    if (singleuser?.id) {
      console.log("User ID found, fetching additional data:", singleuser.id);
      Promise.all([
        dispatch(getAllDepositeByid(singleuser.id)),
        dispatch(getAllWithdrawalByid(singleuser.id)),
        dispatch(getTreeData(singleuser.refferal_code))
      ]).then(() => {
        console.log("All additional data fetched");
        setPageLoading(false);
      }).catch((error) => {
        console.error("Error fetching data:", error);
        setPageLoading(false);
      });
    } else if (singleuser === null) {
      console.log("singleuser is null, stopping loading");
      setPageLoading(false);
    }
  }, [singleuser?.id, dispatch]);

  // Don't calculate until data is loaded
  const totalEarning = singleuser ? calculateTotalEarnings(singleuser) : 0;
  const limit = singleuser?.limit_plan ? singleuser.limit_plan * 5 : 0;
  const usedLimit = totalEarning;
  const percentage = limit > 0 ? Math.min(Math.round((Number(usedLimit) / limit) * 100), 100) : 0;
  const res = totalEarning;
  const totallimit = limit - res;
  const tradellimit = singleuser?.limit_plan ? (Number(singleuser.limit_plan) * 2 - (singleuser?.roi_income || 0)) : 0;

  const totalDirectActiveMembers = treeData?.filter((user) => user?.is_active === "active").length || 0;
  const totalDirectInactiveMembers = treeData?.filter((user) => user?.is_active === "inactive").length || 0;

  let totalTeamCount = 0;
  let totalActiveMembers = 0;
  let totalInactiveMembers = 0;

  if (treeData && Array.isArray(treeData)) {
    treeData.forEach((user) => {
      const { totalTeam, activeCount, inactiveCount } = countTotalTeamWithActiveInactive(user);
      totalTeamCount += totalTeam;
      totalActiveMembers += activeCount;
      totalInactiveMembers += inactiveCount;
    });
  }

  const combinedArray = singleDeposite && singleWithdrawal ? combineTransactions(singleDeposite, singleWithdrawal) : [];
  const totalDeposits = singleDeposite?.reduce((total, deposit) => total + (deposit.amount || 0), 0) || 0;
  const totalWithdrawals = singleWithdrawal?.reduce((total, withdrawal) => total + (withdrawal.amount || 0) + (withdrawal.deduction || 0), 0) || 0;

  useEffect(() => {
    if (percentage >= 75 && percentage <= 100) {
      setLimitModal(true);
    }
  }, [percentage]);

  useEffect(() => {
    if (treeData && Array.isArray(treeData) && treeData.length > 0) {
      const businessByLeg = calculateBusinessForLegs(treeData);
      const sortedLegs = Object.entries(businessByLeg)
        .map(([legId, totalBusiness]) => ({ legId: parseInt(legId), totalBusiness }))
        .sort((a, b) => b.totalBusiness - a.totalBusiness);

      const topTwoLegs = sortedLegs.slice(0, 2);
      const totalBusinessSum = Object.values(businessByLeg).reduce((acc, value) => acc + value, 0);
      const thirdLegTotalBusiness = sortedLegs.slice(2).reduce((acc, leg) => acc + leg.totalBusiness, 0);
      const topGenerations = [...topTwoLegs, { legId: "Other", totalBusiness: thirdLegTotalBusiness }];

      setTopGenerations(topGenerations);
      setTotalBusiness(totalBusinessSum);
    }
  }, [treeData]);

  const dashboardData = {
    user: singleuser,
    totalEarning,
    totalBusiness,
    totalDeposits,
    totalWithdrawals,
    totalTeamCount,
    totalActiveMembers,
    totalInactiveMembers,
    totalDirectActiveMembers,
    totalDirectInactiveMembers,
    totallimit,
  };

  // Show loading while fetching initial data
  if (pageLoading) {
    return (
      <div className="min-h-screen bg-app-canvas flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-app-gold mx-auto mb-4"></div>
          <p className="text-app-text-muted text-sm font-semibold uppercase tracking-wider">Loading compound dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-app-canvas min-h-screen text-app-text relative overflow-x-hidden">
      {/* ── Ambient Background Glow Blobs ── */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div
          className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full opacity-6 blur-[120px]"
          style={{ background: "radial-gradient(circle, var(--color-app-gold) 0%, transparent 70%)" }}
        />
        <div
          className="absolute top-1/4 -right-20 w-[450px] h-[450px] rounded-full opacity-4 blur-[100px]"
          style={{ background: "radial-gradient(circle, var(--color-app-gold) 0%, transparent 70%)" }}
        />
      </div>

      {/* ── Main Page Content ── */}
      <div className="relative z-10 max-w-[1600px] mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        {/* Pass singleuser to StatsGrid */}
        <StatsGrid user={singleuser} />
        
        <InvestmentViewer view="cards" />
        
        <div className="grid grid-cols-12 gap-6">
          <div className="lg:col-span-5 col-span-12 bg-app-surface border border-app-border rounded-2xl shadow-xl p-5 flex flex-col justify-between">
            <div className="mb-4">
              <TradeNow />
            </div>
            <ViewChart />
          </div>
          <div className="lg:col-span-7 col-span-12 space-y-6">
            <ReferralCard user={singleuser} />
            <div className="p-4 bg-app-surface border border-app-border rounded-2xl shadow-xl">
              <CandleChart height={380} />
            </div>
          </div>
        </div>
        
        <div className="grid sm:grid-cols-2 grid-cols-1 gap-6">
          <div className="">
            <IncomeDetails
              totalBusiness={totalBusiness}
              totalWithdrawals={totalWithdrawals}
              totalDeposits={totalDeposits}
              totalTeamCount={totalTeamCount}
              totalEarning={totalEarning}
              user={singleuser}
            />
          </div>
          <div className="">
            <CustomersOverview
              data={dashboardData}
              showTradeNow={true}
              user={singleuser}
              tradellimit={tradellimit}
              TradeNowComponent={<TradeNow user={singleuser} />}
            />
          </div>
        </div>
        
        <div className="grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-6">
          <EURCard />
          <GBPJPYCard />
          <GBPCard />
          <XAUCard />
        </div>
        
        <div className="w-full">
          <UserTransactions />
        </div>
      </div>
    </div>
  );
}