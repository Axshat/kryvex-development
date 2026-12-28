import NotepadBinding from "../../../../components/common/NotepadBinding";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBankDetails,
  addBankDetails,
  updateBankDetails,
  deleteBankDetails,
  clearMessage,
  clearErrors,
} from "../../../../redux/bankDetailsSlice";
import { Landmark, Pencil, Trash2, Loader2, CheckCircle2, XCircle } from "lucide-react";

const emptyForm = {
  account_holder_name: "",
  account_number: "",
  ifsc_code: "",
  bank_name: "",
  branch_name: "",
  upi_id: "",
};

const MyBankDetails = () => {
  const dispatch = useDispatch();
  const { data, loading, saving, deleting, error, message } = useSelector(
    (state) => state.bankDetails
  );

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    dispatch(fetchBankDetails());
  }, [dispatch]);

  useEffect(() => {
    if (data) {
      setForm({
        account_holder_name: data.account_holder_name || "",
        account_number: data.account_number || "",
        ifsc_code: data.ifsc_code || "",
        bank_name: data.bank_name || "",
        branch_name: data.branch_name || "",
        upi_id: data.upi_id || "",
      });
    }
  }, [data]);

  useEffect(() => {
    if (message) {
      setIsEditing(false);
      setShowDeleteConfirm(false);
      const t = setTimeout(() => dispatch(clearMessage()), 3000);
      return () => clearTimeout(t);
    }
  }, [message, dispatch]);

  useEffect(() => {
    if (error) {
      const t = setTimeout(() => dispatch(clearErrors()), 4000);
      return () => clearTimeout(t);
    }
  }, [error, dispatch]);

  const [ifscLoading, setIfscLoading] = useState(false);
  const [ifscError, setIfscError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "ifsc_code") {
      const upperValue = value.toUpperCase();
      setForm((prev) => ({ ...prev, ifsc_code: upperValue }));
      setIfscError("");

      if (upperValue.length === 11) {
        fetchIfscDetails(upperValue);
      }
      return;
    }

    setForm({ ...form, [name]: value });
  };

  const fetchIfscDetails = async (ifsc) => {
    setIfscLoading(true);
    try {
      const res = await fetch(`https://ifsc.razorpay.com/${ifsc}`);
      if (!res.ok) {
        setIfscError("Invalid IFSC code");
        setIfscLoading(false);
        return;
      }
      const details = await res.json();
      setForm((prev) => ({
        ...prev,
        bank_name: details.BANK || prev.bank_name,
        branch_name: details.BRANCH || prev.branch_name,
      }));
    } catch (err) {
      setIfscError("Could not verify IFSC code");
    } finally {
      setIfscLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const isNewAdd = !data;
    const action = data ? updateBankDetails(form) : addBankDetails(form);
    dispatch(action).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        dispatch(fetchBankDetails());
        if (isNewAdd) {
          setForm(emptyForm);
        }
      }
    });
  };

  const handleDelete = () => {
    dispatch(deleteBankDetails());
  };

  const handleCancel = () => {
    if (data) {
      setForm({
        account_holder_name: data.account_holder_name || "",
        account_number: data.account_number || "",
        ifsc_code: data.ifsc_code || "",
        bank_name: data.bank_name || "",
        branch_name: data.branch_name || "",
        upi_id: data.upi_id || "",
      });
    } else {
      setForm(emptyForm);
    }
    setIsEditing(false);
  };

  const showForm = isEditing || !data;

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 bg-[#060a14] text-ink min-h-screen font-sans antialiased">
      {/* Header */}
      <div className="flex items-center gap-3.5 mb-6 p-6 rounded-3xl bg-[#070b16] border border-white/10 shadow-2xl">
        <div className="w-12 h-12 rounded-2xl bg-bull/15 border border-bull/30 flex items-center justify-center text-bull-light shadow-[0_0_15px_rgba(0,240,255,0.2)] shrink-0">
          <Landmark className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-heading font-black text-ink uppercase tracking-tight">Bank Details</h2>
          <p className="text-xs font-mono text-muted uppercase tracking-widest mt-0.5">
            Used for processing withdrawal requests
          </p>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div className="mb-4 flex items-start gap-2 rounded-2xl border border-bear/30 bg-bear/15 px-4 py-3 font-mono text-xs text-bear">
          <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <p className="font-semibold">{error}</p>
        </div>
      )}
      {message && (
        <div className="mb-4 flex items-start gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/15 px-4 py-3 font-mono text-xs text-emerald-400">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <p className="font-semibold">{message}</p>
        </div>
      )}

      {/* Loading state */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-12 h-12 border-4 border-bull/20 border-t-bull-light rounded-full animate-spin"></div>
        </div>
      ) : showForm ? (
        /* ===== FORM (Add / Edit) ===== */
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/10 bg-[#070b16] shadow-2xl p-6 sm:p-8 space-y-4 font-mono text-xs"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted mb-1.5">
                Account Holder Name *
              </label>
              <input
                type="text"
                name="account_holder_name"
                value={form.account_holder_name}
                onChange={handleChange}
                required
                placeholder="As per bank records"
                className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-ink placeholder:text-muted/40 outline-none focus:border-bull-light font-bold"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted mb-1.5">
                Bank Name *
              </label>
              <input
                type="text"
                name="bank_name"
                value={form.bank_name}
                onChange={handleChange}
                required
                placeholder="e.g. State Bank of India"
                className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-ink placeholder:text-muted/40 outline-none focus:border-bull-light font-bold"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted mb-1.5">
                Account Number *
              </label>
              <input
                type="text"
                name="account_number"
                value={form.account_number}
                onChange={handleChange}
                required
                inputMode="numeric"
                placeholder="Enter account number"
                className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-gold placeholder:text-muted/40 outline-none focus:border-bull-light font-bold"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted mb-1.5">
                IFSC Code *
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="ifsc_code"
                  value={form.ifsc_code}
                  onChange={handleChange}
                  required
                  maxLength={11}
                  placeholder="e.g. SBIN0001234"
                  style={{ textTransform: "uppercase" }}
                  className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-ink placeholder:text-muted/40 outline-none focus:border-bull-light font-bold uppercase"
                />
                {ifscLoading && (
                  <div className="w-4 h-4 border-2 border-bull/20 border-t-bull-light rounded-full animate-spin absolute right-3.5 top-1/2 -translate-y-1/2" />
                )}
              </div>
              {ifscError && (
                <p className="text-[10px] text-bear mt-1 font-semibold">{ifscError}</p>
              )}
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted mb-1.5">
                Branch Name
              </label>
              <input
                type="text"
                name="branch_name"
                value={form.branch_name}
                onChange={handleChange}
                placeholder="Optional"
                className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-ink placeholder:text-muted/40 outline-none focus:border-bull-light font-bold"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-muted mb-1.5">
                UPI ID
              </label>
              <input
                type="text"
                name="upi_id"
                value={form.upi_id}
                onChange={handleChange}
                placeholder="Optional — e.g. name@upi"
                className="w-full px-4 py-3 bg-[#060a14] border border-white/10 rounded-2xl text-ink placeholder:text-muted/40 outline-none focus:border-bull-light font-bold"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-3">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-bull via-bull-light to-gold text-abyss px-6 py-3.5 text-xs font-heading font-black uppercase tracking-wider hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all disabled:opacity-60 cursor-pointer border-none"
            >
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              {data ? "Save Changes" : "Add Bank Details"}
            </button>

            {isEditing && (
              <button
                type="button"
                onClick={handleCancel}
                className="rounded-2xl border border-white/10 bg-[#060a14] px-6 py-3.5 text-xs font-bold text-muted hover:text-ink transition cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      ) : (
        /* ===== READ-ONLY VIEW ===== */
        <div className="rounded-3xl border border-white/10 bg-[#070b16] shadow-2xl overflow-hidden font-mono text-xs">
          <div className="bg-[#060a14] border-b border-white/10 px-6 py-5 flex items-center justify-between">
            <div>
              <p className="text-muted text-[10px] uppercase font-bold tracking-wider">Account Holder</p>
              <p className="text-ink font-heading font-black text-base mt-0.5">{data.account_holder_name}</p>
            </div>
            <Landmark className="w-6 h-6 text-bull-light" />
          </div>

          <div className="p-6 grid sm:grid-cols-2 gap-4">
            <InfoRow label="Bank Name" value={data.bank_name} />
            <InfoRow label="Account Number" value={maskAccountNumber(data.account_number)} />
            <InfoRow label="IFSC Code" value={data.ifsc_code} />
            <InfoRow label="Branch" value={data.branch_name || "—"} />
            <InfoRow label="UPI ID" value={data.upi_id || "—"} />
          </div>

          <div className="border-t border-white/10 px-6 py-4 flex items-center gap-3 bg-[#060a14]">
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-1.5 rounded-2xl bg-bull/15 border border-bull/30 px-4 py-2.5 text-xs font-bold text-bull-light hover:bg-bull/25 transition cursor-pointer"
            >
              <Pencil className="w-4 h-4" />
              Edit Details
            </button>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="flex items-center gap-1.5 rounded-2xl bg-bear/15 border border-bear/30 px-4 py-2.5 text-xs font-bold text-bear hover:bg-bear/25 transition cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              Delete Details
            </button>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      {showDeleteConfirm && (
        <div className="kx-overlay kx-overlay--bank fixed inset-0 z-50 flex items-center justify-center bg-[#060a14]/80 backdrop-blur-md px-4 font-mono text-xs">
          <div className="kx-notepad-host w-full max-w-sm rounded-3xl bg-[#070b16] border border-white/10 p-6 shadow-2xl">
<NotepadBinding />
            <h3 className="text-base font-heading font-black text-ink uppercase mb-2">Delete bank details?</h3>
            <p className="text-muted text-xs mb-6">
              This will remove your saved bank account. You'll need to add it again before requesting a withdrawal.
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-bear px-4 py-3 text-xs font-heading font-black text-white uppercase tracking-wider hover:bg-bear/80 transition disabled:opacity-60 cursor-pointer border-none"
              >
                {deleting && <Loader2 className="w-4 h-4 animate-spin" />}
                Delete Details
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 rounded-2xl border border-white/10 bg-[#060a14] px-4 py-3 text-xs font-bold text-muted hover:text-ink transition cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const InfoRow = ({ label, value }) => (
  <div>
    <p className="text-[10px] font-bold uppercase tracking-wider text-muted mb-0.5">{label}</p>
    <p className="text-xs font-bold text-ink break-all">{value}</p>
  </div>
);

const maskAccountNumber = (num) => {
  if (!num || num.length <= 4) return num;
  return "•••• •••• " + num.slice(-4);
};

export default MyBankDetails;