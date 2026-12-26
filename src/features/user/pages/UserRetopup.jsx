import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Loader from "../../../components/common/Loader";
import { AiFillDelete } from "react-icons/ai";
import SuccessAlert from "../../../components/common/SuccessAlert";
import ErrorAlert from "../../../components/common/ErrorAlert";
import Confirmation from "../../../components/modals/Confirmation";
import {
  deleteTopup,
  getAllTopupByid,
  clearErrors,
  clearMessage,
} from "../../../redux/topupSlice";
import { getAllPlans } from "../../../redux/planSlice";
import UserRetopupModel from "../../../components/modals/UserRetopupModel";
import { getMyProfile } from "../../../redux/userSlice";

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
      {message && <SuccessAlert message={message} />}
      {error && <ErrorAlert error={error} />}
      <Loader isLoading={loading} />
      <div className="bg-app-canvas text-app-text rounded-3xl border border-app-border p-4 shadow-2xl relative overflow-hidden font-sans m-4">
        <div className="relative mb-8">
          <div className="rounded-2xl p-4 relative border border-app-border bg-app-surface shadow-md">
            <div className="grid lg:grid-cols-2 grid-cols-1 lg:space-y-0 space-y-4 gap-4">
              <div className="flex items-center">
                <div className="h-12 w-12 rounded-full bg-app-gold-subtle border border-app-gold/15 text-app-gold flex items-center justify-center mr-4">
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
                  <h2 className="font-semibold text-lg text-app-text">
                    Transaction History
                  </h2>
                  <p className="text-app-text-muted mt-1 text-sm font-medium">
                    Manage your account top-ups and transfers
                  </p>
                </div>
              </div>
              <div>
                <div className="flex gap-2">
                  <div className="relative flex-grow md:max-w-full max-w-xs">
                    <input
                      className="w-full bg-app-surface border py-2.5 text-sm pl-12 pr-4 rounded-xl text-app-text focus:outline-none focus:border-app-border-hi placeholder:text-app-text-muted/40 font-bold"
                      placeholder="Search transactions..."
                    />
                    <div className="absolute top-2.5 left-0 pl-4 flex items-center pointer-events-none">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-app-text-muted"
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
                    className="group relative overflow-hidden rounded-xl bg-app-gold text-app-on-gold px-5 py-2.5 font-bold uppercase tracking-wider text-xs border border-app-gold/20 shadow-md hover:brightness-110 cursor-pointer transition-all"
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

        <div className="overflow-hidden border border-app-border rounded-2xl shadow-2xl bg-app-surface">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-app-gold"></div>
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
                <tbody>
                  {singletopup
                    ?.slice()
                    .reverse()
                    .map((item, index) => (
                      <tr
                        key={index}
                        className={
                          index % 2 === 0
                            ? "bg-app-surface-2 hover:bg-app-surface/40 transition-colors"
                            : "bg-app-surface hover:bg-app-surface-2/40 transition-colors"
                        }
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-app-text">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-8 w-8 rounded-full bg-app-gold-subtle border border-app-gold/15 text-app-gold flex items-center justify-center font-bold">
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
                            className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full border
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
                    ))}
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