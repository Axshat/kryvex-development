import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { createTicket, resetState } from "../../../redux/ticketSlice";
import { useDispatch, useSelector } from "react-redux";
import SuccessModal from "../../../components/modals/SuccessModal";
import ErrorModal from "../../../components/modals/ErrorModal";
import Loader from '../../../components/common/Loader';

const AddQuery = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [openError, setOpenError] = useState(false);
  const { loading, error, message } = useSelector((state) => state.tickets);
  const { auth } = useSelector((state) => state.auth);

  useEffect(() => {
    if (message) {
      setOpen(true);
    }
    if (error) {
      setOpenError(true);
    }
  }, [message, error]);

  const initialValues = {
    subject: "",
    description: "",
  };

  const validationSchema = Yup.object({
    subject: Yup.string()
      .required("Subject is required")
      .min(10, "Subject must be at least 10 characters")
      .max(100, "Subject cannot exceed 100 characters"),
    description: Yup.string()
      .required("Description is required")
      .min(20, "Description must be at least 20 characters"),
  });

  const onSubmit = (values) => {
    values.user_id = auth?.id;
    dispatch(createTicket(values));
  };

  return (
    <div className="min-h-screen bg-[#05070e] p-4 sm:p-6 lg:p-8 text-slate-200 font-sans">
      <div className="max-w-3xl mx-auto">
        <div className="nw-glow-border nw-glass rounded-3xl overflow-hidden">
          {/* Form Header */}
          <div className="border-b border-white/10 bg-white/[0.03] px-6 py-5">
            <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-cyan-400/90 mb-1">
              TOKNIX Support Desk
            </span>
            <h2 className="text-xl sm:text-2xl font-black nw-text-gradient uppercase tracking-tight">Create New Support Ticket</h2>
            <p className="text-slate-400 mt-1 text-xs font-mono">We'll get back to you as soon as possible</p>
          </div>

          {/* Form Content */}
          <div className="p-6">
            <SuccessModal
              open={open}
              setOpen={setOpen}
              message={message}
              reset={resetState}
            />
            <ErrorModal
              open={openError}
              setOpen={setOpenError}
              error={error}
              reset={resetState}
            />
            <Loader isLoading={loading} />

            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={onSubmit}
            >
              {({ isSubmitting, isValid }) => (
                <Form className="space-y-6">
                  {/* Subject Field */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                      Subject <span className="text-rose-400">*</span>
                    </label>
                    <div className="relative">
                      <Field
                        name="subject"
                        type="text"
                        className={`w-full px-4 py-3 bg-[#070b16] text-slate-100 border rounded-xl focus:outline-none focus:border-cyan-400/50 placeholder:text-slate-500 font-bold transition ${
                          isValid ? "border-white/10" : "border-rose-400/50"
                        }`}
                        placeholder="What's your query about?"
                      />
                      <ErrorMessage
                        name="subject"
                        component="div"
                        className="absolute -bottom-5 left-0 text-rose-400 text-xs font-semibold"
                      />
                    </div>
                  </div>

                  {/* Description Field */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                      Description <span className="text-rose-400">*</span>
                    </label>
                    <div className="relative">
                      <Field
                        as="textarea"
                        name="description"
                        rows="6"
                        className={`w-full px-4 py-3 bg-[#070b16] border text-slate-100 rounded-xl focus:outline-none focus:border-cyan-400/50 placeholder:text-slate-500 font-bold transition ${
                          isValid ? "border-white/10" : "border-rose-400/50"
                        }`}
                        placeholder="Please describe your issue in detail..."
                      />
                      <ErrorMessage
                        name="description"
                        component="div"
                        className="absolute -bottom-5 left-0 text-rose-400 text-xs font-semibold"
                      />
                    </div>
                  </div>

                  {/* Form Footer */}
                  <div className="flex justify-between items-center pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => navigate(-1)}
                      className="flex items-center px-4 py-2 text-slate-400 hover:text-white font-bold transition cursor-pointer"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting || !isValid}
                      className={`px-6 py-3 rounded-xl font-black uppercase tracking-wider text-xs transition cursor-pointer border ${
                        isSubmitting || !isValid
                          ? "bg-white/[0.04] text-slate-500 border-white/10 cursor-not-allowed"
                          : "bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 text-slate-950 border-transparent hover:opacity-95 shadow-[0_0_20px_rgba(34,211,238,0.22)]"
                      }`}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center">
                          <svg
                            className="animate-spin -ml-1 mr-2 h-4 w-4 text-slate-950"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Processing...
                        </span>
                      ) : (
                        "Submit Ticket"
                      )}
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddQuery;