import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllTickets } from "../../../redux/ticketSlice";
import { Link } from "react-router-dom";

const TicketsTable = () => {
  const dispatch = useDispatch();
  const { tickets, loading, error } = useSelector((state) => state.tickets);

  const [filteredTickets, setFilteredTickets] = useState(tickets);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [dateFilter, setDateFilter] = useState({ start: "", end: "" });

  useEffect(() => {
    dispatch(fetchAllTickets());
  }, [dispatch]);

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

  if (loading) return <p className="text-cyan-300 font-mono font-bold text-center mt-12 uppercase tracking-widest text-sm animate-pulse">Loading tickets...</p>;
  if (error) return <p className="text-rose-400 font-bold text-center mt-12">Error loading tickets: {error}</p>;

  return (
    <div className="min-h-screen bg-[#05070e] text-slate-200 p-4 sm:p-6 lg:p-8 font-sans antialiased">
      <div className="relative max-w-[1600px] mx-auto space-y-6">
        <div className="nw-glow-border nw-glass rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-cyan-400/90 mb-1">
              Kryvex Support Desk
            </span>
            <h1 className="text-2xl sm:text-3xl font-black nw-text-gradient uppercase tracking-tight">Ticket List</h1>
          </div>
          <span className="px-4 py-2 rounded-2xl border border-cyan-400/30 bg-cyan-500/10 text-xs font-mono font-bold text-cyan-300 self-start sm:self-center">
            {filteredTickets?.length || 0} Tickets
          </span>
        </div>

        {/* Search Bar and Filters */}
        <div className="nw-glass-card rounded-3xl border border-white/10 p-5 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 text-sm">
          <div className="flex flex-col sm:flex-row gap-3 flex-1">
            {/* Search Bar */}
            <input
              type="text"
              className="p-2.5 bg-[#070b16] border border-white/10 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 font-bold rounded-xl text-sm w-full sm:w-72"
              placeholder="Search by username or email"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            {/* Status Filter */}
            <select
              className="p-2.5 bg-[#070b16] border border-white/10 text-slate-100 focus:outline-none focus:border-cyan-400/50 font-bold rounded-xl text-sm cursor-pointer"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="" className="bg-[#0b101d] text-slate-200">All Status</option>
              <option value="open" className="bg-[#0b101d] text-emerald-400">Open</option>
              <option value="in-progress" className="bg-[#0b101d] text-amber-400">In-progress</option>
              <option value="resolved" className="bg-[#0b101d] text-cyan-400">Resolved</option>
              <option value="closed" className="bg-[#0b101d] text-slate-400">Closed</option>
            </select>

            {/* Priority Filter */}
            <select
              className="p-2.5 bg-[#070b16] border border-white/10 text-slate-100 focus:outline-none focus:border-cyan-400/50 font-bold rounded-xl text-sm cursor-pointer"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="" className="bg-[#0b101d] text-slate-200">All Priority</option>
              <option value="low" className="bg-[#0b101d] text-emerald-400">Low</option>
              <option value="medium" className="bg-[#0b101d] text-amber-400">Medium</option>
              <option value="high" className="bg-[#0b101d] text-rose-400">High</option>
            </select>
          </div>

          {/* Date Filter */}
          <div className="flex gap-3">
            <input
              type="date"
              className="p-2.5 bg-[#070b16] border border-white/10 text-slate-100 focus:outline-none focus:border-cyan-400/50 font-bold rounded-xl text-sm cursor-pointer"
              value={dateFilter.start}
              onChange={(e) =>
                setDateFilter({ ...dateFilter, start: e.target.value })
              }
            />
            <input
              type="date"
              className="p-2.5 bg-[#070b16] border border-white/10 text-slate-100 focus:outline-none focus:border-cyan-400/50 font-bold rounded-xl text-sm cursor-pointer"
              value={dateFilter.end}
              onChange={(e) =>
                setDateFilter({ ...dateFilter, end: e.target.value })
              }
            />
          </div>
        </div>
        
        {/* Tickets Display */}
        {!loading && !error && filteredTickets?.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTickets.map((ticket, index) => (
              <div
                key={ticket.ticket_id}
                className="nw-glass-card border border-white/10 border-l-4 border-l-cyan-400 rounded-3xl p-6 hover:-translate-y-1 transition-all relative overflow-hidden group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 px-3 py-1 rounded-full text-xs font-mono font-black">
                    #{index + 1}
                  </span>
                  <div className="flex gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${
                        ticket.status === "open"
                          ? "bg-emerald-500/10 text-emerald-300 border-emerald-400/30"
                          : ticket.status === "in-progress"
                          ? "bg-amber-500/10 text-amber-300 border-amber-400/30"
                          : ticket.status === "resolved"
                          ? "bg-cyan-500/10 text-cyan-300 border-cyan-400/30"
                          : "bg-rose-500/10 text-rose-300 border-rose-400/30"
                      }`}
                    >
                      {ticket.status}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${
                        ticket.priority === "low"
                          ? "bg-emerald-500/10 text-emerald-300 border-emerald-400/30"
                          : ticket.priority === "medium"
                          ? "bg-amber-500/10 text-amber-300 border-amber-400/30"
                          : "bg-rose-500/10 text-rose-300 border-rose-400/30"
                      }`}
                    >
                      {ticket.priority}
                    </span>
                  </div>
                </div>
                <h2 className="text-lg font-bold text-slate-100 mb-2 truncate">
                  {ticket.subject}
                </h2>
                <p className="text-sm text-slate-400 mb-4 line-clamp-3">
                  {ticket.description}
                </p>
                <div className="text-xs font-mono text-slate-400 space-y-1 border-t border-white/10 pt-3">
                  <p>
                    <span className="font-bold text-slate-300">Creator:</span>{" "}
                    {ticket.creator.username || "Unknown"}
                  </p>
                  <p>
                    <span className="font-bold text-slate-300">Created:</span>{" "}
                    {new Date(ticket.created_at).toLocaleString()}
                  </p>
                </div>

                {/* View Details Button */}
                <div className="mt-5">
                  <Link
                    to={`/admin/ticket/${ticket.ticket_id}`}
                    className="inline-flex items-center justify-center w-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 hover:opacity-95 text-slate-950 font-black px-4 py-2.5 rounded-xl transition duration-200 text-xs uppercase tracking-wider"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          !loading && <p className="text-slate-400 font-bold text-sm uppercase text-center mt-12">No tickets available.</p>
        )}
      
      </div>
    </div>
  );
};

export default TicketsTable;
