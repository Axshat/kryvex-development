import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import {
  createNotification,
  resetState,
  addBanner,
} from "../../../redux/notificationSlice";
import Spinner from "../../../components/common/Spinner";
import { getAllUsers } from "../../../redux/userSlice";
import SuccessAlert from "../../../components/common/SuccessAlert";
import ErrorAlert from "../../../components/common/ErrorAlert";
import { 
  Bell, 
  Upload, 
  Users as UsersIcon, 
  Search, 
  X, 
  CheckCircle,
  AlertCircle,
  Send,
  Image
} from "lucide-react";

const validationSchema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  message: Yup.string().required("Message is required"),
  users: Yup.boolean(),
  type: Yup.string()
    .oneOf(["notification", "site_popup"], "Invalid type")
    .required("Type is required"),
});

const NotificationForm = () => {
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.users);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [open, setOpen] = useState(false);
  const [openError, setOpenError] = useState(false);
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");

  const { loading, error, message } = useSelector(
    (state) => state.notifications
  );

  useEffect(() => {
    if (message) {
      setOpen(true);
      const timer = setTimeout(() => setOpen(false), 3000);
      return () => clearTimeout(timer);
    }
    if (error) {
      setOpenError(true);
      const timer = setTimeout(() => setOpenError(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [message, error]);

  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);

  const handleUserSearch = (searchTerm) => {
    if (searchTerm) {
      const filteredUsers = users?.filter((user) =>
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setSearchResults(filteredUsers);
    } else {
      setSearchResults([]);
    }
  };

  const handleUserSelect = (user) => {
    if (selectedUsers.includes(user.id)) {
      setSelectedUsers(selectedUsers.filter((id) => id !== user.id));
    } else {
      setSelectedUsers([...selectedUsers, user.id]);
    }
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (!selectedFile) return;
    setFile(selectedFile);
    setFileName(selectedFile.name);
    const formData = new FormData();
    formData.append("image", selectedFile);

    dispatch(addBanner(formData));
  };

  const clearSelectedUsers = () => {
    setSelectedUsers([]);
    setSearchResults([]);
  };

  return (
    <div className="min-h-screen bg-[#05070e] text-slate-200 p-4 sm:p-6 lg:p-8 font-sans antialiased">
      <div className="relative max-w-[1400px] mx-auto space-y-6">
        {/* Alerts */}
        {message && <SuccessAlert message={message} />}
        {error && <ErrorAlert error={error?.message || error} />}

        {/* Slim Command Strip */}
        <div className="nw-glass flex items-center gap-3.5 px-5 py-4 rounded-2xl border border-white/10 relative overflow-hidden">
          <div
            className="absolute left-0 top-0 bottom-0 w-1"
            style={{ background: "linear-gradient(180deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
          />
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-slate-950 shrink-0 ml-2"
            style={{ background: "linear-gradient(135deg, var(--nw-accent-primary), var(--nw-accent-secondary))" }}
          >
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight nw-text-gradient">
              Create Notification
            </h1>
            <p className="text-slate-400 text-[11px] font-mono uppercase tracking-widest">
              Broadcast announcements & alerts to users
            </p>
          </div>
        </div>

        {/* 2-Column Broadcast Studio */}
        <div className="font-mono text-xs">
          <Formik
            initialValues={{
              title: "",
              message: "",
              users: true,
              type: "notification",
            }}
            validationSchema={validationSchema}
            onSubmit={(values, { resetForm }) => {
              const notificationData = {
                ...values,
                recipients: selectedUsers,
              };
              dispatch(createNotification(notificationData));
              resetForm();
              clearSelectedUsers();
              setFileName("");
            }}
          >
            {({ errors, touched, setFieldValue, values }) => (
              <Form className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Left 7 Cols: Composer */}
                <div className="lg:col-span-7 nw-glow-border nw-glass rounded-3xl p-6 space-y-5">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Title <span className="text-rose-400">*</span>
                    </label>
                    <Field
                      name="title"
                      as="input"
                      placeholder="Enter notification title"
                      className="w-full px-4 py-3 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 font-bold placeholder:text-slate-500 outline-none focus:border-cyan-400/50 transition-all"
                    />
                    <ErrorMessage
                      name="title"
                      component="div"
                      className="mt-1 text-[10px] text-rose-400 font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Upload Banner
                    </label>
                    <div className="relative">
                      <input
                        id="file"
                        type="file"
                        name="image"
                        onChange={handleFileChange}
                        className="hidden"
                        accept="image/*"
                      />
                      <label
                        htmlFor="file"
                        className="flex items-center gap-2.5 w-full px-4 py-3 bg-[#070b16] border border-dashed border-white/20 rounded-2xl text-slate-300 cursor-pointer hover:border-cyan-400/50 hover:text-white transition-all font-bold"
                      >
                        <Image className="w-4 h-4 text-cyan-400" />
                        <span className="truncate">{fileName || "Choose banner image"}</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Message <span className="text-rose-400">*</span>
                    </label>
                    <Field
                      name="message"
                      as="textarea"
                      placeholder="Enter notification message..."
                      rows="6"
                      className="w-full px-4 py-3 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 font-bold placeholder:text-slate-500 outline-none focus:border-cyan-400/50 transition-all resize-none"
                    />
                    <ErrorMessage
                      name="message"
                      component="div"
                      className="mt-1 text-[10px] text-rose-400 font-bold"
                    />
                  </div>
                </div>

                {/* Right 5 Cols: Audience Targeting + Info + Submit */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="nw-glass-card rounded-3xl border border-white/10 p-6 space-y-4">
                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                      <Field
                        type="checkbox"
                        name="users"
                        checked={values.users}
                        onChange={(e) => {
                          const isChecked = e.target.checked;
                          setFieldValue("users", isChecked);
                          if (isChecked) {
                            setSelectedUsers([]);
                            setSearchResults([]);
                          }
                        }}
                        className="w-4 h-4 rounded border-white/20 bg-[#070b16] text-cyan-400 focus:ring-cyan-400 cursor-pointer"
                      />
                      <label className="text-xs font-bold text-slate-100 flex items-center gap-2 cursor-pointer select-none">
                        <UsersIcon className="w-4 h-4 text-cyan-400" />
                        Send to All Users
                      </label>
                    </div>

                    {!values.users && (
                      <div className="space-y-3 pt-1">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Search Users
                        </label>
                        <div className="relative">
                          <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-cyan-400/70" />
                          <input
                            type="text"
                            placeholder="Search by email..."
                            onChange={(e) => handleUserSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-[#070b16] border border-white/10 rounded-2xl text-slate-100 font-bold placeholder:text-slate-500 outline-none focus:border-cyan-400/50 transition-all"
                          />
                        </div>

                        {searchResults.length > 0 && (
                          <div className="max-h-48 overflow-y-auto rounded-2xl bg-[#070b16] border border-white/10 p-2 space-y-1">
                            {searchResults.map((user) => (
                              <label
                                key={user.id}
                                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/[0.04] border border-transparent hover:border-white/10 cursor-pointer transition-all"
                              >
                                <Field
                                  type="checkbox"
                                  name="userId"
                                  checked={selectedUsers.includes(user.id)}
                                  onChange={() => handleUserSelect(user)}
                                  className="w-4 h-4 rounded border-white/20 bg-[#070b16] text-cyan-400 focus:ring-cyan-400"
                                />
                                <div className="flex-1">
                                  <div className="text-xs font-bold text-slate-100">
                                    {user.username}
                                  </div>
                                  <div className="text-[10px] text-slate-400">
                                    {user.email}
                                  </div>
                                </div>
                              </label>
                            ))}
                          </div>
                        )}

                        {selectedUsers.length > 0 && (
                          <div className="mt-3">
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-2">
                              Selected Users ({selectedUsers.length})
                            </label>
                            <div className="flex flex-wrap gap-2 p-3 rounded-2xl bg-white/[0.02] border border-white/10">
                              {selectedUsers.map((userId) => {
                                const user = users?.find((u) => u.id === userId);
                                return user ? (
                                  <span
                                    key={userId}
                                    className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-400/30"
                                  >
                                    {user.username}
                                    <button
                                      type="button"
                                      onClick={() => handleUserSelect(user)}
                                      className="hover:text-rose-400 transition-colors ml-0.5 bg-transparent border-none cursor-pointer text-cyan-300"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </span>
                                ) : null;
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#070b16]/80 border border-white/[0.08]">
                      <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 shrink-0">
                        <CheckCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-slate-100 uppercase tracking-wider">Notification Info</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          Notifications will be sent instantly to selected users
                        </p>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 hover:opacity-95 text-slate-950 font-black text-xs uppercase tracking-wider rounded-2xl shadow-[0_0_20px_rgba(34,211,238,0.22)] transition-all disabled:opacity-50 border-none cursor-pointer"
                    >
                      {loading ? (
                        <Spinner />
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Notification
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default NotificationForm;