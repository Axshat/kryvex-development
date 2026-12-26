import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import {
  addTicketResponse,
  fetchTicketById,
  updateTicketStatus,
} from "../../../redux/ticketSlice";
import { Formik, Field, Form } from "formik";

const TicketChat = () => {
  const { ticketId } = useParams();
  const dispatch = useDispatch();

  const { ticket, loading, error } = useSelector((state) => state.tickets);
  const { auth } = useSelector((state) => state.auth);
  const id = auth?.id;
  const [responses, setResponses] = useState(ticket?.responses || []);

  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
  const [priorityDropdownOpen, setPriorityDropdownOpen] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (ticketId) {
      dispatch(fetchTicketById(ticketId));
    }
  }, [ticketId, dispatch]);

  useEffect(() => {
    if (ticket?.responses) {
      const sortedResponses = [...ticket.responses].sort(
        (a, b) => new Date(a.created_at) - new Date(b.created_at)
      );
      setResponses(sortedResponses);
    }
  }, [ticket]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [responses]);

  const initialValues = {
    message: "",
    from: 1,
    to: ticket?.creator?.user_id,
  };

  const handleSendResponse = (values, { resetForm }) => {
    if (!values.message.trim()) return;

    dispatch(addTicketResponse({ ticketId, responseData: values }));
    dispatch(fetchTicketById(ticketId));
    resetForm();
  };

  const updateStatus = (newStatus) => {
    dispatch(updateTicketStatus({ ticketId, status: newStatus }));
    setStatusDropdownOpen(false);
  };

  const updatePriority = (newPriority) => {
    console.log(`Updating priority to: ${newPriority}`);
    setPriorityDropdownOpen(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "open":
        return "bg-emerald-500/10 text-emerald-300 border border-emerald-400/30 font-bold";
      case "in-progress":
        return "bg-amber-500/10 text-amber-300 border border-amber-400/30 font-bold";
      case "resolved":
        return "bg-cyan-500/10 text-cyan-300 border border-cyan-400/30 font-bold";
      case "closed":
        return "bg-white/[0.04] text-slate-400 border border-white/10 font-bold";
      default:
        return "bg-white/[0.04] text-slate-400 border border-white/10 font-bold";
    }
  };

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case "low":
        return "bg-emerald-500/10 text-emerald-300 border border-emerald-400/30 font-bold";
      case "medium":
        return "bg-amber-500/10 text-amber-300 border border-amber-400/30 font-bold";
      case "high":
        return "bg-rose-500/10 text-rose-300 border border-rose-400/30 font-bold";
      default:
        return "bg-white/[0.04] text-slate-400 border border-white/10 font-bold";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#05070e] text-slate-200 font-sans antialiased">
        <div className="text-center animate-pulse">
          <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400 font-bold uppercase tracking-wider text-xs">Loading ticket details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#05070e] text-slate-200 p-4 font-sans antialiased">
        <div className="nw-glass-card border border-rose-500/30 p-8 rounded-3xl max-w-md w-full text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-rose-500/10 border border-rose-400/30 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-100 mb-2">Error Loading Ticket</h2>
          <p className="text-rose-300 text-sm mb-6 font-semibold">{error}</p>
          <div className="flex justify-center">
            <Link to="/admin/tickets" className="bg-gradient-to-r from-cyan-400 to-indigo-400 text-slate-950 font-black px-5 py-2.5 rounded-xl transition duration-200">
              Return to Tickets
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#05070e] text-slate-200 min-h-screen p-4 sm:p-6 lg:p-8 font-sans antialiased">
      <div className="max-w-[1600px] mx-auto space-y-6">
        <div className="flex justify-between items-center mb-2">
          <Link to="/admin/tickets" className="inline-flex items-center text-cyan-400 hover:text-cyan-300 font-bold">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back to All Tickets
          </Link>

          <div className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30">
            Admin View
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Ticket Details Column */}
          <div className="lg:col-span-1 space-y-6">
            <div className="nw-glow-border nw-glass rounded-3xl overflow-hidden">
              <div className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 px-6 py-4">
                <h1 className="text-xl font-black text-slate-950">Ticket #{ticketId}</h1>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-100 mb-3">{ticket?.subject}</h2>
                  <div className="bg-[#070b16] border border-white/10 p-4 rounded-xl text-slate-300 font-medium">
                    {ticket?.description}
                  </div>
                </div>

                {/* Status Management */}
                <div className="relative">
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Status
                  </label>
                  <div className="mt-1 relative">
                    <button
                      type="button"
                      className={`inline-flex justify-between items-center w-full rounded-xl px-4 py-2.5 text-sm font-bold ${getStatusStyle(ticket?.status)}`}
                      onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
                    >
                      <span>{ticket?.status}</span>
                      <svg className="h-5 w-5 ml-2 -mr-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>

                    {statusDropdownOpen && (
                      <div className="origin-top-right absolute right-0 mt-2 w-full rounded-xl shadow-2xl bg-[#0b101d] border border-white/10 z-10">
                        <div className="py-1" role="menu">
                          {["open", "in-progress", "resolved", "closed"].map((status) => (
                            <button
                              key={status}
                              className={`block w-full text-left px-4 py-2 text-sm hover:bg-white/10 font-bold cursor-pointer bg-transparent border-none ${
                                ticket?.status === status ? "bg-cyan-500/10 text-cyan-300" : "text-slate-200"
                              }`}
                              onClick={() => updateStatus(status)}
                            >
                              {status}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Priority Management */}
                <div className="relative">
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Priority
                  </label>
                  <div className="mt-1 relative">
                    <button
                      type="button"
                      className={`inline-flex justify-between items-center w-full rounded-xl px-4 py-2.5 text-sm font-bold ${getPriorityStyle(ticket?.priority)}`}
                      onClick={() => setPriorityDropdownOpen(!priorityDropdownOpen)}
                    >
                      <span>{ticket?.priority}</span>
                      <svg className="h-5 w-5 ml-2 -mr-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>

                    {priorityDropdownOpen && (
                      <div className="origin-top-right absolute right-0 mt-2 w-full rounded-xl shadow-2xl bg-[#0b101d] border border-white/10 z-10">
                        <div className="py-1" role="menu">
                          {["low", "medium", "high"].map((priority) => (
                            <button
                              key={priority}
                              className={`block w-full text-left px-4 py-2 text-sm hover:bg-white/10 font-bold cursor-pointer bg-transparent border-none ${
                                ticket?.priority === priority ? "bg-cyan-500/10 text-cyan-300" : "text-slate-200"
                              }`}
                              onClick={() => updatePriority(priority)}
                            >
                              {priority}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* User Info */}
                <div className="bg-cyan-500/10 border border-cyan-400/25 rounded-2xl p-4">
                  <h3 className="font-bold text-cyan-300 text-xs font-mono uppercase tracking-wider mb-3">
                    Ticket Creator
                  </h3>
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-xl bg-[#070b16] border border-white/10 flex items-center justify-center mr-3 font-bold text-cyan-300">
                      <span>{ticket?.creator?.username?.charAt(0)?.toUpperCase() || "U"}</span>
                    </div>
                    <div>
                      <p className="font-bold text-slate-100">{ticket?.creator?.username || "User"}</p>
                      <p className="text-xs text-slate-400">{ticket?.creator?.email || "No email available"}</p>
                    </div>
                  </div>
                </div>

                {/* Meta */}
                <div className="border-t border-white/10 pt-4">
                  <div className="flex justify-between text-xs font-mono text-slate-400 font-semibold">
                    <span>Created:</span>
                    <span className="text-slate-200">{ticket?.created_at ? formatDate(ticket.created_at) : "Unknown"}</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono text-slate-400 font-semibold mt-2">
                    <span>Last Updated:</span>
                    <span className="text-slate-200">{ticket?.updated_at ? formatDate(ticket.updated_at) : "Not updated"}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Admin Actions */}
            <div className="nw-glass-card border border-white/10 rounded-3xl overflow-hidden">
              <div className="bg-white/[0.03] px-6 py-4 border-b border-white/10">
                <h2 className="text-base font-bold text-slate-100">Admin Actions</h2>
              </div>
              <div className="p-6 space-y-3">
                <button className="w-full flex items-center justify-center bg-white/[0.04] border border-white/10 text-slate-200 hover:bg-white/10 px-4 py-2.5 rounded-xl font-bold text-sm cursor-pointer transition">
                  View Activity Log
                </button>
                <button className="w-full flex items-center justify-center bg-cyan-500/10 text-cyan-300 border border-cyan-400/30 hover:bg-cyan-500/20 px-4 py-2.5 rounded-xl font-bold text-sm cursor-pointer transition">
                  Transfer Ticket
                </button>
                <button className="w-full flex items-center justify-center bg-rose-500/10 border border-rose-400/30 text-rose-300 hover:bg-rose-500/20 px-4 py-2.5 rounded-xl font-bold text-sm cursor-pointer transition">
                  Delete Ticket
                </button>
              </div>
            </div>
          </div>

          {/* Chat Column */}
          <div className="lg:col-span-2">
            <div className="nw-glass-card border border-white/10 rounded-3xl overflow-hidden">
              <div className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 px-6 py-4 flex justify-between items-center">
                <h2 className="text-lg font-black text-slate-950">Conversation</h2>
              </div>

              {/* Messages Container */}
              <div className="p-6 space-y-6 overflow-y-auto" style={{ height: "600px" }}>
                {responses && responses.length > 0 ? (
                  responses.map((response) => {
                    const isCurrentUser = response.from.user_id === 1;
                    return (
                      <div key={response.response_id} className={`flex ${isCurrentUser ? "justify-end" : "justify-start"}`}>
                        <div className={`max-w-md ${isCurrentUser ? "order-2" : "order-1"}`}>
                          <div
                            className={`px-4 py-3 rounded-2xl ${
                              isCurrentUser
                                ? "bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-400/30 text-slate-100 font-medium rounded-br-none"
                                : "bg-white/[0.04] border border-white/10 text-slate-200 rounded-bl-none"
                            }`}
                          >
                            <p className="whitespace-pre-wrap break-words">{response.message}</p>
                          </div>
                          <div className={`mt-1 flex items-center text-xs text-slate-400 ${isCurrentUser ? "justify-end" : "justify-start"}`}>
                            <span className={`font-bold ${isCurrentUser ? "text-cyan-300" : ""}`}>
                              {isCurrentUser ? "You (Admin)" : response.from.username}
                            </span>
                            <span className="mx-2">•</span>
                            <span>{formatDate(response.created_at)}</span>
                          </div>
                        </div>
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                            isCurrentUser
                              ? "bg-cyan-500/10 text-cyan-300 border border-cyan-400/30 mr-3 order-1"
                              : "bg-white/[0.05] border border-white/10 text-slate-300 ml-3 order-2"
                          }`}
                        >
                          {response.from.username?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="flex flex-col items-center justify-center h-40 text-slate-400">
                    <p className="font-bold">No messages in this conversation yet.</p>
                    <p className="text-sm mt-1 text-slate-500">Send the first response to get started.</p>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Reply Form */}
              <div className="border-t border-white/10 p-6 bg-white/[0.02]">
                <Formik initialValues={initialValues} onSubmit={handleSendResponse}>
                  {({ values, handleChange, isSubmitting }) => (
                    <Form>
                      <div className="mb-4">
                        <label htmlFor="message" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                          Reply as Admin
                        </label>
                        <Field
                          as="textarea"
                          id="message"
                          name="message"
                          value={values.message}
                          onChange={handleChange}
                          className="w-full p-4 bg-[#070b16] border border-white/10 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 transition font-semibold"
                          placeholder="Type your response here..."
                          rows="4"
                        />
                      </div>

                      <div className="flex justify-end items-center gap-3">
                        <button
                          onClick={() => updateStatus("closed")}
                          type="button"
                          className="inline-flex items-center px-4 py-2.5 border border-emerald-400/30 rounded-xl text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 cursor-pointer transition"
                        >
                          Close Ticket
                        </button>

                        <button
                          type="submit"
                          disabled={isSubmitting || !values.message.trim()}
                          className={`inline-flex items-center px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer transition ${
                            values.message.trim()
                              ? "bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 text-slate-950 hover:opacity-95"
                              : "bg-white/[0.04] border border-white/10 text-slate-500 cursor-not-allowed"
                          }`}
                        >
                          Send Response
                        </button>
                      </div>
                    </Form>
                  )}
                </Formik>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketChat;
