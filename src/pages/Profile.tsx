import { Settings, Share2, Edit3, Grid, Bookmark, Award, Star, Users, Briefcase, LogOut, Zap, Lock, Unlock, Save, FileText, CheckCircle, Shield, Sun, Moon } from "lucide-react";
import { MOCK_USER } from "../constants";
import { motion } from "motion/react";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import React, { useState, useEffect } from "react";
import { getApiUrl } from "../utils/api";

export default function Profile() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const displayUser = user ? { ...MOCK_USER, displayName: user.displayName, photoURL: user.photoURL } : MOCK_USER;

  // CV Details state manager
  const [cvData, setCvData] = useState(() => {
    try {
      const stored = localStorage.getItem("afrominds_user_cv");
      return stored ? JSON.parse(stored) : {
        fullName: displayUser.displayName || "Timothy Nasibi",
        email: user?.email || "timothynasibi@gmail.com",
        phone: "+254 712 345 678",
        location: "Nairobi, Kenya",
        summary: "Diligent Master Apprentice at Afrominds pursuing digital product execution and automated workflows.",
        education: "Bachelor of Science in Software Engineering - KU TVET Track",
        skills: "React, Node.js, Daraja M-Pesa integration, Database Scaling, Agro-IoT",
        signatureGuarantee: "I hereby guarantee the truth and sovereignty of my character benchmarks."
      };
    } catch {
      return {
        fullName: displayUser.displayName || "Timothy Nasibi",
        email: user?.email || "timothynasibi@gmail.com",
        phone: "+254 712 345 678",
        location: "Nairobi, Kenya",
        summary: "Diligent Master Apprentice at Afrominds pursuing digital product execution and automated workflows.",
        education: "Bachelor of Science in Software Engineering - KU TVET Track",
        skills: "React, Node.js, Daraja M-Pesa integration, Database Scaling, Agro-IoT",
        signatureGuarantee: "I hereby guarantee the truth and sovereignty of my character benchmarks."
      };
    }
  });

  const [cvSaveStatus, setCvSaveStatus] = useState(false);

  const handleSaveCVAddress = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("afrominds_user_cv", JSON.stringify(cvData));
    setCvSaveStatus(true);
    setTimeout(() => setCvSaveStatus(false), 2500);
  };

  // Trainer certification flow
  const [trainerPasscode, setTrainerPasscode] = useState("");
  const [isTrainerVerified, setIsTrainerVerified] = useState(() => {
    return localStorage.getItem("afrominds_is_trainer") === "true";
  });
  const [trainerError, setTrainerError] = useState("");
  const [trainerScores, setTrainerScores] = useState(() => {
    try {
      const stored = localStorage.getItem("afrominds_character_scores");
      return stored ? JSON.parse(stored) : {
        grit: 78,
        discipline: 85,
        hardwork: 92,
        creativity: 74,
        financial: 60
      };
    } catch {
      return {
        grit: 78,
        discipline: 85,
        hardwork: 92,
        creativity: 74,
        financial: 60
      };
    }
  });

  // Pull existing trainer ratings from full-stack server db ledger
  useEffect(() => {
    fetch(getApiUrl("/api/trainer/ratings"))
      .then(res => {
        if (res.ok) return res.json();
        throw new Error();
      })
      .then(data => {
        if (data && data.grit) {
          setTrainerScores(data);
          localStorage.setItem("afrominds_character_scores", JSON.stringify(data));
        }
      })
      .catch(() => {
        // Fall back to local
      });
  }, []);

  const handleVerifyTrainer = (e: React.FormEvent) => {
    e.preventDefault();
    if (trainerPasscode === "AFRO-MASTER-2026") {
      setIsTrainerVerified(true);
      localStorage.setItem("afrominds_is_trainer", "true");
      setTrainerError("");
      setTrainerPasscode("");
      alert("Trainer Mode Unlocked successfully! You now have authority to modify individual score-cards.");
    } else {
      setTrainerError("Invalid institution security passkey. Authority rejected.");
    }
  };

  const handleRevokeTrainer = () => {
    setIsTrainerVerified(false);
    localStorage.removeItem("afrominds_is_trainer");
    alert("Trainer credentials securely logged out.");
  };

  const handleUpdateScoreOnServer = async (dim: string, val: number) => {
    const nextScores = { ...trainerScores, [dim]: val };
    setTrainerScores(nextScores);
    localStorage.setItem("afrominds_character_scores", JSON.stringify(nextScores));

    // Save full-stack to Express db_ledger.json
    try {
      await fetch(getApiUrl("/api/trainer/ratings/update"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode: "AFRO-MASTER-2026", scores: nextScores })
      });
    } catch (err) {
      console.warn("Server scoring ledger sync skip:", err);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Profile Header */}
      <div className="relative h-44 bg-[#0A0A0A]">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 to-brand-darker opacity-50"></div>
        <div className="absolute -bottom-14 left-6 p-1.5 bg-brand-darker rounded-[32px]">
          <img 
            src={displayUser.photoURL} 
            className="w-28 h-28 rounded-[28px] object-cover border-4 border-brand-darker shadow-2xl" 
            alt="Profile" 
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute top-6 right-6 flex gap-3">
          <button className="p-2.5 bg-white/5 border border-white/5 backdrop-blur-md rounded-xl text-white hover:bg-white/10 transition-colors">
            <Share2 size={18} />
          </button>
          <button 
            onClick={logout}
            className="p-2.5 bg-red-500/10 border border-red-500/20 backdrop-blur-md rounded-xl text-red-500 hover:bg-red-500/20 transition-colors"
            title="Log Out"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>

      {/* Profile Info */}
      <div className="mt-20 px-6">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">{displayUser.displayName}</h2>
            <p className="text-sm text-brand-primary font-bold flex items-center gap-2 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-primary"></span>
              {displayUser.headline}
            </p>
          </div>
          <button className="p-2.5 bg-zinc-900 border border-white/5 rounded-xl text-zinc-400 hover:text-white transition-colors">
            <Edit3 size={18} />
          </button>
        </div>

        <p className="mt-5 text-sm text-zinc-400 leading-relaxed font-medium">
          {MOCK_USER.bio}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mt-8">
          <div className="glass p-4 rounded-xl flex flex-col items-center gap-1 shadow-lg">
            <span className="text-lg font-bold text-white">{MOCK_USER.stats.views}</span>
            <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-black">Views</span>
          </div>
          <div className="glass p-4 rounded-xl flex flex-col items-center gap-1 shadow-lg border-brand-primary/10">
            <span className="text-lg font-bold text-brand-primary">{MOCK_USER.connections.length}</span>
            <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-black">Network</span>
          </div>
          <div className="glass p-4 rounded-xl flex flex-col items-center gap-1 shadow-lg">
            <span className="text-lg font-bold text-white">{MOCK_USER.stats.apprenticeships}</span>
            <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-black">Applied</span>
          </div>
        </div>

        {/* ==========================================
            1. CV DETAILS EDITOR (FOR THE 3-STEP FLOW)
            ========================================== */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
              <FileText size={14} className="text-brand-primary" />
              My Professional CV Details
            </h3>
            <span className="text-[9px] text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded font-bold uppercase">
              Application Auto-Fill
            </span>
          </div>

          <form onSubmit={handleSaveCVAddress} className="glass p-6 rounded-[32px] border-white/5 space-y-4">
            <p className="text-[10px] text-zinc-400 font-medium leading-relaxed mb-2">
              Populate your structured CV information here once. It will be automatically used during the 3-step apprenticeship and international job visa application process.
            </p>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-[9px] font-black uppercase text-zinc-500">Contact Full Name</label>
                <input 
                  type="text" 
                  value={cvData.fullName}
                  onChange={(e) => setCvData({ ...cvData, fullName: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-brand-primary"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black uppercase text-zinc-500">Email Address</label>
                <input 
                  type="email" 
                  value={cvData.email}
                  onChange={(e) => setCvData({ ...cvData, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-brand-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-[9px] font-black uppercase text-zinc-500">Phone Number (M-Pesa)</label>
                <input 
                  type="text" 
                  value={cvData.phone}
                  onChange={(e) => setCvData({ ...cvData, phone: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-brand-primary"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black uppercase text-zinc-500">Physical Location</label>
                <input 
                  type="text" 
                  value={cvData.location}
                  onChange={(e) => setCvData({ ...cvData, location: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-brand-primary"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] font-black uppercase text-zinc-500">Professional Summary</label>
              <textarea 
                value={cvData.summary}
                onChange={(e) => setCvData({ ...cvData, summary: e.target.value })}
                rows={2}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-brand-primary resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-[9px] font-black uppercase text-zinc-500">Education Credentials</label>
                <input 
                  type="text" 
                  value={cvData.education}
                  onChange={(e) => setCvData({ ...cvData, education: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-brand-primary"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black uppercase text-zinc-500">Core Technical Skills</label>
                <input 
                  type="text" 
                  value={cvData.skills}
                  onChange={(e) => setCvData({ ...cvData, skills: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-brand-primary"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-1.5">
                {cvSaveStatus && (
                  <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle size={12} />
                    CV Ledger updated!
                  </span>
                )}
              </div>
              <button 
                type="submit" 
                className="px-6 py-2.5 bg-brand-primary hover:bg-brand-primary/80 transition-all rounded-xl text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 shadow-lg active:scale-95"
              >
                <Save size={12} />
                Save CV Details
              </button>
            </div>
          </form>
        </div>

        {/* ==========================================
            2. TRAINER AUTHENTICATION & SCORING MODULE
            ========================================== */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
              <Shield size={14} className="text-brand-gold" />
              Trainer Switch Terminal
            </h3>
            <span className={`text-[9px] px-2 py-0.5 rounded font-black uppercase border ${
              isTrainerVerified ? "text-brand-gold bg-brand-gold/10 border-brand-gold/20 animate-pulse" : "text-zinc-500 bg-zinc-900 border-white/5"
            }`}>
              {isTrainerVerified ? "AUTHORIZED" : "NOT CERTIFIED"}
            </span>
          </div>

          <div className="glass p-6 rounded-[32px] border-white/5">
            {!isTrainerVerified ? (
              <form onSubmit={handleVerifyTrainer} className="space-y-3.5">
                <p className="text-[10px] text-zinc-400 font-medium leading-relaxed">
                  Log in with your institution's passcode to alter master client ratings across the interactive ledger database.
                </p>
                <div className="flex gap-2">
                  <input 
                    type="password"
                    placeholder="Enter Trainer security master passcode..."
                    value={trainerPasscode}
                    onChange={(e) => setTrainerPasscode(e.target.value)}
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold text-white placeholder-zinc-700 focus:outline-none focus:border-brand-gold"
                  />
                  <button 
                    type="submit"
                    className="px-5 bg-brand-gold text-black text-[10px] uppercase font-black tracking-widest rounded-xl hover:bg-yellow-400 active:scale-95 transition-all"
                  >
                    Authenticate
                  </button>
                </div>
                {trainerError && <p className="text-[9px] text-red-500 font-black uppercase tracking-widest mt-1">{trainerError}</p>}
                <p className="text-[8px] text-zinc-650 font-black uppercase tracking-wider">Demo hint: AFRO-MASTER-2026</p>
              </form>
            ) : (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-black text-white uppercase tracking-wider">Trainer Certification Active</h4>
                    <span className="text-[8.5px] text-zinc-550 font-bold">M-Pesa, SMS alerts & visual ledger linked.</span>
                  </div>
                  <button 
                    onClick={handleRevokeTrainer}
                    className="px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-[8px] font-black uppercase tracking-wider hover:bg-red-500/20"
                  >
                    Revoke credentials
                  </button>
                </div>

                <div className="space-y-4 pt-2 border-t border-white/5">
                  <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider">Modify apprentice ratings (Sovereign Authority):</p>
                  
                  {[
                    { key: "grit", label: "Grit / Perseverance", color: "accent-orange-500" },
                    { key: "discipline", label: "Discipline", color: "accent-blue-500" },
                    { key: "hardwork", label: "Hardwork", color: "accent-emerald-500" },
                    { key: "creativity", label: "Creativity & Innovation", color: "accent-purple-500" },
                    { key: "financial", label: "Financial Literacy", color: "accent-yellow-500" }
                  ].map((stat) => (
                    <div key={stat.key} className="space-y-1">
                      <div className="flex justify-between text-[10px] font-bold">
                        <span className="text-zinc-400 uppercase tracking-wider">{stat.label}</span>
                        <span className="text-white font-black">{trainerScores[stat.key as keyof typeof trainerScores]}%</span>
                      </div>
                      <input 
                        type="range"
                        min="0"
                        max="100"
                        value={trainerScores[stat.key as keyof typeof trainerScores]}
                        onChange={(e) => handleUpdateScoreOnServer(stat.key, parseInt(e.target.value))}
                        className={`w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer ${stat.color}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Character Rankings Visibility (Student View Only, synced with trainer updates) */}
        {!isTrainerVerified && (
          <div className="mt-12">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.2em]">Character Ranking</h3>
              <span className="text-[9px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded uppercase">Verified by Trainers</span>
            </div>
            <div className="glass p-6 rounded-2xl flex flex-col gap-5 border-white/5">
              {[
                { label: 'Grit / Perseverance', key: 'grit', color: 'bg-orange-500' },
                { label: 'Discipline', key: 'discipline', color: 'bg-blue-500' },
                { label: 'Hardwork', key: 'hardwork', color: 'bg-emerald-500' },
                { label: 'Creativity & Innovation', key: 'creativity', color: 'bg-purple-500' },
                { label: 'Financial Literacy', key: 'financial', color: 'bg-yellow-500' },
              ].map((stat) => {
                const val = trainerScores[stat.key as keyof typeof trainerScores] || 50;
                return (
                  <div key={stat.label} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{stat.label}</span>
                      <span className="text-xs font-black text-white">{val}%</span>
                    </div>
                    <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${val}%` }}
                        className={`h-full ${stat.color}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Skills & Ratings */}
        <div className="mt-10">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
              Endorsed Skills
            </h3>
            <button className="text-brand-primary text-[10px] font-black uppercase tracking-wider hover:underline">Edit Skills</button>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {MOCK_USER.skills.map((skill: string) => (
              <div key={skill} className="flex items-center gap-3 bg-zinc-900 border border-white/5 px-4 py-2.5 rounded-xl group hover:border-brand-primary/30 transition-all">
                <span className="text-xs font-bold text-zinc-300">{skill}</span>
                <div className="flex items-center gap-1 text-[10px] text-yellow-500">
                  <Star size={10} fill="currentColor" />
                  <span className="font-bold">4.8</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Theme Settings */}
        <div className="mt-12 space-y-4">
           <div className="flex items-center justify-between mb-2">
              <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
                 <Settings size={14} className="text-brand-primary" />
                 Visual Settings
              </h3>
           </div>
           <div className="glass p-5 rounded-[24px] border-white/5 flex items-center justify-between">
              <div>
                 <p className={`text-[10px] font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>Ambient Lighting Mode</p>
                 <p className="text-[8px] text-zinc-500 font-bold uppercase tracking-widest mt-1">
                    Active: {theme === 'dark' ? 'Cosmic Dark Canvas' : 'Solstice Light Canvas'}
                 </p>
              </div>
              <button 
                onClick={toggleTheme}
                className="w-10 h-10 bg-brand-primary/10 hover:bg-brand-primary/20 border border-brand-primary/20 text-brand-primary rounded-xl flex items-center justify-center active:scale-95 transition-all"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
           </div>
        </div>

        {/* Business Integration & Deployment */}
        <div className="mt-12 space-y-4">
           <div className="flex items-center justify-between mb-2">
              <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
                 <Zap size={14} className="text-brand-primary" />
                 Mastery Integration
              </h3>
           </div>
           <div className="grid gap-3">
              <div className="flex items-center justify-between p-4 bg-zinc-900 border border-white/5 rounded-[24px]">
                 <div>
                    <p className="text-[10px] font-bold text-white uppercase tracking-wider">M-Pesa Daraja API</p>
                    <p className="text-[8px] text-zinc-500 font-bold uppercase tracking-widest mt-1">Status: Active / Sandbox Mode</p>
                 </div>
                 <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              </div>
              <div className="flex items-center justify-between p-4 bg-zinc-900 border border-white/5 rounded-[24px]">
                 <div>
                    <p className="text-[10px] font-bold text-white uppercase tracking-wider">APK Build Pipeline</p>
                    <p className="text-[8px] text-zinc-500 font-bold uppercase tracking-widest mt-1">Status: PWA-Optimized</p>
                 </div>
                 <button 
                  onClick={() => alert("Deployment Hub: This app is optimized as a PWA. To publish as an APK, the 'TWA' (Trusted Web Activity) wrapper is recommended via LLV-Pub.")}
                  className="px-3 py-1 bg-white/5 rounded-full text-[8px] font-black text-brand-primary border border-brand-primary/20"
                 >
                    Publish
                 </button>
              </div>
           </div>
        </div>

        {/* Tabs for activity */}
        <div className="mt-12 flex gap-8 border-b border-white/[0.03] pb-1">
          <button className="text-brand-primary text-xs font-black uppercase tracking-widest flex items-center gap-2 pb-3 border-b border-brand-primary relative group">
            <Grid size={14} /> Posts
          </button>
          <button className="text-zinc-600 text-xs font-black uppercase tracking-widest flex items-center gap-2 pb-3 hover:text-zinc-400 transition-colors">
            <Bookmark size={14} /> Saved
          </button>
        </div>
      </div>

      {/* Activity Grid */}
      <div className="grid grid-cols-3 gap-0.5 mt-0.5 bg-brand-darker">
        {[1,2,3,4,5,6].map((i) => (
          <div key={i} className="aspect-square bg-zinc-900 overflow-hidden relative group">
            <img 
              src={`https://picsum.photos/seed/profile${i+20}/400/400`} 
              className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" 
              alt="Activity" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
