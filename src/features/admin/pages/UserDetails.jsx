import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Calendar,
  Copy,
  CheckCircle,
  XCircle,
  Shield,
  Briefcase,
  DollarSign,
  Link as LinkIcon,
  Network,
  Save,
  Lock,
} from "lucide-react";
import SuccessAlert from "@/components/common/SuccessAlert";
import ErrorAlert from "@/components/common/ErrorAlert";
import {
  getUser,
  updateUsers,
  clearErrors,
  clearMessage,
} from "@/redux/userSlice";
import api from "../../../services/api/axiosInstance";

export default function UserDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { singleuser, loading, error, message } = useSelector(
    (state) => state.users,
  );
  const { admin } = useSelector((state) => state.auth);

  const [editUser, setEditUser] = useState([]);

  // OTP States
  const [showOtpSection, setShowOtpSection] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState("");
  const [otpSuccess, setOtpSuccess] = useState("");
  const [resendTimer, setResendTimer] = useState(0);
  const [pendingUpdateData, setPendingUpdateData] = useState(null);

  useEffect(() => {
    dispatch(getUser(id));
  }, [id]);

  useEffect(() => {
    if (error) {
      const errorInterval = setInterval(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearInterval(errorInterval);
    }
  }, [error]);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditUser((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const sendOTP = async () => {
    try {
      setOtpLoading(true);
      setOtpError("");
      const res = await api.post("/auth/verification");
      const data = res.data;

      if (data?.success !== false) {
        setShowOtpSection(true);
        setOtpSuccess(data?.message || "OTP sent successfully to your email");
        setResendTimer(60);
        setTimeout(() => setOtpSuccess(""), 3000);
        setTimeout(() => {
          document.getElementById("otp-section")?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }, 100);
      } else {
        setOtpError(data?.message || data?.error || "Failed to send OTP");
        setTimeout(() => setOtpError(""), 3000);
      }
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Network error. Please try again.";
      setOtpError(msg);
      setTimeout(() => setOtpError(""), 3000);
    } finally {
      setOtpLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    const otpCode = otp.join("");
    if (otpCode.length !== 6) {
      setOtpError("Please enter complete OTP");
      setTimeout(() => setOtpError(""), 3000);
      return;
    }

    try {
      setOtpLoading(true);
      setOtpError("");
      const res = await api.post("/auth/otp-code", { otp: otpCode });
      const data = res.data;

      if (data?.success) {
        setOtpSuccess(data?.message || "OTP verified successfully!");
        setTimeout(async () => {
          try {
            await dispatch(
              updateUsers({ id: id, updatedData: pendingUpdateData }),
            ).unwrap();
            // Backend response shape for update may not match `singleuser`,
            // so refetch explicitly to guarantee fresh data on screen.
            dispatch(getUser(id));
          } catch (e) {
            // error already captured in redux `error` state via rejected case
          }
          setShowOtpSection(false);
          setOtp(["", "", "", "", "", ""]);
          setPendingUpdateData(null);
          setOtpError("");
          setOtpSuccess("");
        }, 1000);
      } else {
        const errorMessage = data?.error || data?.message || "Invalid OTP";
        setOtpError(errorMessage);
        setTimeout(() => setOtpError(""), 3000);
      }
    } catch (err) {
      const msg =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        err?.message ||
        "Network error. Please try again.";
      setOtpError(msg);
      setTimeout(() => setOtpError(""), 3000);
    } finally {
      setOtpLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      setTimeout(() => {
        document.getElementById(`otp-${index + 1}`)?.focus();
      }, 10);
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;
    const newOtp = pastedData.split("").concat(Array(6).fill("")).slice(0, 6);
    setOtp(newOtp);
    const nextEmptyIndex = newOtp.findIndex((digit) => !digit);
    const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex;
    setTimeout(() => {
      document.getElementById(`otp-${focusIndex}`)?.focus();
    }, 10);
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        const newOtp = [...otp];
        newOtp[index - 1] = "";
        setOtp(newOtp);
        setTimeout(() => {
          document.getElementById(`otp-${index - 1}`)?.focus();
        }, 10);
      } else if (otp[index]) {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      }
    }
  };

  const handleSaveChanges = async () => {
    if (Object.keys(editUser).length === 0) {
      alert("Please make some changes before saving");
      return;
    }
    const confirmed = window.confirm(
      `Are you sure you want to update ${singleuser?.username}'s details?`,
    );
    if (!confirmed) return;
    setPendingUpdateData({ ...editUser, updated_at: new Date().toISOString() });
    await sendOTP();
  };

  const handleCancelOtp = () => {
    setShowOtpSection(false);
    setOtp(["", "", "", "", "", ""]);
    setOtpError("");
    setOtpSuccess("");
    setPendingUpdateData(null);
    setResendTimer(0);
  };

  return (
    <div
      className={`${loading ? "h-[560px] items-center justify-center flex" : "min-h-screen"} bg-[#060a14] text-ink p-3 sm:p-5 md:p-8 font-sans antialiased`}
    >
      {loading ? (
        <div className="flex flex-col justify-center items-center py-16 space-y-4">
          <div className="w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin"></div>
          <span className="text-muted text-xs font-mono uppercase tracking-widest font-bold">
            Loading user details...
          </span>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => window.history.back()}
              className="px-3.5 py-2 rounded-xl bg-[#0b101d] border border-white/10 hover:border-cyan-400/40 text-xs font-mono font-bold text-slate-300 hover:text-cyan-300 transition-all cursor-pointer flex items-center gap-2"
            >
              <span>←</span>
              <span>Back to Users</span>
            </button>
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="px-3 py-1.5 rounded-xl bg-[#0b101d] border border-white/10 text-slate-400">
                ID: <span className="text-slate-100 font-bold">#{id}</span>
              </span>
              <span
                className={`px-3 py-1.5 rounded-xl border font-bold uppercase text-[10px] tracking-wider ${
                  singleuser?.status === "unblock"
                    ? "bg-emerald-500/10 border-emerald-400/30 text-emerald-400"
                    : "bg-rose-500/10 border-rose-400/30 text-rose-400"
                }`}
              >
                {singleuser?.status === "unblock" ? "Unblocked" : "Blocked"}
              </span>
            </div>
          </div>

          {/* Header Alerts */}
          {(message || error) && (
            <div className="flex flex-col gap-3">
              {message && (
                <SuccessAlert
                  message={message}
                  onClose={() => dispatch(clearMessage())}
                />
              )}
              {error && <ErrorAlert error={error} />}
            </div>
          )}

          {/* Reborn Profile Hero Header */}
          <div className="relative rounded-3xl bg-[#070b16] border border-white/10 shadow-2xl overflow-hidden">
            {/* Atmospheric Banner */}
            <div className="h-28 sm:h-36 w-full relative overflow-hidden bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-amber-500/15">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.25),transparent_55%)]" />
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
            </div>

            <div className="px-5 pb-6 sm:px-8 sm:pb-8 relative">
              <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 -mt-12 sm:-mt-16">
                <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
                  {/* Avatar */}
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-[#070b16] p-1.5 shadow-2xl border border-white/15 flex-shrink-0 relative">
                    <div className="w-full h-full rounded-2xl bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 flex items-center justify-center border border-white/10 overflow-hidden text-cyan-300">
                      <User className="w-10 h-10 sm:w-12 sm:h-12" />
                    </div>
                    <div
                      className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-[3px] border-[#070b16] shadow-lg ${
                        singleuser?.is_active === "active"
                          ? "bg-emerald-400"
                          : "bg-slate-500"
                      }`}
                      title={singleuser?.is_active === "active" ? "Active" : "Inactive"}
                    />
                  </div>

                  {/* Identity */}
                  <div className="pb-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h1 className="text-2xl sm:text-3xl font-heading font-black text-ink tracking-tight capitalize">
                        {singleuser?.username || "Unknown User"}
                      </h1>
                      <span className="px-3 py-1 bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 rounded-full text-[10px] font-mono font-black uppercase tracking-widest">
                        {singleuser?.role || "User"}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase tracking-widest border ${
                          singleuser?.is_active === "active"
                            ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/30"
                            : "bg-slate-500/15 text-slate-300 border-white/10"
                        }`}
                      >
                        {singleuser?.is_active || "inactive"}
                      </span>
                    </div>
                    <p className="text-muted text-xs font-mono flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="select-all">{singleuser?.email || "No email provided"}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* 4-Card KPI Strip */}
              <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 pt-5 border-t border-white/10 font-mono">
                <div className="p-3.5 rounded-2xl bg-black/35 border border-white/[0.08] flex flex-col gap-1">
                  <span className="text-[10px] text-muted uppercase tracking-wider font-extrabold">
                    Total Team
                  </span>
                  <span className="text-lg sm:text-xl font-black text-cyan-300 flex items-center gap-1.5 tabular-nums">
                    <Network className="w-4 h-4 text-cyan-400" />
                    {singleuser?.total_team || "0"}
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-black/35 border border-white/[0.08] flex flex-col gap-1">
                  <span className="text-[10px] text-muted uppercase tracking-wider font-extrabold">
                    ROI / Day
                  </span>
                  <span className="text-lg sm:text-xl font-black text-emerald-400 flex items-center gap-1.5 tabular-nums">
                    <DollarSign className="w-4 h-4 text-emerald-400" />
                    {singleuser?.roi_day || "0.00"}
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-black/35 border border-white/[0.08] flex flex-col gap-1">
                  <span className="text-[10px] text-muted uppercase tracking-wider font-extrabold">
                    Paid Member
                  </span>
                  <span className="text-lg sm:text-xl font-black text-ink flex items-center gap-1.5 capitalize">
                    <Shield
                      className={`w-4 h-4 ${singleuser?.paid_member === "yes" ? "text-emerald-400" : "text-muted"}`}
                    />
                    {singleuser?.paid_member || "No"}
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-black/35 border border-white/[0.08] flex flex-col gap-1">
                  <span className="text-[10px] text-muted uppercase tracking-wider font-extrabold">
                    Referral Code
                  </span>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base sm:text-lg font-black text-amber-400 tracking-wider truncate">
                      {singleuser?.refferal_code || "N/A"}
                    </span>
                    <button
                      type="button"
                      className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-muted hover:text-ink border border-white/10 bg-white/[0.03] cursor-pointer shrink-0"
                      onClick={() => {
                        navigator.clipboard.writeText(
                          singleuser?.refferal_code || "",
                        );
                        alert("Copied!");
                      }}
                      title="Copy Referral Code"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Asymmetric 12-Col Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Sidebar: Activity & Network (4 cols) */}
            <div className="lg:col-span-4 space-y-5 font-mono text-xs">
              {/* Card 1: Dates & Activity */}
              <div className="rounded-3xl bg-[#070b16] border border-white/10 p-5 shadow-xl">
                <div className="flex items-center gap-2.5 mb-4 border-b border-white/10 pb-3">
                  <div className="p-2 bg-cyan-500/15 rounded-xl text-cyan-300 border border-cyan-400/30">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-heading font-black text-ink uppercase tracking-tight">
                    Activity Log
                  </h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-1.5 border-b border-white/[0.05]">
                    <span className="text-muted font-bold">Last Login</span>
                    <span className="font-bold text-ink tabular-nums">
                      {singleuser?.last_login || " - "}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1.5 border-b border-white/[0.05]">
                    <span className="text-muted font-bold">Created At</span>
                    <span className="font-bold text-ink tabular-nums">
                      {singleuser?.created_at || " - "}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1.5 border-b border-white/[0.05]">
                    <span className="text-muted font-bold">Verified At</span>
                    <span className="font-bold text-ink tabular-nums">
                      {singleuser?.verify_at || " - "}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1.5 border-b border-white/[0.05]">
                    <span className="text-muted font-bold">Updated At</span>
                    <span className="font-bold text-ink tabular-nums">
                      {singleuser?.updated_at || " - "}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1.5">
                    <span className="text-muted font-bold">Activation Date</span>
                    <span className="font-bold text-ink tabular-nums">
                      {singleuser?.activation_date || " - "}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card 2: Network & Affiliation */}
              <div className="rounded-3xl bg-[#070b16] border border-white/10 p-5 shadow-xl">
                <div className="flex items-center gap-2.5 mb-4 border-b border-white/10 pb-3">
                  <div className="p-2 bg-indigo-500/15 rounded-xl text-indigo-300 border border-indigo-400/30">
                    <LinkIcon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-heading font-black text-ink uppercase tracking-tight">
                    Network &amp; Affiliation
                  </h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-1.5 border-b border-white/[0.05]">
                    <span className="text-muted font-bold">Referred By</span>
                    <span className="font-bold text-cyan-300">
                      {singleuser?.reffer_by || " - "}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1.5">
                    <span className="text-muted font-bold">Business Balance</span>
                    <span className="font-black text-amber-400 tabular-nums">
                      ${singleuser?.business || "0"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Main Panel: Settings or OTP (8 cols) */}
            <div className="lg:col-span-8">

          {/* Editable Section / Settings Panel */}
          {!showOtpSection && (
            <div className="rounded-3xl bg-[#070b16] border border-white/10 shadow-2xl overflow-hidden">
              <div className="border-b border-white/10 bg-[#060a14] px-6 py-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-bull/15 border border-bull/30 flex items-center justify-center text-bull-light">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-heading font-black text-ink uppercase tracking-tight">
                    Account Settings
                  </h2>
                  <p className="text-xs font-mono text-muted">
                    Manage user profile, statuses, and balances
                  </p>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5 font-mono">
                  {/* Form Group: Identity */}
                  <div className="col-span-full mb-1">
                    <h3 className="text-xs font-bold text-bull-light uppercase tracking-widest border-b border-white/10 pb-2">
                      Identity & Access
                    </h3>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-muted uppercase tracking-wider">
                      Username
                    </label>
                    <input
                      type="text"
                      name="username"
                      defaultValue={singleuser?.username}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-xs text-ink placeholder:text-muted/40 outline-none focus:border-bull-light transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-muted uppercase tracking-wider">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      defaultValue={singleuser?.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-xs text-ink placeholder:text-muted/40 outline-none focus:border-bull-light transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-muted uppercase tracking-wider">
                      Password
                    </label>
                    <input
                      type="text"
                      name="password"
                      defaultValue={singleuser?.password}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-xs text-ink placeholder:text-muted/40 outline-none focus:border-bull-light transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-muted uppercase tracking-wider">
                      Role
                    </label>
                    <select
                      name="role"
                      disabled
                      defaultValue={singleuser?.role}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-xs text-muted outline-none opacity-50 cursor-not-allowed appearance-none"
                    >
                      <option value="user" className="bg-[#070b16] text-ink">
                        User
                      </option>
                      <option value="admin" className="bg-[#070b16] text-ink">
                        Admin
                      </option>
                    </select>
                  </div>

                  {/* Form Group: Statuses */}
                  <div className="col-span-full mt-3 mb-1">
                    <h3 className="text-xs font-bold text-[#4fd8ff] uppercase tracking-widest border-b border-white/10 pb-2">
                      Account Statuses
                    </h3>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-muted uppercase tracking-wider">
                      Account Status
                    </label>
                    <select
                      name="status"
                      defaultValue={singleuser?.status}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-xs text-ink outline-none focus:border-bull-light transition-all cursor-pointer"
                    >
                      <option
                        value="unblock"
                        className="bg-[#070b16] text-emerald-400"
                      >
                        Unblocked
                      </option>
                      <option value="block" className="bg-[#070b16] text-bear">
                        Blocked
                      </option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-muted uppercase tracking-wider">
                      Is Active
                    </label>
                    <select
                      name="is_active"
                      defaultValue={singleuser?.is_active}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-xs text-ink outline-none focus:border-bull-light transition-all cursor-pointer"
                    >
                      <option
                        value="active"
                        className="bg-[#070b16] text-emerald-400"
                      >
                        Active
                      </option>
                      <option
                        value="inactive"
                        className="bg-[#070b16] text-[#4fd8ff]"
                      >
                        Inactive
                      </option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-muted uppercase tracking-wider">
                      ROI Status
                    </label>
                    <select
                      name="roi_status"
                      defaultValue={singleuser?.roi_status}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-xs text-ink outline-none focus:border-bull-light transition-all cursor-pointer"
                    >
                      <option
                        value="open"
                        className="bg-[#070b16] text-emerald-400"
                      >
                        Open
                      </option>
                      <option value="close" className="bg-[#070b16] text-bear">
                        Close
                      </option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-muted uppercase tracking-wider">
                      Level Status
                    </label>
                    <select
                      name="level_status"
                      defaultValue={singleuser?.level_status}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-xs text-ink outline-none focus:border-bull-light transition-all cursor-pointer"
                    >
                      <option
                        value="open"
                        className="bg-[#070b16] text-emerald-400"
                      >
                        Open
                      </option>
                      <option value="close" className="bg-[#070b16] text-bear">
                        Close
                      </option>
                    </select>
                  </div>

                  {/* Form Group: Personal & Financial */}
                  <div className="col-span-full mt-3 mb-1">
                    <h3 className="text-xs font-bold text-bull-light uppercase tracking-widest border-b border-white/10 pb-2">
                      Personal & Financials
                    </h3>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-muted uppercase tracking-wider">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="fullname"
                      defaultValue={singleuser?.fullname || ""}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-xs text-ink placeholder:text-muted/40 outline-none focus:border-bull-light transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-muted uppercase tracking-wider">
                      Phone
                    </label>
                    <input
                      type="number"
                      name="phone"
                      defaultValue={singleuser?.phone || ""}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-xs text-ink placeholder:text-muted/40 outline-none focus:border-bull-light transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-muted uppercase tracking-wider">
                      Business
                    </label>
                    <input
                      type="number"
                      name="business"
                      defaultValue={singleuser?.business || ""}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-xs text-ink placeholder:text-muted/40 outline-none focus:border-bull-light transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-muted uppercase tracking-wider">
                      Referred By
                    </label>
                    <input
                      type="text"
                      disabled
                      name="reffer_by"
                      defaultValue={singleuser?.reffer_by}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-xs text-muted outline-none opacity-50 cursor-not-allowed"
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end mt-6 pt-4 border-t border-white/10">
                  <button
                    className="px-6 py-3.5 bg-gradient-to-r from-bull via-bull-light to-[#2f8bff] text-abyss rounded-2xl hover:shadow-[0_0_25px_rgba(0,240,255,0.3)] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center gap-2 text-xs font-heading font-black uppercase tracking-wider border-none cursor-pointer"
                    onClick={handleSaveChanges}
                    disabled={otpLoading || loading}
                  >
                    {otpLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-abyss/30 border-t-abyss rounded-full animate-spin"></div>
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        <span>Save Changes</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Secure OTP Verification Section */}
          {showOtpSection && (
            <div
              id="otp-section"
              className="rounded-3xl bg-[#070b16] border border-white/10 shadow-2xl overflow-hidden mt-6 max-w-xl mx-auto relative font-sans"
            >
              {/* Top Accent Line */}
              <div className="h-[2px] w-full bg-gradient-to-r from-bull-light via-gold to-bull-light opacity-80" />

              <div className="p-6 sm:p-8 relative z-10">
                {/* Lock Icon */}
                <div className="flex justify-center mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-bull/15 flex items-center justify-center border border-bull/30 text-bull-light shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                    <Lock className="w-7 h-7" />
                  </div>
                </div>

                {/* Title */}
                <div className="text-center mb-6">
                  <h2 className="text-xl font-heading font-black uppercase tracking-tight text-ink mb-2">
                    Security Verification
                  </h2>
                  <p className="text-xs font-mono text-muted leading-relaxed">
                    To protect this account, please enter the 6-digit
                    authorization code sent to
                  </p>
                  <span className="font-bold text-[#4fd8ff] inline-block mt-2 px-4 py-1.5 bg-[#060a14] rounded-xl border border-white/10 text-xs font-mono">
                    {admin?.email}
                  </span>
                </div>

                {/* Error */}
                {otpError && (
                  <div className="mb-4 p-3.5 bg-red-500/10 border border-red-500/30 rounded-2xl flex items-center gap-2 text-red-400 font-mono text-xs font-bold">
                    <XCircle className="w-4 h-4 flex-shrink-0" />
                    <p>{otpError}</p>
                  </div>
                )}

                {/* Success */}
                {otpSuccess && (
                  <div className="mb-4 p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    <p>{otpSuccess}</p>
                  </div>
                )}

                {/* OTP Boxes */}
                <div className="flex justify-center gap-3 mb-6">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      onPaste={index === 0 ? handleOtpPaste : undefined}
                      disabled={otpLoading}
                      className="w-12 h-14 text-center text-2xl font-black bg-[#060a14] border-2 border-white/20 text-[#4fd8ff] rounded-2xl focus:border-bull-light focus:shadow-[0_0_10px_rgba(0,240,255,0.2)] outline-none transition-all disabled:opacity-50 caret-transparent"
                    />
                  ))}
                </div>

                {/* Resend Timer */}
                <div className="text-center text-xs font-mono mb-6">
                  {resendTimer > 0 ? (
                    <p className="text-muted flex items-center justify-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-bull-light animate-ping"></span>
                      Resend code available in{" "}
                      <span className="font-bold text-[#4fd8ff]">
                        {resendTimer}s
                      </span>
                    </p>
                  ) : (
                    <button
                      onClick={sendOTP}
                      disabled={otpLoading}
                      className="text-bull-light hover:underline font-bold transition-colors disabled:opacity-50 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-transparent border-none cursor-pointer"
                    >
                      {otpLoading && (
                        <div className="w-3.5 h-3.5 border-2 border-bull/30 border-t-bull-light rounded-full animate-spin" />
                      )}
                      Resend Authorization Code
                    </button>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleCancelOtp}
                    disabled={otpLoading}
                    className="flex-1 py-3.5 rounded-2xl text-xs font-heading font-black uppercase tracking-wider bg-[#060a14] border border-white/10 hover:border-white/30 text-muted hover:text-ink transition-all cursor-pointer disabled:opacity-50"
                  >
                    Cancel Update
                  </button>
                  <button
                    onClick={handleVerifyOTP}
                    disabled={otpLoading || otp.some((d) => !d)}
                    className="flex-1 py-3.5 rounded-2xl text-xs font-heading font-black uppercase tracking-wider bg-gradient-to-r from-bull via-bull-light to-[#2f8bff] text-abyss shadow-lg hover:shadow-[0_0_25px_rgba(0,240,255,0.3)] transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 border-none"
                  >
                    {otpLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-abyss/30 border-t-abyss rounded-full animate-spin" />
                        <span>Verifying...</span>
                      </>
                    ) : (
                      <>
                        <Shield className="w-4 h-4" />
                        <span>Verify & Apply</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}