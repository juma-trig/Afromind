import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Briefcase, MapPin, Building2, Bookmark, Search, Clock, Filter, Zap, CheckCircle, X, ShieldAlert, Cpu, Award, Sparkles, Coins, ClipboardCheck, ArrowRight, Plane, Globe } from "lucide-react";
import { getSavedAppliedJobs, saveAppliedJob, FIFTY_JOBS, Job } from "../services/db";

export default function Jobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "apprentice" | "job" | "abroad">("all");
  
  // States for the innovative 3-button applying flow
  const [selectedJobForModal, setSelectedJobForModal] = useState<Job | null>(null);
  const [applyStep, setApplyStep] = useState<1 | 2 | 3 | 4>(1); // 1: Info, 2: Ledgers, 3: Commit, 4: Sealed Offer
  const [ledgerVerified, setLedgerVerified] = useState(false);
  const [tokenCommitted, setTokenCommitted] = useState(false);
  const [isVerifyingMatrix, setIsVerifyingMatrix] = useState(false);
  const [isCommittingToken, setIsCommittingToken] = useState(false);

  // M-Pesa STK Backup Simulator
  const [stkVisible, setStkVisible] = useState(false);
  const [activeBoostName, setActiveBoostName] = useState("");

  useEffect(() => {
    setJobs(FIFTY_JOBS);
    setAppliedJobs(getSavedAppliedJobs());
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.country.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeTab === "all") return matchesSearch;
    return matchesSearch && job.type === activeTab;
  });

  const triggerBoost = (title: string) => {
    setActiveBoostName(title);
    setStkVisible(true);
    setTimeout(() => {
      setStkVisible(false);
      alert(`M-Pesa STK Authorization Confirmed! Your application for "${title}" has been boosted to the top of the recruiter queue. Priority priority active!`);
    }, 2800);
  };

  // Launch the applying path
  const handleOpenApplyModal = (job: Job) => {
    setSelectedJobForModal(job);
    setApplyStep(1);
    setLedgerVerified(false);
    setTokenCommitted(false);
  };

  // Click 1: Scan Character Matrix Ledger
  const handleScanMatrix = () => {
    setIsVerifyingMatrix(true);
    setTimeout(() => {
      setIsVerifyingMatrix(false);
      setLedgerVerified(true);
      setApplyStep(2);
    }, 1200);
  };

  // Click 2: Commit Micro-Token Integration
  const handleCommitToken = () => {
    setIsCommittingToken(true);
    setTimeout(() => {
      setIsCommittingToken(false);
      setTokenCommitted(true);
      setApplyStep(3);
    }, 1200);
  };

  // Click 3: Sign & Seal Guaranteed Offer
  const handleSignGuarantee = () => {
    if (!selectedJobForModal) return;
    saveAppliedJob(selectedJobForModal.id);
    setAppliedJobs([...appliedJobs, selectedJobForModal.id]);
    setApplyStep(4);
  };

  return (
    <div className="flex flex-col gap-6 p-4 pb-32">
      {/* Jobs Hero */}
      <div className="glass p-6 rounded-[40px] bg-gradient-to-br from-indigo-500/20 via-zinc-900 to-zinc-900 border border-brand-primary/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <Briefcase size={64} className="text-white" />
        </div>
        <div className="flex items-center gap-3 mb-3">
           <div className="w-10 h-10 bg-brand-primary rounded-2xl flex items-center justify-center text-white shadow-lg">
              <Zap size={20} fill="currentColor" />
           </div>
           <div className="flex flex-col">
              <h2 className="text-lg font-black text-white tracking-tight italic uppercase">Verified Job Market</h2>
              <span className="text-[7.5px] font-black uppercase tracking-widest text-brand-primary">Corporate Master Apprenticeship Initiative</span>
           </div>
        </div>
        <p className="text-[11px] text-zinc-400 leading-relaxed font-semibold max-w-[90%]">
          Direct institutional placement nodes syncing with over <span className="text-brand-gold font-bold">50 pristine entities</span> across the continent and premium global routes. Every application features a unified character assurance protocol.
        </p>
      </div>

      {/* M-Pesa STK Simulation Overlay */}
      <AnimatePresence>
        {stkVisible && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[100] flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-xs bg-zinc-900 rounded-[40px] border border-brand-primary/30 p-8 flex flex-col items-center gap-6 shadow-2xl"
            >
              <div className="w-20 h-20 bg-brand-primary/10 rounded-[32px] flex items-center justify-center relative">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/1/15/M-PESA_LOGO-01.svg" className="w-12 h-12 brightness-200" alt="M-Pesa" />
              </div>
              <div className="text-center space-y-2">
                <h3 className="text-sm font-black text-white uppercase tracking-tighter">Priority Application</h3>
                <p className="text-[11px] text-zinc-500 font-bold">Authorizing Fast-Track Boost for <span className="text-white">"{activeBoostName}"</span></p>
              </div>
              <div className="w-full bg-black/50 rounded-2xl p-4 border border-white/5 space-y-1">
                 <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-zinc-600">
                    <span>Priority Fee</span>
                    <span className="text-brand-gold">150.00 KES</span>
                 </div>
              </div>
              <p className="text-[8px] text-zinc-600 font-bold uppercase tracking-widest">Awaiting M-Pesa Handset PIN...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Searching & Tab Categorizations */}
      <div className="space-y-4">
         <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by tech, company, or international visa routes..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-xs font-bold text-white placeholder-zinc-600 focus:outline-none focus:border-brand-primary"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500">
                <X size={16} />
              </button>
            )}
         </div>

         {/* Filter Tabs */}
         <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
            {[
              { id: "all", label: "All Nodes" },
              { id: "apprentice", label: "Apprenticeships" },
              { id: "job", label: "Corporate Jobs" },
              { id: "abroad", label: "Work Abroad" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${
                  activeTab === tab.id 
                  ? "bg-brand-primary text-white border-brand-primary shadow-lg shadow-indigo-500/20" 
                  : "bg-zinc-950 text-zinc-500 border-white/5 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
         </div>
      </div>

      {/* Grid count stats */}
      <div className="flex items-center justify-between px-1">
         <span className="text-[10px] uppercase font-black tracking-widest text-zinc-500">
            Broadcasting {filteredJobs.length} active opportunities
         </span>
         {activeTab === "abroad" && (
           <span className="text-[9px] bg-brand-gold/10 text-brand-gold border border-brand-gold/20 px-2 py-0.5 rounded uppercase font-black flex items-center gap-1">
              <Plane size={11} /> Sponsored Visa Path
           </span>
         )}
      </div>

      {/* 50+ Jobs List Stream */}
      <div className="flex flex-col gap-4">
         {filteredJobs.map((job) => {
           const isApplied = appliedJobs.includes(job.id);
           return (
             <motion.div 
               key={job.id} 
               className={`glass p-6 rounded-[32px] flex flex-col gap-4 relative overflow-hidden group border-white/[0.03] transition-all ${isApplied ? 'bg-emerald-505/5 opacity-80' : 'hover:border-white/10'}`}
               initial={{ opacity: 0, y: 15 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
             >
               {isApplied && (
                 <div className="absolute top-4 right-4 text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 text-[8px] font-black uppercase tracking-wider flex items-center gap-1">
                    <CheckCircle size={10} />
                    Guranteed Sealing
                 </div>
               )}

               <div className="flex items-start gap-4">
                 <div className="w-12 h-12 bg-zinc-950 rounded-xl overflow-hidden border border-white/10 shrink-0 p-2 flex items-center justify-center">
                   <img 
                     src={job.logo} 
                     className="w-full h-full object-contain grayscale transition-all group-hover:grayscale-0" 
                     alt={job.company} 
                     referrerPolicy="no-referrer"
                   />
                 </div>
                 <div className="flex-1 min-w-0">
                    <h3 className="font-extrabold text-sm text-white tracking-tight leading-tight truncate">{job.title}</h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                       <p className="text-[9px] text-zinc-500 font-extrabold uppercase tracking-wider flex items-center gap-1">
                         <Building2 size={10} />
                         {job.company}
                       </p>
                       <span className={`text-[7.5px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${
                         job.type === 'abroad' ? 'bg-brand-gold/10 text-brand-gold border border-brand-gold/20' :
                         job.type === 'apprentice' ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/20' :
                         'bg-zinc-900 text-zinc-400 border border-white/5'
                       }`}>
                         {job.type}
                       </span>
                    </div>
                 </div>
               </div>

               <p className="text-[11px] text-zinc-400 font-semibold line-clamp-2 leading-relaxed">
                  "{job.description}"
               </p>

               <div className="flex flex-wrap gap-1.5">
                  {job.skills.map(skill => (
                    <span key={skill} className="text-[8px] bg-zinc-950 text-zinc-505 border border-white/5 font-black uppercase px-2.5 py-1 rounded-lg">
                       {skill}
                    </span>
                  ))}
               </div>

               <div className="flex items-center justify-between mt-2 pt-4 border-t border-white/[0.03]">
                  <div className="flex flex-col gap-0.5">
                     <span className="text-[10px] text-emerald-400 font-black flex items-center gap-1 uppercase tracking-tighter">
                        <Coins size={11} className="text-emerald-400" />
                        {job.salary}
                     </span>
                     <span className="text-[8px] text-zinc-600 font-black uppercase tracking-widest flex items-center gap-1">
                        <MapPin size={9} />
                        {job.location}
                     </span>
                  </div>

                  <div className="flex items-center gap-2">
                     {!isApplied && (
                       <button 
                         onClick={() => triggerBoost(job.title)}
                         className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-brand-gold hover:bg-white/10 active:scale-95 transition-all"
                         title="Fast-Track boost using Safaricom M-Pesa"
                       >
                         <Zap size={14} fill="currentColor" />
                       </button>
                     )}
                     <button 
                       onClick={() => handleOpenApplyModal(job)}
                       disabled={isApplied}
                       className={`px-4 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                         isApplied 
                         ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                         : 'bg-brand-primary text-white shadow-lg shadow-indigo-500/10 active:scale-95'
                       }`}
                     >
                       {isApplied ? "Contract Signed" : "Easy Apply"}
                     </button>
                  </div>
               </div>
             </motion.div>
           );
         })}
      </div>

      {/* Realistic, interactive Simple but Complex Apply Wizard overlay modal */}
      <AnimatePresence>
        {selectedJobForModal && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedJobForModal(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[110]"
            />
            
            {/* Holographic Verification Dialog */}
            <motion.div 
              initial={{ scale: 0.9, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 40, opacity: 0 }}
              className="fixed inset-x-4 top-12 max-w-sm mx-auto bg-zinc-950 border border-white/10 rounded-[40px] z-[120] p-6 flex flex-col gap-4 shadow-2xl overflow-y-auto max-h-[85vh] scrollbar-hide"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                 <div className="flex items-center gap-2">
                    <ShieldAlert size={16} className="text-brand-primary" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-white">Direct Ledger Placement</span>
                 </div>
                 <button onClick={() => setSelectedJobForModal(null)} className="p-1 bg-white/5 rounded-full text-zinc-500 hover:text-white">
                    <X size={14} />
                 </button>
              </div>

              {/* Job snippet inside applying flow */}
              <div className="flex gap-3 items-center bg-white/[0.02] p-4 rounded-2xl border border-white/5">
                 <img src={selectedJobForModal.logo} className="w-8 h-8 rounded p-1 bg-zinc-900 border border-white/5 shrink-0" alt="logo" />
                 <div>
                    <h4 className="text-xs font-black text-white leading-none">{selectedJobForModal.title}</h4>
                    <p className="text-[9px] text-zinc-550 font-bold uppercase tracking-wide mt-1">{selectedJobForModal.company} ({selectedJobForModal.location})</p>
                 </div>
              </div>

              {/* 3 Active Buttons - Complex yet extremely simple progression */}
              <div className="space-y-4 my-2">
                 <span className="text-[8.5px] font-black uppercase tracking-widest text-zinc-600 block">Verification Steps (No more than 3 clicks):</span>
                 
                 {/* BUTTON 1: Matrix Alignment */}
                 <div className="space-y-2">
                    <button
                      onClick={handleScanMatrix}
                      disabled={ledgerVerified || isVerifyingMatrix}
                      className={`w-full py-4 rounded-xl text-[9px] font-black uppercase tracking-wider px-4 flex items-center justify-between transition-all ${
                        ledgerVerified 
                        ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" 
                        : "bg-zinc-900 border border-white/5 text-white hover:bg-white/10 select-none"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                         <Cpu size={14} className={isVerifyingMatrix ? "animate-spin text-brand-primary" : ledgerVerified ? "text-emerald-400" : "text-zinc-500"} />
                         <span>1. Verify Character Matrix Ledger</span>
                      </div>
                      {ledgerVerified ? <span className="text-[8px] border border-emerald-500/30 text-emerald-400 px-2 py-0.5 rounded">Verified</span> : isVerifyingMatrix ? <span>Scanning...</span> : <span className="text-[8px] bg-brand-primary text-white font-black px-2.5 py-1 rounded">Click 1</span>}
                    </button>
                    {isVerifyingMatrix && (
                      <div className="text-[8.5px] text-zinc-550 border border-brand-primary/10 bg-brand-primary/5 p-2 rounded-lg font-mono">
                         Syncing Afrominds scores: GRIT 78% | DISCIPLINE 85% | HARDWORK 92%...
                      </div>
                    )}
                 </div>

                 {/* BUTTON 2: Token Commitment (Active once Button 1 is done) */}
                 <div className="space-y-2">
                    <button
                      onClick={handleCommitToken}
                      disabled={!ledgerVerified || tokenCommitted || isCommittingToken}
                      className={`w-full py-4 rounded-xl text-[9px] font-black uppercase tracking-wider px-4 flex items-center justify-between transition-all ${
                        tokenCommitted 
                        ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" 
                        : ledgerVerified 
                          ? "bg-zinc-900 border border-brand-primary/30 text-white hover:bg-white/10" 
                          : "opacity-40 bg-zinc-950 text-zinc-600 cursor-not-allowed"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                         <Coins size={14} className={isCommittingToken ? "animate-bounce text-brand-gold" : tokenCommitted ? "text-emerald-400" : "text-zinc-500"} />
                         <span>2. Commit smart-Token Ledger Entry</span>
                      </div>
                      {tokenCommitted ? <span className="text-[8px] border border-emerald-500/30 text-emerald-400 px-2 py-0.5 rounded">Committed</span> : isCommittingToken ? <span>Authorizing...</span> : <span className="text-[8px] bg-brand-gold text-white font-black px-2.5 py-1 rounded">Click 2</span>}
                    </button>
                    {isCommittingToken && (
                      <div className="text-[8.5px] text-zinc-555 border border-brand-gold/10 bg-brand-gold/5 p-2 rounded-lg font-mono">
                         Cross-signing smart contracts via FlexPay secure pipeline: Committing 10 GreenCoins...
                      </div>
                    )}
                 </div>

                 {/* BUTTON 3: Seal with Guaranteed Offer (Once Button 2 is done) */}
                 <div className="space-y-2">
                    <button
                      onClick={handleSignGuarantee}
                      disabled={!tokenCommitted || applyStep === 4}
                      className={`w-full py-4.5 rounded-xl text-[9px] font-black uppercase tracking-wider px-4 flex items-center justify-between transition-all ${
                        applyStep === 4 
                        ? "bg-emerald-500 text-white" 
                        : tokenCommitted 
                          ? "bg-brand-primary text-white shadow-lg shadow-indigo-500/20 hover:scale-[1.02] active:scale-95" 
                          : "opacity-40 bg-zinc-950 text-zinc-650 cursor-not-allowed"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                         <Award size={14} />
                         <span>3. Sign Contract & claim Guranteed Placement</span>
                      </div>
                      {applyStep === 4 ? <span>Sealed</span> : <span className="text-[8px] bg-black text-white font-black px-2.5 py-1 rounded">Final Click</span>}
                    </button>
                 </div>
              </div>

              {/* Step 4: Display Holographic Guaranteed Offer Certificate */}
              {applyStep === 4 && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gradient-to-br from-indigo-950 to-zinc-900 border-2 border-brand-gold/40 rounded-3xl p-5 text-center relative overflow-hidden space-y-3"
                >
                   {/* Gold particles background */}
                   <div className="absolute top-0 right-0 p-3 opacity-15">
                      <Sparkles size={24} className="text-brand-gold animate-pulse" />
                   </div>
                   <CheckCircle className="mx-auto text-brand-gold fill-black" size={32} />
                   <h5 className="text-[11px] font-black text-brand-gold uppercase tracking-widest">Guaranteed Placement Certificate</h5>
                   
                   <div className="space-y-1.5 py-2 border-y border-white/5">
                      <p className="text-[10px] text-zinc-300 font-bold leading-relaxed">
                         This official certificate guarantees that **Kofi Mensah** is hereby officially accepted as **{selectedJobForModal.title}** at **{selectedJobForModal.company}**!
                      </p>
                      <p className="text-[8.5px] text-zinc-500 leading-relaxed font-semibold">
                         All required matrix alignments have been validated, smart token agreements committed, and the onsite instructional stipend of <span className="text-white">{selectedJobForModal.salary}</span> is secured.
                      </p>
                   </div>
                   
                   <div className="flex justify-between items-center text-[8px] text-zinc-400 font-bold">
                      <div className="text-left">
                         <span className="block text-zinc-600">Start Date:</span>
                         <span className="text-white">June 15, 2026</span>
                      </div>
                      <div className="text-right">
                         <span className="block text-zinc-600">Sponsor Dispatch:</span>
                         <span className="text-emerald-400">5G active data node</span>
                      </div>
                   </div>

                   <button 
                     onClick={() => setSelectedJobForModal(null)}
                     className="w-full mt-3 py-2 bg-brand-gold text-black rounded-lg text-[10px] uppercase font-black tracking-widest shadow-xl"
                   >
                     Complete Path
                   </button>
                </motion.div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
