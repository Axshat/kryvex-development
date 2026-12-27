import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTicketsByUser } from "../../../redux/ticketSlice";
import { Link } from "react-router-dom";

const QueryList = () => {
  const dispatch = useDispatch();
  const { tickets, loading, error } = useSelector((state) => state.tickets);
  const { auth } = useSelector((state) => state.auth);
  const [filteredTickets, setFilteredTickets] = useState(tickets);
  const [searchTerm,setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [dateFilter, setDateFilter] = useState({ start: "", end: "" });

  useEffect(() => {
    dispatch(fetchTicketsByUser(auth?.id));
  }, [dispatch, auth?.d]);

  useEffect(() => {
    let filtered = [...tickets];

    // Filter by search term (username or email)
    if (searchTerm) {
      filtered = filtered.filter(
        (ticket) =>
          (ticket.creator.username &&
            ticket.creator.username
              .toLowerCase()
              .includes(searchTerm.toLowerCase())) ||
          (ticket.creator.email &&
            ticket.creator.email
              .toLowerCase()
              .includes(searchTerm.toLowerCase()))
      );
    }

    // Filter by status
    if (statusFilter) {
      filtered = filtered.filter((ticket) => ticket.status === statusFilter);
    }

    // Filter by priority
    if (priorityFilter) {
      filtered = filtered.filter(
        (ticket) => ticket.priority === priorityFilter
      );
    }

    // Filter by date range
    if (dateFilter.start && dateFilter.end) {
      const startDate = new Date(dateFilter.start);
      const endDate = new Date(dateFilter.end);
      filtered = filtered.filter(
        (ticket) =>
          new Date(ticket.created_at) >= startDate &&
          new Date(ticket.created_at) <= endDate
      );
    }

    setFilteredTickets(filtered);
  }, [tickets, searchTerm, statusFilter, priorityFilter, dateFilter]);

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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#05070e] text-slate-200">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#4fd8ff] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400 font-medium">Loading your tickets...</p>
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
          <h2 className="text-2xl font-bold text-center text-slate-100 mb-2">Error Loading Tickets</h2>
          <p className="text-rose-300 text-center font-medium">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-[#05070e] min-h-screen text-slate-200 font-sans">
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* Header Section */}
        <div className="nw-glow-border nw-glass rounded-3xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-[#4fd8ff] mb-1">
              Kryvex Support Desk
            </span>
            <h1 className="text-2xl sm:text-3xl font-black nw-text-gradient uppercase tracking-tight">Your Tickets</h1>
            <p className="text-slate-400 text-xs font-mono mt-1">Manage and track all your submitted queries</p>
          </div>

          <Link
            to="/user/query/create"
            className="bg-gradient-to-r from-[#4fd8ff] to-[#2f8bff] text-[#02040a] px-6 py-3 rounded-2xl hover:opacity-95 transition duration-200 flex items-center shadow-[0_0_20px_rgba(79,216,255,0.25)] font-black uppercase tracking-wider text-xs"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Create New Ticket
          </Link>
        </div>

        {/* Filters Section */}
        <div className="nw-glass-card border border-white/10 rounded-3xl p-6">
          <h2 className="text-xs font-mono font-black text-slate-200 mb-4 uppercase tracking-wider border-b border-white/10 pb-3">Filter Tickets</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Status Filter */}
            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Status</label>
              <select
                className="w-full p-3 bg-[#070b16] border border-white/10 text-slate-100 rounded-xl focus:outline-none focus:border-[#4fd8ff]/50 font-bold transition"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="" className="bg-[#0b101d]">All Status</option>
                <option value="open" className="bg-[#0b101d]">Open</option>
                <option value="in-progress" className="bg-[#0b101d]">In Progress</option>
                <option value="resolved" className="bg-[#0b101d]">Resolved</option>
                <option value="closed" className="bg-[#0b101d]">Closed</option>
              </select>
            </div>

            {/* Priority Filter */}
            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Priority</label>
              <select
                className="w-full p-3 bg-[#070b16] border border-white/10 text-slate-100 rounded-xl focus:outline-none focus:border-[#4fd8ff]/50 font-bold transition"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
              >
                <option value="" className="bg-[#0b101d]">All Priority</option>
                <option value="low" className="bg-[#0b101d]">Low</option>
                <option value="medium" className="bg-[#0b101d]">Medium</option>
                <option value="high" className="bg-[#0b101d]">High</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Section */}
        {filteredTickets?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTickets.map((ticket, idx) => (
              <div
                key={ticket.ticket_id}
                className="nw-glass-card border border-white/10 border-l-4 border-l-[#4fd8ff] rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-black rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 text-xs font-mono">
                      #{idx + 1}
                    </div>
                    <div className="flex space-x-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(ticket.status)}`}>
                        {ticket.status}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPriorityStyle(ticket.priority)}`}>
                        {ticket.priority}
                      </span>
                    </div>
                  </div>
                  
                  <h2 className="text-lg font-bold text-slate-100 mb-3 line-clamp-2 leading-snug">
                    {ticket.subject}
                  </h2>
                  
                  <p className="text-slate-400 mb-4 line-clamp-3 font-medium text-sm leading-relaxed">
                    {ticket.description}
                  </p>
                  
                  <div className="flex items-center text-xs font-mono text-slate-400 mb-4 font-medium">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {new Date(ticket?.created_at).toLocaleString('en-IN')}
                  </div>
                  
                  <div className="pt-4 border-t border-white/10">
                    <Link
                      to={`/user/queries/${ticket.ticket_id}`}
                      className="flex items-center justify-center w-full bg-cyan-500/10 text-cyan-300 font-bold uppercase tracking-wider text-xs px-4 py-3 rounded-xl border border-cyan-400/30 hover:bg-cyan-500/20 transition duration-200 cursor-pointer text-center"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-cyan-300" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="nw-glass-card border border-white/10 rounded-3xl p-12 text-center">
            <div className="w-20 h-20 mx-auto mb-6 bg-white/[0.04] border border-white/10 rounded-full flex items-center justify-center text-slate-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-100 mb-2">No tickets found</h3>
            <p className="text-slate-400 mb-6 font-medium">You don't have any tickets that match your current filters.</p>
            <Link
              to="/user/query/create"
              className="inline-flex items-center bg-gradient-to-r from-[#4fd8ff] to-[#2f8bff] text-[#02040a] px-6 py-3 rounded-xl font-black uppercase tracking-wider text-xs shadow-[0_0_20px_rgba(79,216,255,0.25)] hover:opacity-95 transition duration-200 cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Create Your First Ticket
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default QueryList;