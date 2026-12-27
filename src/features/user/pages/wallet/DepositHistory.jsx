import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import ErrorAlert from "../../../../components/common/ErrorAlert";
import SuccessAlert from "../../../../components/common/SuccessAlert";
import {
  getAllDepositeByid,
  clearErrors,
  clearMessage,
} from "../../../../redux/depositSlice";
import { selectUser } from "../../../../redux/authSlice";
import Loader from "../../../../components/common/Loader";
import { getQrLink } from "../../../../redux/qrSlice";

export default function DepositHistory() {
  const dispatch = useDispatch();
  const auth = useSelector(selectUser);
  const { singleDeposite, loading, error, message } = useSelector(
    (state) => state.alldeposite
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    dispatch(getQrLink());
    dispatch(getAllDepositeByid(auth?.id));
    if (error) {
      const t = setInterval(() => dispatch(clearErrors()), 3000);
      return () => clearInterval(t);
    }
    if (message) {
      const t = setInterval(() => dispatch(clearMessage()), 3000);
      return () => clearInterval(t);
    }
  }, [dispatch, error, message, auth?.id]);

  useEffect(() => {
    setFiltered(singleDeposite ? [...singleDeposite].reverse() : []);
  }, [singleDeposite]);

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    const reversed = singleDeposite ? [...singleDeposite].reverse() : [];
    if (!val) {
      setFiltered(reversed);
    } else {
      setFiltered(
        reversed.filter((p) =>
          p?.email?.toLowerCase().includes(val.toLowerCase())
        )
      );
    }
  };

  const totalCount = singleDeposite?.length || 0;
  const pendingCount = singleDeposite?.filter((d) => d?.status === "pending").length || 0;
  const approvedCount = singleDeposite?.filter((d) => d?.status === "approved" || d?.status === "success" || d?.status === "complete").length || 0;

  return (
    <>
      <Loader isLoading={loading} />

      <div className="min-h-screen p-4 sm:p-6 bg-[#f1f5f9] text-slate-800 font-sans relative overflow-hidden">
        {message && <SuccessAlert message={message} />}
        {error && <ErrorAlert error={error} />}

        {/* Form Controls & Header Bar */}
        <div className="relative z-10 flex flex-wrap gap-4 items-center justify-between mb-6">
          <div>
            <span className="font-mono text-[10px] font-bold tracking-widest text-blue-600 px-3 py-1 bg-blue-50 rounded-full border border-blue-200 inline-flex items-center gap-2">
              VYRONEX NODE // DEPOSIT LEDGER
            </span>
            <div className="flex items-center gap-3 mt-2">
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                Deposit History
              </h3>
            </div>
          </div>

          {/* Counts & Search */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center bg-white p-1.5 rounded-2xl border border-slate-200 gap-1.5 shadow-sm">
              <div className="px-3 py-1.5 bg-slate-50 rounded-xl flex items-center gap-2 border border-slate-100">
                <span className="text-sm font-extrabold text-emerald-500 font-mono">{approvedCount}</span>
                <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Approved</span>
              </div>
              <div className="px-3 py-1.5 bg-slate-50 rounded-xl flex items-center gap-2 border border-slate-100">
                <span className="text-sm font-extrabold text-amber-500 font-mono">{pendingCount}</span>
                <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Pending</span>
              </div>
              <div className="px-3 py-1.5 bg-slate-50 rounded-xl flex items-center gap-2 border border-slate-100">
                <span className="text-sm font-extrabold text-slate-700 font-mono">{totalCount}</span>
                <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Total</span>
              </div>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-[240px]">
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearch}
                placeholder="Search by email..."
                className="w-full h-11 pl-4 pr-4 text-xs font-bold text-slate-800 bg-white border border-slate-200 rounded-xl outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-blue-400 shadow-sm focus:shadow-md"
              />
            </div>
          </div>
        </div>

        {/* Table Container */}
        <div className="relative z-10 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-separate border-spacing-0 min-w-[700px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  {["# ID", "User Context", "Amount", "Status", "Timestamp", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-3.5 text-[10px] font-bold tracking-wider uppercase text-slate-500 text-left whitespace-nowrap border-b border-slate-200">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered?.length > 0 ? (
                  filtered.map((item, index) => {
                    const st = item?.status;
                    const isApproved = st === "approved" || st === "success" || st === "complete";
                    const isPending = st === "pending" || st === "inProgress";

                    const statusBgClass = isApproved
                      ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                      : isPending 
                        ? "bg-amber-50 text-amber-600 border-amber-200" 
                        : "bg-red-50 text-red-600 border-red-200";
                        
                    const beaconBgClass = isApproved
                      ? "bg-emerald-500"
                      : isPending ? "bg-amber-500 animate-pulse" : "bg-red-500";

                    const initial = item?.email?.charAt(0)?.toUpperCase() || "?";
                    const date = item?.createdAT
                      ? new Date(item.createdAT).toLocaleDateString("en-IN", {
                          day: "2-digit", month: "short", year: "numeric",
                        })
                      : "N/A";

                    return (
                      <tr key={index} className="transition-all duration-200 hover:bg-slate-50 border-b border-slate-100 last:border-none">
                        <td className="px-5 py-4 border-b border-slate-100">
                          <span className="font-mono text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </td>

                        <td className="px-5 py-4 border-b border-slate-100">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-xs font-bold text-blue-600 uppercase shadow-sm">
                              {initial}
                            </div>
                            <span className="text-xs sm:text-sm font-bold text-slate-800 truncate max-w-[200px]">
                              {item?.email}
                            </span>
                          </div>
                        </td>

                        <td className="px-5 py-4 border-b border-slate-100">
                          <span className="font-mono text-sm font-black text-slate-800">
                            ${Number(item?.amount || 0).toLocaleString()}
                          </span>
                        </td>

                        <td className="px-5 py-4 border-b border-slate-100">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] font-bold tracking-wide uppercase border ${statusBgClass}`}>
                            <span className={`inline-block rounded-full h-1.5 w-1.5 ${beaconBgClass}`} />
                            {item?.status}
                          </span>
                        </td>

                        <td className="px-5 py-4 border-b border-slate-100">
                          <span className="text-xs text-slate-500 font-mono font-medium">
                            {date}
                          </span>
                        </td>

                        <td className="px-5 py-4 border-b border-slate-100">
                          {isPending ? (
                            <button className="text-xs font-bold px-4 py-1.5 rounded-lg bg-[linear-gradient(90deg,#0055FF,#00B4FF,#ED1C24)] text-white shadow-sm hover:opacity-90 transition-opacity">
                              Accept
                            </button>
                          ) : (
                            <button className="text-xs font-bold px-4 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed shadow-none" disabled>
                              Settled
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="6">
                      <div className="flex flex-col items-center gap-3 py-12 px-6 text-center">
                        <p className="text-sm text-slate-800 font-bold">No deposit records found.</p>
                        <p className="font-mono text-xs text-slate-500">
                          Your deposit transactions will be listed here.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
