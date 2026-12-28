import NotepadBinding from "../../../components/common/NotepadBinding";
import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { Landmark, Search, User, CreditCard, Building2, Hash, Pencil, Trash2, X } from "lucide-react";
import {
  fetchAllBankDetails,
  adminUpdateBankDetails,
  adminDeleteBankDetails,
} from "../../../redux/bankDetailsSlice";

const rowVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
};

const emptyForm = {
  account_holder_name: "",
  account_number: "",
  ifsc_code: "",
  bank_name: "",
  branch_name: "",
  upi_id: "",
};

export default function AdminBankDetails() {
  const dispatch = useDispatch();
  const { allBankDetails, allLoading, saving, deleting } = useSelector((state) => state.bankDetails);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const entriesPerPage = 20;

  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    dispatch(fetchAllBankDetails());
  }, [dispatch]);

  const filtered = useMemo(() => {
    if (!allBankDetails?.length) return [];
    if (!searchTerm) return allBankDetails;
    const term = searchTerm.toLowerCase();
    return allBankDetails.filter((item) =>
      Object.values(item).some(
        (v) => v && v.toString().toLowerCase().includes(term)
      )
    );
  }, [allBankDetails, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / entriesPerPage));

  const currentRows = useMemo(
    () =>
      filtered.slice(
        (currentPage - 1) * entriesPerPage,
        currentPage * entriesPerPage
      ),
    [filtered, currentPage]
  );

  const goToPreviousPage = () => currentPage > 1 && setCurrentPage((p) => p - 1);
  const goToNextPage = () => currentPage < totalPages && setCurrentPage((p) => p + 1);

  const openEdit = (item) => {
    setEditItem(item);
    setForm({
      account_holder_name: item.account_holder_name || "",
      account_number: item.account_number || "",
      ifsc_code: item.ifsc_code || "",
      bank_name: item.bank_name || "",
      branch_name: item.branch_name || "",
      upi_id: item.upi_id || "",
    });
  };

  const closeEdit = () => {
    setEditItem(null);
    setForm(emptyForm);
  };

  const handleFormChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const submitEdit = async (e) => {
    e.preventDefault();
    if (!editItem) return;
    const result = await dispatch(
      adminUpdateBankDetails({ userId: editItem.user_id, values: form })
    );
    if (adminUpdateBankDetails.fulfilled.match(result)) {
      closeEdit();
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const result = await dispatch(adminDeleteBankDetails(deleteTarget.user_id));
    if (adminDeleteBankDetails.fulfilled.match(result)) {
      setDeleteTarget(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#060a14] text-ink p-4 sm:p-6 lg:p-10 font-sans antialiased">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-[#070b16] border border-white/10 shadow-2xl">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-bull/15 border border-bull/30 flex items-center justify-center text-bull-light shadow-[0_0_15px_rgba(0,240,255,0.2)]">
              <Landmark size={24} />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-heading font-black tracking-tight text-ink uppercase">
                All Bank Details
              </h1>
              <p className="text-muted text-xs font-mono uppercase tracking-widest mt-0.5">
                Admin · Finance Management
              </p>
            </div>
          </div>

          <div className="relative w-full md:w-80 font-mono text-xs">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by name, account, IFSC..."
              className="w-full bg-[#060a14] border border-white/10 focus:border-bull-light rounded-2xl pl-10 pr-4 py-3 text-ink font-bold outline-none placeholder:text-muted/40"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono text-xs">
          <div className="bg-[#070b16] border border-white/10 rounded-3xl p-5 shadow-xl">
            <p className="text-[10px] uppercase tracking-wider text-muted font-bold">Total Records</p>
            <p className="text-2xl font-black mt-1 text-ink">{allBankDetails?.length || 0}</p>
          </div>
          <div className="bg-[#070b16] border border-white/10 rounded-3xl p-5 shadow-xl">
            <p className="text-[10px] uppercase tracking-wider text-muted font-bold">Filtered</p>
            <p className="text-2xl font-black mt-1 text-[#4fd8ff]">{filtered.length}</p>
          </div>
          <div className="bg-[#070b16] border border-white/10 rounded-3xl p-5 hidden sm:block shadow-xl">
            <p className="text-[10px] uppercase tracking-wider text-muted font-bold">Page</p>
            <p className="text-2xl font-black mt-1 text-bull-light">{currentPage} / {totalPages}</p>
          </div>
        </div>

        {/* Table */}
        {allLoading ? (
          <div className="flex justify-center items-center py-16">
            <div className="w-12 h-12 border-4 border-bull/20 border-t-bull-light rounded-full animate-spin" />
          </div>
        ) : (
          <div className="overflow-x-auto rounded-3xl border border-white/10 bg-[#070b16] shadow-2xl font-mono text-xs">
            <table className="w-full text-left min-w-[1000px]">
              <thead>
                <tr className="border-b border-white/10 bg-[#060a14] text-muted text-[10px] uppercase tracking-widest font-bold">
                  <th className="py-4 px-5 border-r border-white/5">User</th>
                  <th className="py-4 px-5 border-r border-white/5">Account Holder</th>
                  <th className="py-4 px-5 border-r border-white/5">Account Number</th>
                  <th className="py-4 px-5 border-r border-white/5">IFSC</th>
                  <th className="py-4 px-5 border-r border-white/5">Bank / Branch</th>
                  <th className="py-4 px-5 border-r border-white/5">UPI ID</th>
                  <th className="py-4 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-[#070b16]">
                <AnimatePresence mode="popLayout">
                  {currentRows.length > 0 ? (
                    currentRows.map((item, index) => (
                      <motion.tr
                        key={item.id || index}
                        initial="hidden"
                        animate="visible"
                        variants={rowVariants}
                        transition={{ delay: Math.min(index * 0.02, 0.3) }}
                        className="hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="py-3.5 px-5 border-r border-white/5">
                          <div className="flex items-center gap-2">
                            <User size={14} className="text-bull-light" />
                            <div>
                              <p className="text-xs font-bold text-ink">{item.fullname || "-"}</p>
                              <p className="text-[10px] text-muted">{item.username}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-5 border-r border-white/5 text-xs text-ink font-bold">{item.account_holder_name}</td>
                        <td className="py-3.5 px-5 border-r border-white/5 text-xs font-black text-[#4fd8ff]">
                          <div className="flex items-center gap-1.5">
                            <CreditCard size={13} className="text-muted" />
                            {item.account_number}
                          </div>
                        </td>
                        <td className="py-3.5 px-5 border-r border-white/5 text-xs text-ink font-bold">
                          <div className="flex items-center gap-1.5">
                            <Hash size={13} className="text-muted" />
                            {item.ifsc_code}
                          </div>
                        </td>
                        <td className="py-3.5 px-5 border-r border-white/5 text-xs text-ink">
                          <div className="flex items-center gap-1.5">
                            <Building2 size={13} className="text-muted" />
                            <div>
                              <p className="font-bold">{item.bank_name}</p>
                              {item.branch_name && (
                                <p className="text-[10px] text-muted">{item.branch_name}</p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-5 border-r border-white/5 text-xs text-muted font-bold">{item.upi_id || "-"}</td>
                        <td className="py-3.5 px-5">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => openEdit(item)}
                              className="p-2 rounded-xl border border-bull/30 bg-bull/15 text-bull-light hover:bg-bull/25 transition-all cursor-pointer"
                              title="Edit"
                            >
                              <Pencil size={14} />
                            </button>
                            <button
                              onClick={() => setDeleteTarget(item)}
                              className="p-2 rounded-xl border border-bear/30 bg-bear/15 text-bear hover:bg-bear/25 transition-all cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="py-16 text-center text-muted font-bold">
                        No Bank Details Found
                      </td>
                    </tr>
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {!allLoading && filtered.length > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2 font-mono text-xs">
            <p className="text-muted font-bold">
              Showing page <span className="text-ink font-black">{currentPage}</span> of {totalPages}
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={goToPreviousPage}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-white/10 rounded-2xl font-bold text-muted disabled:opacity-40 hover:border-bull-light transition-all cursor-pointer bg-[#070b16]"
              >
                Prev
              </button>
              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border border-white/10 rounded-2xl font-bold text-muted disabled:opacity-40 hover:border-bull-light transition-all cursor-pointer bg-[#070b16]"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="kx-overlay kx-overlay--bank fixed inset-0 bg-[#060a14]/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={closeEdit}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="kx-notepad-host w-full max-w-md bg-[#070b16] border border-white/10 rounded-3xl p-6 relative shadow-2xl font-mono text-xs"
            >
<NotepadBinding />
              <button
                onClick={closeEdit}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:border-bull-light flex items-center justify-center text-muted hover:text-ink transition-all cursor-pointer"
              >
                <X size={16} />
              </button>
              <h2 className="text-base font-heading font-black uppercase text-ink mb-1">Edit Bank Details</h2>
              <p className="text-[10px] text-muted mb-5">
                {editItem.fullname} · {editItem.username}
              </p>

              <form onSubmit={submitEdit} className="space-y-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-muted mb-1 block">Account Holder Name</label>
                  <input
                    value={form.account_holder_name}
                    onChange={handleFormChange("account_holder_name")}
                    required
                    className="w-full bg-[#060a14] border border-white/10 focus:border-bull-light rounded-2xl px-4 py-2.5 text-ink outline-none font-bold"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-muted mb-1 block">Account Number</label>
                  <input
                    value={form.account_number}
                    onChange={handleFormChange("account_number")}
                    required
                    className="w-full bg-[#060a14] border border-white/10 focus:border-bull-light rounded-2xl px-4 py-2.5 text-[#4fd8ff] outline-none font-bold"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-muted mb-1 block">IFSC Code</label>
                  <input
                    value={form.ifsc_code}
                    onChange={handleFormChange("ifsc_code")}
                    required
                    className="w-full bg-[#060a14] border border-white/10 focus:border-bull-light rounded-2xl px-4 py-2.5 text-ink outline-none uppercase font-bold"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-muted mb-1 block">Bank Name</label>
                  <input
                    value={form.bank_name}
                    onChange={handleFormChange("bank_name")}
                    required
                    className="w-full bg-[#060a14] border border-white/10 focus:border-bull-light rounded-2xl px-4 py-2.5 text-ink outline-none font-bold"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-muted mb-1 block">Branch Name</label>
                  <input
                    value={form.branch_name}
                    onChange={handleFormChange("branch_name")}
                    className="w-full bg-[#060a14] border border-white/10 focus:border-bull-light rounded-2xl px-4 py-2.5 text-ink outline-none font-bold"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-muted mb-1 block">UPI ID</label>
                  <input
                    value={form.upi_id}
                    onChange={handleFormChange("upi_id")}
                    className="w-full bg-[#060a14] border border-white/10 focus:border-bull-light rounded-2xl px-4 py-2.5 text-ink outline-none font-bold"
                  />
                </div>

                <div className="flex items-center gap-3 pt-3">
                  <button
                    type="button"
                    onClick={closeEdit}
                    className="flex-1 px-4 py-3 rounded-2xl border border-white/10 font-bold text-muted hover:text-ink transition-colors cursor-pointer bg-[#060a14]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 px-4 py-3 rounded-2xl bg-gradient-to-r from-bull via-bull-light to-[#2f8bff] text-abyss font-heading font-black text-xs uppercase tracking-wider disabled:opacity-50 transition-opacity border-none cursor-pointer"
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirm Modal */}
      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="kx-overlay kx-overlay--bank fixed inset-0 bg-[#060a14]/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setDeleteTarget(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="kx-notepad-host w-full max-w-sm bg-[#070b16] border border-white/10 rounded-3xl p-6 shadow-2xl font-mono text-xs"
            >
<NotepadBinding />
              <h2 className="text-base font-heading font-black uppercase text-ink mb-2">Delete Bank Details?</h2>
              <p className="text-xs text-muted mb-6">
                Are you sure you want to delete bank details for{" "}
                <span className="text-ink font-bold">{deleteTarget.fullname}</span>? This action cannot be undone.
              </p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setDeleteTarget(null)}
                  className="flex-1 px-4 py-3 rounded-2xl border border-white/10 font-bold text-muted hover:text-ink transition-colors cursor-pointer bg-[#060a14]"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  disabled={deleting}
                  className="flex-1 px-4 py-3 rounded-2xl bg-bear hover:bg-bear/80 text-white font-heading font-black text-xs uppercase tracking-wider disabled:opacity-50 transition-colors border-none cursor-pointer"
                >
                  {deleting ? "Deleting..." : "Delete"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}