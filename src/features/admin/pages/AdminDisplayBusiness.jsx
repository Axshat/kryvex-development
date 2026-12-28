import NotepadBinding from "../../../components/common/NotepadBinding";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// CHANGE: apni slices wale folder ka sahi path likho (jahan store.js aur topupSlice.js hain)
import {
  getUserDisplayBusiness,
  setDisplayBusiness,
  clearErrors,
  clearMessage,
} from "../redux/displayBusinessSlice";
import SuccessAlert from "../../../components/common/SuccessAlert";
import ErrorAlert from "../../../components/common/ErrorAlert";

// Admin modal: kisi user ka "display business" add / set karo.
// Ye amount sirf user ko dikhta hai. ROI, income, level ya limit me kahin use nahi hota.
const AdminDisplayBusiness = ({ onClose, userId, name, onSaved }) => {
  const dispatch = useDispatch();
  const { singleAmount, loading, error, message } = useSelector(
    (state) => state.displayBusiness
  );

  const [mode, setMode] = useState("add"); // "add" = current me jodo, "set" = seedha naya amount
  const [value, setValue] = useState("");

  // Modal khulte hi current amount lao
  useEffect(() => {
    if (userId) dispatch(getUserDisplayBusiness(userId));
    return () => {
      dispatch(clearErrors());
      dispatch(clearMessage());
    };
  }, [dispatch, userId]);

  const current = Number(singleAmount || 0);
  const input = Number(value || 0);
  const finalAmount = mode === "add" ? current + input : input;
  const isInvalid = value === "" || isNaN(input) || input < 0;

  const handleSave = async (e) => {
    e.preventDefault();
    if (isInvalid) return;

    const result = await dispatch(
      setDisplayBusiness({ user_id: userId, amount: finalAmount.toFixed(2) })
    );

    if (setDisplayBusiness.fulfilled.match(result)) {
      setValue("");
      dispatch(getUserDisplayBusiness(userId));
      if (onSaved) onSaved();
    }
  };

  return (
    <div
      className="kx-overlay kx-overlay--business fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="kx-notepad-host w-full max-w-md rounded-3xl bg-[#070b16] border border-white/10 shadow-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
<NotepadBinding />
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4 mb-5">
          <div>
            <h3 className="text-ink font-heading font-black text-lg tracking-tight">
              Add fund (display only)
            </h3>
            <p className="text-muted text-xs mt-1">
              User: <span className="text-bull-light font-bold">{name}</span> (ID {userId})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-muted hover:text-ink transition-colors text-xl leading-none cursor-pointer"
          >
            &times;
          </button>
        </div>

        {message && <div className="mb-4"><SuccessAlert message={message} /></div>}
        {error && <div className="mb-4"><ErrorAlert error={error} /></div>}

        <form onSubmit={handleSave} className="space-y-4">
          {/* Current amount */}
          <div className="rounded-2xl bg-[#060a14] border border-white/10 px-4 py-3">
            <p className="text-muted text-xs">Currently showing to user</p>
            <p className="text-ink font-black text-2xl mt-0.5">${current.toFixed(2)}</p>
          </div>

          {/* Mode */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { key: "add", label: "Add to current" },
              { key: "set", label: "Set exact amount" },
            ].map((m) => (
              <button
                key={m.key}
                type="button"
                onClick={() => setMode(m.key)}
                className={`px-3 py-2 text-xs font-bold rounded-2xl border transition-all cursor-pointer ${
                  mode === m.key
                    ? "bg-bull/15 border-bull-light text-bull-light"
                    : "bg-[#060a14] border-white/10 text-muted hover:border-bull-light hover:text-bull-light"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Amount input */}
          <div>
            <label htmlFor="display-business-amount" className="block text-muted text-xs mb-1.5">
              {mode === "add" ? "Amount to add" : "New amount"}
            </label>
            <input
              id="display-business-amount"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="0.00"
              className="w-full px-4 py-3 rounded-2xl bg-[#060a14] border border-white/10 text-ink placeholder:text-muted/50 focus:outline-none focus:border-bull-light"
            />
            {!isInvalid && (
              <p className="text-muted text-xs mt-2">
                User will see: <span className="text-ink font-bold">${finalAmount.toFixed(2)}</span>
              </p>
            )}
          </div>

          <p className="text-muted text-xs">
            This number is only shown on the dashboard. It does not affect ROI, income, levels or limits.
          </p>

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 text-sm font-bold text-muted bg-[#060a14] border border-white/10 rounded-2xl hover:bg-white/5 hover:text-ink transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || isInvalid}
              className="flex-1 px-4 py-3 text-sm font-black rounded-2xl bg-gradient-to-r from-bull via-bull-light to-gold text-abyss disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              {loading ? "Saving..." : "Save amount"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminDisplayBusiness;