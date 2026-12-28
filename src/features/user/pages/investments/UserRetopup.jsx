import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Loader from "../../../../components/common/Loader";
import SuccessAlert from "../../../../components/common/SuccessAlert";
import ErrorAlert from "../../../../components/common/ErrorAlert";
import Confirmation from "../../../../components/modals/Confirmation";
import {
  deleteTopup,
  getAllTopupByid,
  clearErrors,
  clearMessage,
} from "../../../../redux/topupSlice";
import { getAllPlans } from "../../../../redux/planSlice";
import UserRetopupModel from "../../modals/UserRetopupModel";
import { getMyProfile } from "../../../../redux/userSlice";

export default function UserRetopup() {
  const dispatch = useDispatch();
  const { singletopup, loading, error, message } = useSelector(
    (state) => state.alltopup
  );
  const { myprofile } = useSelector((state) => state.users); // ✅ singleuser → myprofile
  const { auth } = useSelector((state) => state.auth);
  const [deleteID, setDeleteID] = useState();
  const [modalOpen, setModalOpen] = useState(false);
  const [openModel, setOpenModel] = useState(null);

  useEffect(() => {
    dispatch(getMyProfile()); // ✅ token se ID lega
    dispatch(getAllPlans());
    if (auth?.id) {
      dispatch(getAllTopupByid(auth?.id));
    }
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

  const handleDelete = (id) => {
    setDeleteID(id);
    setModalOpen(true);
  };

  const isClose = () => {
    setModalOpen(false);
  };

  function modelClose() {
    setOpenModel(false);
  }

  return (
    <>
      <style>{`
        @keyframes retopupFadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .retopup-animate-in {
          animation: retopupFadeUp 0.4s ease-out both;
        }
      `}</style>
      {message && <SuccessAlert message={message} />}
      {error && <ErrorAlert error={error} />}
      <Loader isLoading={loading} />
      <div className="bg-app-canvas text-app-text rounded-3xl border border-app-border p-4 sm:p-6 shadow-2xl relative overflow-hidden font-sans m-4 retopup-animate-in">
        <div className="relative mb-6">
          <div className="rounded-2xl p-4 sm:p-5 relative border border-app-border bg-app-surface/95 shadow-lg transition-all duration-300 hover:border-app-border-hi">
            <div className="grid lg:grid-cols-2 grid-cols-1 lg:space-y-0 space-y-4 gap-4 items-center">
              <div className="flex items-center">
                <div className="h-12 w-12 rounded-2xl bg-app-gold-subtle border border-app-gold/20 text-app-gold flex items-center justify-center mr-4 shadow-sm transition-transform duration-300 hover:scale-105">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                    <path
                      fillRule="evenodd"
                      d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="font-semibold text-lg sm:text-xl text-app-text tracking-tight">
                    Transaction History
                  </h2>
                  <p className="text-app-text-muted mt-0.5 text-sm font-medium">
                    Manage your account top-ups and transfers
                  </p>
                </div>
              </div>
              <div>
                <div className="flex flex-col sm:flex-row gap-3 lg:justify-end">
                  <div className="relative flex-grow sm:max-w-xs">
                    <input
                      className="w-full bg-app-surface-2/60 border border-app-border py-2.5 text-sm pl-11 pr-4 rounded-xl text-app-text focus:outline-none focus:border-app-border-hi placeholder:text-app-text-muted/50 font-medium transition-colors duration-200"
                      placeholder="Search transactions..."
                    />
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 text-app-text-muted"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                      </svg>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (myprofile?.business === 0) {
                        alert(
                          "You don't have sufficient balance in your active wallet. Please add sufficient balance first."
                        );
                        return;
                      }
                      setOpenModel(true);
                    }}
                    className="group relative overflow-hidden rounded-xl bg-app-gold text-app-on-gold px-5 py-2.5 font-bold uppercase tracking-wider text-xs border border-app-gold/20 shadow-md hover:brightness-110 active:scale-[0.98] cursor-pointer transition-all duration-200"
                  >
                    <span className="absolute inset-0 translate-y-full bg-gradient-to-r from-app-gold-hover to-app-gold transition-transform duration-300 group-hover:translate-y-0"></span>
                    <span className="relative flex items-center justify-center text-sm">
                      Other Top-Up
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden border border-app-border rounded-2xl shadow-xl bg-app-surface retopup-animate-in" style={{ animationDelay: "80ms" }}>
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-14 w-14 border-t-4 border-app-gold"></div>
            </div>
          ) : (
            <div className="overflow-x-auto custom-scroll">
              <table className="w-full">
                <thead className="bg-app-surface-2 border-b border-app-border">
                  <tr className="text-app-text-muted text-xs font-bold uppercase tracking-wider">
                    <th className="px-6 py-4 text-left border-b border-app-border">
                      Recipient
                    </th>
                    <th className="px-6 py-4 text-left border-b border-app-border">
                      Amount
                    </th>
                    <th className="px-6 py-4 text-left border-b border-app-border">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left border-b border-app-border">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-app-border/40">
                  {singletopup && singletopup.length > 0 ? (
                    singletopup
                      .slice()
                      .reverse()
                      .map((item, index) => (
                        <tr
                          key={index}
                          className={`group transition-colors duration-200 ${
                            index % 2 === 0
                              ? "bg-app-surface-2/50 hover:bg-app-surface-2"
                              : "bg-app-surface hover:bg-app-surface-2/60"
                          }`}
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-app-text">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-9 w-9 rounded-full bg-app-gold-subtle border border-app-gold/20 text-app-gold flex items-center justify-center font-bold transition-transform duration-200 group-hover:scale-105">
                                {item?.userto_email?.charAt(0)?.toUpperCase()}
                              </div>
                              <div className="ml-3">
                                <div className="text-sm font-semibold">
                                  {item?.userto_email}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-black text-app-success">
                              ${item?.amount}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full border transition-transform duration-200 group-hover:scale-[1.02]
                              ${
                                item?.status === "Completed"
                                  ? "bg-app-success-bg text-app-success border-app-success/20"
                                  : item?.status === "Pending"
                                  ? "bg-app-warning-bg text-app-warning border-app-warning/20"
                                  : "bg-app-danger-bg text-app-danger border-app-danger/20"
                              }`}
                            >
                              {item?.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-app-text-muted text-sm font-medium">
                            {item?.createdAT}
                          </td>
                        </tr>
                      ))
                  ) : (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-6 py-12 text-center text-app-text-muted text-sm font-medium"
                      >
                        No transaction history found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      {modalOpen && (
        <Confirmation
          isClose={isClose}
          deletefunction={deleteTopup}
          id={deleteID}
        />
      )}
      {openModel && (
        <UserRetopupModel openModel={openModel} modelClose={modelClose} />
      )}
    </>
  );
}