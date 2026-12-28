import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Spinner from "../../../components/common/Spinner";
import { getUserbyemail } from "../../../redux/userSlice";
import { addTopup, clearErrors, clearMessage } from "../../../redux/topupSlice";
import { X, ShieldCheck, Mail, Layers, DollarSign, Zap } from "lucide-react";

export default function UserRetopupModel({ openModel, modelClose }) {
  const dispatch = useDispatch();
  const { allplans } = useSelector((state) => state.allplans);
  const { emailuser, singleuser } = useSelector((state) => state.allusers);
  const { auth } = useSelector((state) => state.auth);
  const { loading, error, message } = useSelector((state) => state.alltopup);
  const [investment_amount, setInvestment_amount] = useState(null);
  const [amount, setAmount] = useState();
  const [plan, setPlan] = useState();
  const [userby, setUserby] = useState();

  useEffect(() => {
    if (userby && userby !== auth?.email) {
      dispatch(getUserbyemail(userby));
    }
  }, [userby]);

  useEffect(() => {
    if (error) {
      const errorInterval = setInterval(() => {
        dispatch(clearErrors());
      }, 3000);
      return () => clearInterval(errorInterval);
    }
    if (message) {
      const messageInterval = setInterval(() => {
        dispatch(clearMessage());
      }, 3000);
      return () => clearInterval(messageInterval);
    }
  }, [dispatch, error, message]);

  useEffect(() => {
    if (emailuser && emailuser?.entry_fees === 0) {
    }
  }, [emailuser]);

  const handleSaveChanges = (e) => {
    if (amount < plan?.min || (plan?.max !== null && amount > plan?.max)) {
      alert(
        `Amount must be between ${plan?.min} and ${plan?.max ? plan?.max : "infinity"
        }.`
      );
      return;
    }
    e.preventDefault();
    const form = e.target.closest("form");
    if (form.checkValidity()) {
      const allValues = {
        userby_id: auth?.id,
        userto_id: emailuser?.id,
        id: plan?.id,
        amount: plan?.id === 4 ? plan?.monthly_price : investment_amount,
      };
      dispatch(addTopup({ values: allValues }));
      modelClose();
    } else {
      form.reportValidity();
    }
  };

  return (
    <Dialog open={openModel} onClose={modelClose} className="relative z-50 font-sans">
      <DialogBackdrop transition className="fixed inset-0 bg-slate-950/75 backdrop-blur-lg transition-opacity duration-300 data-[closed]:opacity-0" />

      <div className="fixed inset-0 z-10 overflow-y-auto flex items-center justify-center p-4">
        <DialogPanel
          transition
          className="kx-dialog kx-dialog--retopup relative w-full max-w-md rounded-3xl p-[1.5px] bg-gradient-to-br from-amber-300/70 via-cyan-400/60 to-emerald-400/70 shadow-[0_0_50px_-10px_rgba(34,211,238,0.4)] transition-all duration-300 ease-out data-[closed]:scale-95 data-[closed]:opacity-0 data-[closed]:translate-y-4"
        >
          <div className="relative overflow-hidden rounded-[22px] bg-[#0d1526] bg-[linear-gradient(to_bottom,transparent_31px,rgba(56,189,248,0.08)_32px)] bg-[length:100%_32px]">
            {/* Notepad Spiral Rings */}
            <div className="relative z-20 flex items-center justify-around px-8 pt-2.5 pb-1.5 bg-slate-950/60 border-b border-amber-300/20">
              {[...Array(7)].map((_, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className="w-2 h-4 rounded-full bg-gradient-to-b from-amber-200 via-cyan-300 to-slate-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                  <span className="w-3 h-1 -mt-0.5 rounded-full bg-slate-950 border border-white/20" />
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl animate-pulse" />

          {/* Split Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <DialogTitle as="h3" className="text-base font-extrabold text-slate-100 uppercase tracking-tight">
                  Member <span className="nw-text-gradient">top-up</span>
                </DialogTitle>
                <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                  Fund another member’s account
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (typeof modelClose === "function") modelClose();
              }}
              className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 hover:border-cyan-400/50 flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form content */}
          <div className="p-5 space-y-4">
            <form className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="email"
                  className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest"
                >
                  User Email / Username
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400" />
                  <input
                    type="text"
                    id="email"
                    name="email"
                    className="w-full pl-11 pr-4 py-3.5 text-xs font-mono font-bold text-slate-100 rounded-2xl bg-black/45 border border-white/10 focus:border-cyan-400 placeholder:text-slate-500 outline-none transition-all"
                    placeholder="Enter user email & username"
                    onChange={(e) => setUserby(e.target.value)}
                  />
                </div>
              </div>

              {emailuser && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="plan"
                    className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest"
                  >
                    Select Plan
                  </label>
                  <div className="relative">
                    <Layers className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400" />
                    <select
                      id="plan"
                      name="id"
                      className="w-full pl-11 pr-10 py-3.5 rounded-2xl text-xs font-mono font-bold text-slate-100 bg-black/45 border border-white/10 focus:border-cyan-400 outline-none transition-all appearance-none cursor-pointer"
                      onChange={(e) => {
                        const selectedPlanId = e.target.value;
                        const selectedPlan = allplans.find(
                          (plan) => plan.id.toString() === selectedPlanId
                        );
                        setPlan(selectedPlan);
                      }}
                      required
                    >
                      <option value="">Select a plan</option>
                      {allplans
                        ?.filter((item) => {
                          if (emailuser && emailuser?.entry_fees === 0) {
                            return item.name === "agreement";
                          } else {
                            return item.name !== "agreement";
                          }
                        })
                        .map((plan) => (
                          <option key={plan.id} value={plan.id}>
                            {plan.name} - ${plan.monthly_price} Activation Plan
                          </option>
                        ))}
                    </select>
                  </div>
                </div>
              )}

              {emailuser && emailuser?.is_active === "active" && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="investment_amount"
                    className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest"
                  >
                    Investment Amount
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400" />
                    <input
                      type="number"
                      id="investment_amount"
                      name="investment_amount"
                      className="w-full pl-11 pr-4 py-3.5 text-xs font-mono font-bold text-slate-100 rounded-2xl bg-black/45 border border-white/10 focus:border-cyan-400 placeholder:text-slate-500 outline-none transition-all"
                      placeholder="Multiple of 100, minimum 200"
                      onChange={(e) => setInvestment_amount(e.target.value)}
                      required
                    />
                  </div>
                  <p className="text-[11px] font-mono text-slate-400 mt-1">
                    Enter an amount that is a multiple of 100, with a minimum value of 200.
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={!emailuser}
                onClick={handleSaveChanges}
                className="w-full py-3.5 rounded-2xl font-mono font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  background: emailuser
                    ? "linear-gradient(100deg, var(--nw-accent-primary), var(--nw-accent-secondary))"
                    : "rgba(255,255,255,0.06)",
                  color: emailuser ? "var(--nw-bg-primary)" : "#94a3b8",
                }}
              >
                {loading ? (
                  <Spinner />
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    <span>Complete Top-Up</span>
                  </>
                )}
              </button>
            </form>

            <div className="pt-2 border-t border-white/10 text-[10px] font-mono text-slate-400 text-center flex items-center justify-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Kryvex · Secure Encrypted Transaction</span>
            </div>
          </div>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
