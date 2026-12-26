import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  getAllWithdrawalByid,
  deleteWithdrawal,
  clearErrors,
  clearMessage,
} from "../../../redux/withdrawalSlice";
import { getMyProfile } from "../../../redux/userSlice"; // ✅ FIXED
import {
  Banknote,
  CalendarIcon,
  ClockIcon,
  CreditCard,
  Search,
} from "lucide-react";

import Loader from "../../../components/common/Loader";
import SuccessAlert from "../../../components/common/SuccessAlert";
import ErrorAlert from "../../../components/common/ErrorAlert";

import PrincipleWithdrawal from "../../../components/modals/PrincipleWithdrawal";
import BebModal from "../../../components/modals/BebModal";
import { selectUser } from "../../../redux/authSlice";
import { has72HoursPassed } from "../../../components/common/Timer";

export default function UserCompoundWithdrawal() {
  const dispatch = useDispatch();
  const { singleWithdrawal, loading, error, message } = useSelector(
    (state) => state.allwithdrawal
  );
  const { myprofile: singleuser } = useSelector((state) => state.users); // ✅ FIXED
  const auth = useSelector(selectUser);

  // Local state
  const [searchTerm, setSearchTerm] = useState("");
  const [bebModal, setBebModal] = useState(false);


  // Withdrawal modals
  const [withdrawalPrincipleModel, setWithdrawalPrincipleModel] =
    useState(false);

  // Check for pending withdrawals
  const pendingWithdrawals = singleWithdrawal?.filter(
    (item) => item.status === "pending"
  );


  const checkpending = pendingWithdrawals?.length || 0;

  useEffect(() => {
    // Load user data
    dispatch(getMyProfile());       // ✅ FIXED — token se ID lega
    dispatch(getAllWithdrawalByid()); // ✅ FIXED — token se ID lega
  }, [dispatch]);

  useEffect(() => {
    // Handle errors and messages
    if (error) {
      const errorInterval = setInterval(() => {
        window.location.reload();
        dispatch(clearErrors());
      }, 3000);
      return () => clearInterval(errorInterval);
    }

    if (message) {
      const messageInterval = setInterval(() => {
        window.location.reload();
        dispatch(clearMessage());
      }, 3000);
      return () => clearInterval(messageInterval);
    }
  }, [dispatch, error, message]);

  // Modal close handlers
  const handleBebClose = () => setBebModal(false);


  const closeAllModals = () => {
    setWithdrawalPrincipleModel(false);
  };

  // Wallet connection check and open appropriate modal
  const openWithdrawalModal = (type) => {
    //   if (!has72HoursPassed(singleuser?.updated_at)) {
    //   return alert("You can make request only 72 hours after updation");
    // }

    if (singleuser?.bep20 || singleuser?.trc20) {
      if (type === "compound") {
        setWithdrawalPrincipleModel(true);
      } 
    } else {
      setBebModal(true); // Open wallet connect modal
    }
  };

  // Filter withdrawals based on search term
  const filteredWithdrawals = singleWithdrawal?.filter(
    (item) =>
      item?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item?.status?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item?.type?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Gets status badge styling
  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold bg-app-warning-bg text-app-warning border border-app-warning/20 rounded-full inline-flex">
            <ClockIcon className="w-3.5 h-3.5" />
            <span>Pending</span>
          </span>
        );
      case "completed":
      case "approved":
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold bg-app-success-bg text-app-success border border-app-success/20 rounded-full inline-flex">
            <ClockIcon className="w-3.5 h-3.5" />
            <span>{status}</span>
          </span>
        );
      case "rejected":
      case "failed":
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold bg-app-danger-bg text-app-danger border border-app-danger/20 rounded-full inline-flex">
            <ClockIcon className="w-3.5 h-3.5" />
            <span>{status}</span>
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 text-xs font-bold bg-app-surface-2 text-app-text-muted border border-app-border rounded-full inline-flex">
            {status}
          </span>
        );
    }
  };

  return (
    <>
      {/* Alerts and Loader */}
      {message && <SuccessAlert message={message} />}
      {error && <ErrorAlert error={error} />}
      <Loader isLoading={loading} />

      {/* Main Content */}
      <div className="bg-app-canvas text-app-text rounded-3xl border border-app-border p-4 shadow-2xl relative overflow-hidden font-sans m-4">
        {/* Header Section */}
        <div className="p-4 border-b border-app-border bg-app-surface rounded-t-2xl">
          <div>
            <h3 className="text-xl font-black text-app-text">
              Withdrawal Dashboard
            </h3>
            <p className="text-app-text-muted text-sm mt-1 font-medium">
              Manage and track all your withdrawal requests in one place.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
          <div className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-app-gold/5 via-transparent to-app-gold/10 rounded-3xl blur-xl"></div>
            <div className="relative bg-app-surface border border-app-border rounded-3xl p-8 hover:border-app-border-hi transition-all duration-500">
              <div className="absolute inset-0 rounded-3xl bg-app-gold/2"></div>
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-app-gold-subtle border border-app-gold/15 rounded-2xl flex items-center justify-center shadow-lg text-app-gold">
                    <CreditCard className="w-10 h-10" />
                  </div>
                  <div className="absolute inset-0 bg-app-gold rounded-2xl animate-ping opacity-10"></div>
                </div>
                <h2 className="text-2xl font-black text-app-text mb-3">
                  Compound Wallet
                </h2>

                <div className="w-16 h-0.5 bg-app-gold rounded-full mb-4 opacity-60"></div>

                <p className="text-app-text-muted text-sm mb-8 leading-relaxed font-medium">
                  Investment returns and rental income management center
                </p>
                <button
                  onClick={() => openWithdrawalModal("compound")}
                  className="w-full relative group bg-app-gold text-app-on-gold font-bold text-xs uppercase tracking-widest py-4 px-6 rounded-2xl transition-all duration-300 shadow-md shadow-app-gold/10 hover:brightness-110 cursor-pointer border border-app-gold/20"
                >
                  <div className="absolute inset-0 bg-white/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative">Compound Wallet</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="p-4">
          <div className="flex flex-col space-y-4 md:flex-row md:justify-end  md:items-center md:space-y-0 mb-6">
            <div className="relative w-full ">
              <input
                className="w-full h-10 pl-10 pr-4 text-sm transition duration-200 border rounded-xl bg-app-surface border-app-border focus:border-app-gold-hover focus:ring-1 focus:ring-app-gold/10 text-app-text placeholder-app-text-muted/40 font-bold"
                placeholder="Search withdrawals..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute w-5 h-5 text-app-text-muted transform -translate-y-1/2 left-3 top-1/2" />
            </div>
          </div>
          <div className="border border-app-border rounded-2xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto custom-scroll">
              <table className="min-w-full divide-y divide-app-border">
                <thead className="bg-app-surface-2 border-b border-app-border">
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-4 text-left text-xs font-bold text-app-text-muted uppercase tracking-wider"
                    >
                      ID
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-4 text-left text-xs font-bold text-app-text-muted uppercase tracking-wider"
                    >
                      Email
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-4 text-left text-xs font-bold text-app-text-muted uppercase tracking-wider"
                    >
                      Amount
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-4 text-left text-xs font-bold text-app-text-muted uppercase tracking-wider"
                    >
                      Status
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-4 text-left text-xs font-bold text-app-text-muted uppercase tracking-wider"
                    >
                      Request Date
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-4 text-left text-xs font-bold text-app-text-muted uppercase tracking-wider"
                    >
                      Type
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-4 text-left text-xs font-bold text-app-text-muted uppercase tracking-wider"
                    >
                      Processed On
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-app-border">
                  {loading ? (
                    <tr>
                      <td colSpan={7} className="py-10 text-center">
                        <Loader />
                      </td>
                    </tr>
                  ) : filteredWithdrawals?.length > 0 ? (
                    filteredWithdrawals
                      .slice()
                      .reverse()
                      .map((item, index) => (
                        <tr
                          key={index}
                          className={
                            index % 2 === 0
                              ? "bg-app-surface-2"
                              : "bg-app-surface"
                          }
                        >
                          <td className="px-6 py-4.5 whitespace-nowrap text-xs font-mono font-bold text-app-gold">
                            #{index + 1}
                          </td>
                          <td className="px-6 py-4.5 whitespace-nowrap text-sm font-semibold text-app-text">
                            {item?.email}
                          </td>
                          <td className="px-6 py-4.5 whitespace-nowrap text-sm font-black text-app-text">
                            ${(item?.amount + item?.deduction).toFixed(2)}
                          </td>
                          <td className="px-6 py-4.5 whitespace-nowrap text-sm">
                            {getStatusBadge(item?.status)}
                          </td>
                          <td className="px-6 py-4.5 whitespace-nowrap text-sm text-app-text-muted">
                            <div className="flex items-center">
                              <CalendarIcon className="w-4 h-4 mr-1 text-app-text-muted" />
                              {item?.createdAT}
                            </div>
                          </td>
                          <td className="px-6 py-4.5 whitespace-nowrap text-sm font-bold text-app-text-muted capitalize">
                            {item?.type === "ROI" ? "Rent" : item?.type}
                          </td>
                          <td className="px-6 py-4.5 whitespace-nowrap text-sm text-app-text-muted font-medium">
                            {item?.acceptat || "-"}
                          </td>
                        </tr>
                      ))
                  ) : (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-6 py-8 text-center text-sm font-bold text-app-text-muted bg-app-surface"
                      >
                        No withdrawal requests found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>


      {withdrawalPrincipleModel && (
        <PrincipleWithdrawal
          openModel={withdrawalPrincipleModel}
          modelClose={closeAllModals}
          id={auth?.id}
        />
      )}
      {bebModal && <BebModal handleBebClose={handleBebClose} />}

    </>
  );
}