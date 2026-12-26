import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Users, User, Activity } from 'lucide-react';

/**
 * Ultimate Premium Matrix Tree Loader
 * Visualizes a network forming with beautiful gradient strokes and glassmorphism.
 */
export default function TreeLoader({ isLoading }) {
  if (!isLoading) return null;
  
  const gradientBg = "linear-gradient(90deg, #22d3ee, #6366f1, #f59e0b)";

  return (
    <div className="flex min-h-[500px] h-full w-full items-center justify-center bg-transparent overflow-hidden relative font-sans">
      
      {/* Background ambient glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-96 h-96 rounded-full blur-[100px]"
          style={{ background: gradientBg }}
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        
        {/* Exact Layout Container */}
        <div className="relative w-[340px] h-[240px] mb-8">
          
          {/* SVG Connecting Lines Layer */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 340 240">
            <defs>
              <linearGradient id="treeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="50%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>
            
            {/* L1 Connections */}
            <motion.path 
              d="M 170 64 L 170 80 L 80 80 L 80 96"
              fill="transparent" stroke="url(#treeGrad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} 
              transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity, repeatType: "loop" }}
            />
            <motion.path 
              d="M 170 64 L 170 80 L 260 80 L 260 96"
              fill="transparent" stroke="url(#treeGrad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} 
              transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity, repeatType: "loop" }}
            />
            
            {/* L2 Left Connections */}
            <motion.path 
              d="M 80 144 L 80 160 L 40 160 L 40 180"
              fill="transparent" stroke="#0055FF" strokeWidth="2" strokeOpacity="0.5" strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} 
              transition={{ delay: 0.5, duration: 1.5, repeat: Infinity }}
            />
            <motion.path 
              d="M 80 144 L 80 160 L 120 160 L 120 180"
              fill="transparent" stroke="#A6AAA4" strokeWidth="2" strokeOpacity="0.5" strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} 
              transition={{ delay: 0.5, duration: 1.5, repeat: Infinity }}
            />

            {/* L2 Right Connections */}
            <motion.path 
              d="M 260 144 L 260 160 L 220 160 L 220 180"
              fill="transparent" stroke="#A6AAA4" strokeWidth="2" strokeOpacity="0.5" strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} 
              transition={{ delay: 0.5, duration: 1.5, repeat: Infinity }}
            />
            <motion.path 
              d="M 260 144 L 260 160 L 300 160 L 300 180"
              fill="transparent" stroke="#ED1C24" strokeWidth="2" strokeOpacity="0.5" strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} 
              transition={{ delay: 0.5, duration: 1.5, repeat: Infinity }}
            />
          </svg>

          {/* Root Node */}
          <motion.div 
            initial={{ scale: 0, y: -20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            transition={{ delay: 0, type: "spring", stiffness: 400, damping: 15 }}
            className="absolute top-0 left-[138px] w-16 h-16 rounded-[1.25rem] flex items-center justify-center shadow-xl text-white z-10"
            style={{ background: gradientBg }}
          >
             <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="absolute inset-0 rounded-[1.25rem] border-[3px] border-white/30 border-dashed" />
             <Globe size={28} className="relative z-10" />
          </motion.div>

          {/* L1 Nodes */}
          <motion.div 
            initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4, type: "spring" }}
            className="absolute top-[96px] left-[56px] w-12 h-12 rounded-[1rem] bg-white border border-gray-100 flex items-center justify-center shadow-lg text-[#F0B824] z-10"
          >
             <Users size={24} />
          </motion.div>

          <motion.div 
            initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.5, type: "spring" }}
            className="absolute top-[96px] left-[236px] w-12 h-12 rounded-[1rem] bg-white border border-gray-100 flex items-center justify-center shadow-lg text-[#3482FF] z-10"
          >
             <Users size={24} />
          </motion.div>

          {/* L2 Nodes */}
          {[
            { delay: 0.8, top: 180, left: 20, icon: User, color: 'text-[#F0B824]' },
            { delay: 0.9, top: 180, left: 100, icon: User, color: 'text-[#A6AAA4]' },
            { delay: 1.0, top: 180, left: 200, icon: User, color: 'text-[#A6AAA4]' },
            { delay: 1.1, top: 180, left: 280, icon: User, color: 'text-[#3482FF]' },
          ].map((node, i) => {
            const Icon = node.icon;
            return (
              <motion.div 
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: node.delay, type: "spring" }}
                className={`absolute w-10 h-10 rounded-[12px] bg-white border border-gray-100 flex items-center justify-center shadow-md z-10 ${node.color}`}
                style={{ top: node.top, left: node.left }}
              >
                 <Icon size={20} />
              </motion.div>
            )
          })}
        </div>

        {/* Loading Pill */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="bg-white rounded-full p-[2px] shadow-2xl shadow-gray-200/50"
          style={{ background: gradientBg }}
        >
          <div className="bg-white rounded-full px-6 py-3 flex items-center gap-4">
            <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
              <div className="absolute inset-0 rounded-full border-[3px] border-gray-100" />
              <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-[#3482FF] animate-spin" />
              <Activity size={14} className="text-[#F0B824] animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-black uppercase tracking-widest text-transparent bg-clip-text leading-none" style={{ backgroundImage: gradientBg }}>
                Loading Matrix
              </h3>
              <p className="text-[9px] font-bold text-gray-500 mt-1 uppercase tracking-widest">
                Decrypting Referral Nodes...
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
