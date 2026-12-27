import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { addTicketResponse, fetchTicketById } from "../../../redux/ticketSlice";
import { Formik, Field, Form } from "formik";

const QueryChat = () => {
  const { ticketId } = useParams();
  const dispatch = useDispatch();

  // Access ticket data from Redux store
  const { ticket, loading, error } = useSelector((state) => state.tickets);

  // Get the user_id from auth state
  const { auth } = useSelector((state) => state.auth);
  const { id:user_id, name: username } = auth;
  
  const [responses, setResponses] = useState(ticket?.responses || []);

  // Create a ref for the messages container to control scrolling
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (ticketId) {
      dispatch(fetchTicketById(ticketId));
    }
  }, [ticketId, dispatch]);

  useEffect(() => {
    if (ticket?.responses) {
      // Create a copy of the responses array and sort it in ascending order by created_at
      const sortedResponses = [...ticket.responses].sort(
        (a, b) => new Date(a.created_at) - new Date(b.created_at)
      );
      setResponses(sortedResponses);
    }
  }, [ticket]);

  useEffect(() => {
    // Scroll to the bottom whenever responses change
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [responses]);

  // Formik initial values
  const initialValues = {
    message: "",
    from: user_id,
    to: 1, // Set the recipient user ID (assuming creator of the ticket)
  };

  const handleSendResponse = (values, { resetForm }) => {
    if (!values.message.trim()) return; // Prevent sending empty messages
    
    dispatch(addTicketResponse({ ticketId, responseData: values }));
    dispatch(fetchTicketById(ticketId));
    resetForm();
  };

  // Status badge style helper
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

  // Priority badge style helper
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

  // Format date helper
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-IN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#05070e] text-slate-200">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#4fd8ff] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400 font-medium">Loading conversation...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#05070e] p-4">
        <div className="nw-glass-card border border-rose-500/30 p-8 rounded-3xl max-w-md w-full">
          <div className="w-16 h-16 mx-auto mb-4 bg-rose-500/10 rounded-full flex items-center justify-center border border-rose-400/30">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-center text-slate-100 mb-2">Error Loading Conversation</h2>
          <p className="text-rose-300 text-center mb-6 font-medium">{error}</p>
          <div className="flex justify-center">
            <Link to="/user/queries" className="bg-gradient-to-r from-[#4fd8ff] to-[#2f8bff] text-[#02040a] font-black hover:opacity-95 px-5 py-2.5 rounded-xl transition duration-200">
              Return to Tickets
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#05070e] min-h-screen p-4 sm:p-6 lg:p-8 text-slate-200 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Back button */}
        <Link 
          to="/user/queries" 
          className="inline-flex items-center text-[#4fd8ff] hover:text-[#a6ecff] font-bold mb-6 transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Tickets
        </Link>
        
        {/* Ticket Details Card */}
        <div className="nw-glow-border nw-glass rounded-3xl overflow-hidden mb-6">
          <div className="bg-white/[0.03] border-b border-white/10 px-6 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-lg font-black nw-text-gradient uppercase tracking-wider">Ticket #{ticketId}</h1>
              <div className="flex space-x-2">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(ticket?.status)}`}>
                  {ticket?.status}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPriorityStyle(ticket?.priority)}`}>
                  {ticket?.priority}
                </span>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <h2 className="text-2xl font-black text-slate-100 mb-3">{ticket?.subject}</h2>
            <p className="text-slate-300 mb-4 pb-4 border-b border-white/10 font-medium leading-relaxed">{ticket?.description}</p>
            
            <div className="flex items-center justify-between text-sm text-slate-400 font-medium">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-cyan-500/10 border border-cyan-400/30 rounded-full flex items-center justify-center mr-2">
                  <span className="font-black text-cyan-300">
                    {username?.charAt(0)?.toUpperCase() || "U"}
                  </span>
                </div>
                <span>Created by you</span>
              </div>
              
              {ticket?.created_at && (
                <div className="flex items-center font-mono text-xs">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {formatDate(ticket.created_at)}
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Chat Section */}
        <div className="nw-glass-card border border-white/10 rounded-3xl overflow-hidden">
          <div className="bg-white/[0.03] px-6 py-4 border-b border-white/10">
            <h2 className="text-base font-black text-slate-100 uppercase tracking-wider">Conversation</h2>
          </div>
          
          {/* Messages Container */}
          <div 
            className="p-6 space-y-6 overflow-y-auto" 
            style={{ maxHeight: "500px", minHeight: "300px" }}
          >
            {responses && responses.length > 0 ? (
              responses.map((response) => {
                const isCurrentUser = response.from.user_id === user_id;
                return (
                  <div 
                    key={response.response_id}
                    className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs md:max-w-md ${isCurrentUser ? 'order-2' : 'order-1'}`}>
                      {/* Message Bubble */}
                      <div 
                        className={`px-4 py-3 rounded-2xl shadow-sm ${
                          isCurrentUser 
                            ? 'bg-gradient-to-r from-[#4fd8ff]/20 to-[#2f8bff]/20 text-[#eaf6ff] rounded-br-none border border-[#4fd8ff]/30 font-medium' 
                            : 'bg-white/[0.04] text-slate-200 rounded-bl-none border border-white/10 font-medium'
                        }`}
                      >
                        <p className="whitespace-pre-wrap break-words">{response.message}</p>
                      </div>
                      
                      {/* Message Meta */}
                      <div className={`mt-1 flex items-center text-xs text-slate-400 font-medium ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
                        <span className="font-bold mr-2">{response.from.username}</span>
                        <span>{formatDate(response.created_at)}</span>
                      </div>
                    </div>
                    
                    {/* Avatar */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border ${
                      isCurrentUser 
                        ? 'bg-cyan-500/10 text-cyan-300 border-cyan-400/30 mr-3 order-1 font-black' 
                        : 'bg-white/[0.05] text-slate-300 border-white/10 ml-3 order-2 font-black'
                    }`}>
                      {response.from.username?.charAt(0)?.toUpperCase() || "U"}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="flex flex-col items-center justify-center h-40 text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-3 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <p className="font-semibold text-sm">No messages yet. Start the conversation!</p>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          
          {/* Input Form */}
          <div className="border-t border-white/10 p-6">
            {ticket?.status === "closed" || ticket?.status === "resolved" ? (
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mx-auto mb-2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <p className="text-slate-200 font-bold">This conversation is {ticket?.status}.</p>
                <p className="text-slate-400 text-xs font-semibold mt-1">You cannot reply to this ticket anymore.</p>
              </div>
            ) : (
              <Formik initialValues={initialValues} onSubmit={handleSendResponse}>
                {({ values, handleChange, isSubmitting }) => (
                  <Form className="space-y-4">
                    <div className="relative">
                      <Field
                        as="textarea"
                        id="message"
                        name="message"
                        value={values.message}
                        onChange={handleChange}
                        className="w-full p-4 pr-20 bg-[#070b16] text-slate-100 border border-white/10 rounded-xl focus:outline-none focus:border-[#4fd8ff]/50 placeholder:text-slate-500 font-bold focus:ring-0"
                        placeholder="Type your message here..."
                        rows="3"
                      />
                      <button
                        type="submit"
                        disabled={isSubmitting || !values.message.trim()}
                        className={`absolute bottom-3 right-3 rounded-lg p-2 transition duration-200 border ${
                          values.message.trim() 
                            ? 'bg-gradient-to-r from-[#4fd8ff] to-[#2f8bff] hover:opacity-95 text-[#02040a] border-transparent cursor-pointer' 
                            : 'bg-white/[0.04] text-slate-500 border-white/10 cursor-not-allowed'
                        }`}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      </button>
                    </div>
                    <p className="text-xs text-slate-400 font-medium">Press Enter to send, Shift+Enter for new line</p>
                  </Form>
                )}
              </Formik>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QueryChat;