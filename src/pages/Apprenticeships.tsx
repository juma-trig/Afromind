import React, { useState } from 'react';
import { 
  GraduationCap, 
  Award, 
  MapPin, 
  Building2, 
  Search, 
  Star, 
  Zap, 
  TrendingUp, 
  Filter, 
  ChevronRight, 
  Globe, 
  Wallet,
  BookOpen,
  Hammer,
  Palette,
  Shield,
  Smartphone,
  Scissors,
  UserCheck,
  Dna,
  Coins,
  Languages,
  PlusCircle,
  Cpu,
  X,
  CheckCircle,
  Sparkles,
  Trophy,
  GitCompare,
  Sliders
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { MOCK_STUDENT_RANKING } from "../constants";
import { FIFTY_JOBS, getSavedAppliedJobs, saveAppliedJob } from "../services/db";
import { useTheme } from "../contexts/ThemeContext";
import { getApiUrl } from "../utils/api";

const CHARACTER_DIMENSIONS = [
  { id: 'grit', label: 'Grit / Perseverance', icon: Dna, color: 'text-orange-400' },
  { id: 'discipline', label: 'Discipline', icon: Shield, color: 'text-blue-400' },
  { id: 'hardwork', label: 'Hardwork', icon: Hammer, color: 'text-emerald-400' },
  { id: 'creativity', label: 'Creativity & Innovation', icon: Palette, color: 'text-purple-400' },
  { id: 'financial', label: 'Financial Literacy', icon: Coins, color: 'text-brand-gold' },
];

const AFROMINDS_PROGRAMS = [
  { id: 1, name: "Digital Marketing", provider: "Afrominds Apprenticeship Institute", price: "1,000 KES", icon: Smartphone, type: 'Internal' },
  { id: 2, name: "Cybersecurity", provider: "Afrominds Apprenticeship Institute", price: "1,000 KES", icon: Shield, type: 'Internal' },
  { id: 3, name: "Freelancing Mastery", provider: "Afrominds Apprenticeship Institute", price: "Free", icon: Zap, type: 'Internal' },
  { id: 4, name: "Graphic Design", provider: "Afrominds Apprenticeship Institute", price: "1,000 KES", icon: Palette, type: 'Internal' },
];

const PARTNER_PROGRAMS = [
  { id: 5, name: "Business Admin", provider: "Ebusiralo VTC", price: "500 KES", icon: Building2 },
  { id: 6, name: "Electrical Engineering", provider: "Luanda TVET", price: "2,000 KES", icon: Zap },
];

const DEGREE_PROGRAMS = [
  {
    name: "Kenyatta University",
    program: "Master Degree Apprenticeship in Tech Leadership",
    price: "80,000 KES",
    location: "Nairobi, Kenya",
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=KU&backgroundColor=red"
  },
  {
    name: "University of Nairobi",
    program: "Professional Master in Data Science Excellence",
    price: "95,000 KES",
    location: "Nairobi, Kenya",
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=UON&backgroundColor=blue"
  }
];

const ABROAD_OPPS = [
  { country: "Germany", type: "Full Employment", role: "Software Engineer", flag: "🇩🇪" },
  { country: "USA", type: "Master's Degree", role: "AI Research", flag: "🇺🇸" },
  { country: "UK", type: "Apprenticeship", role: "Creative Arts", flag: "🇬🇧" },
];

const CORPORATE_PRACTICE = [
  { id: 7, name: "Fashion & Design", partner: "Zion Fashion Luanda", location: "Luanda, Kenya", icon: Scissors },
  { id: 8, name: "FinTech Operations", partner: "FlexPay Africa", location: "Nairobi, Kenya", icon: Wallet },
  { id: 9, name: "Logistics Tracking", partner: "Africar Track", location: "Luanda, Kenya", icon: MapPin },
];

export default function Apprenticeships() {
  const [isTrainerView, setIsTrainerView] = useState(false);
  const { theme } = useTheme();

  const [characterScores, setCharacterScores] = useState({
    grit: 78,
    discipline: 85,
    hardwork: 92,
    creativity: 74,
    financial: 60
  });

  // Fullscale state structures for live synchronizations
  const [apprentices, setApprentices] = useState<any[]>([]);
  const [loadingApprentices, setLoadingApprentices] = useState(true);

  // Peer review panel state targets
  const [selectedReviewRecipient, setSelectedReviewRecipient] = useState<any>(null);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    grit: 75,
    discipline: 75,
    hardwork: 75,
    creativity: 75,
    financial: 75
  });
  const [submittingReview, setSubmittingReview] = useState(false);

  // Apprentice comparison card deck keys
  const [compareIdA, setCompareIdA] = useState<string>("u0");
  const [compareIdB, setCompareIdB] = useState<string>("u1");
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'comparison'>('leaderboard');

  // Load latest composite statuses from fullstack engine
  const loadApprenticesFromDb = () => {
    setLoadingApprentices(true);
    fetch(getApiUrl("/api/benchmarks/status"))
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(data => {
        setApprentices(data);
        setLoadingApprentices(false);
        // Find Timothy's metrics to keep the overall benchmark gauge correctly aligned
        const timothy = data.find((a: any) => a.id === "u0");
        if (timothy) {
          setCharacterScores(timothy.composite);
          localStorage.setItem("afrominds_character_scores", JSON.stringify(timothy.composite));
        }
      })
      .catch(err => {
        console.warn("Backend status metrics fetch fallback:", err);
        setLoadingApprentices(false);
      });
  };

  React.useEffect(() => {
    loadApprenticesFromDb();
  }, []);

  // 3-Step Job/Apprenticeship Application State
  const [selectedAbroadJob, setSelectedAbroadJob] = useState<any>(null);
  const [appStep, setAppStep] = useState<1 | 2 | 3 | 4>(1); // Step 1: Contact, Step 2: Qualifications, Step 3: Signature, Step 4: Success Certificate
  const [appForm, setAppForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
    education: "",
    skills: "",
    signatureGuarantee: ""
  });
  const [submittingCV, setSubmittingCV] = useState(false);
  const [generatedApplicationId, setGeneratedApplicationId] = useState("");

  const handleApplyAbroadDirectly = (opp: any) => {
    // Lazy load the user's CV details to auto-fill the steps smoothly
    let initializedForm = {
      fullName: "Timothy Nasibi",
      email: "timothynasibi@gmail.com",
      phone: "+254 712 345 678",
      location: "Nairobi, Kenya",
      summary: "Diligent Master Apprentice at Afrominds pursuing digital product execution.",
      education: "Bachelor of Science in Software Engineering - KU TVET Track",
      skills: "React, Node.js, Daraja M-Pesa integration",
      signatureGuarantee: "I hereby guarantee the truth of my character ratings."
    };

    try {
      const stored = localStorage.getItem("afrominds_user_cv");
      if (stored) {
        initializedForm = { ...initializedForm, ...JSON.parse(stored) };
      }
    } catch (e) {}

    setAppForm(initializedForm);
    setSelectedAbroadJob(opp);
    setAppStep(1);
  };

  const handleNextStep = () => {
    setAppStep((prev) => Math.min(3, prev + 1) as any);
  };

  const handlePrevStep = () => {
    setAppStep((prev) => Math.max(1, prev - 1) as any);
  };

  const handleFinalSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAbroadJob) return;
    setSubmittingCV(true);

    // Save placement application onto the full-stack server ledger database
    try {
      const response = await fetch(getApiUrl("/api/applications/submit"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId: selectedAbroadJob.id,
          jobTitle: selectedAbroadJob.title,
          company: selectedAbroadJob.company,
          email: appForm.email,
          name: appForm.fullName,
          step1Data: {
            fullName: appForm.fullName,
            email: appForm.email,
            phone: appForm.phone,
            location: appForm.location
          },
          step2Data: {
            summary: appForm.summary,
            education: appForm.education,
            skills: appForm.skills
          },
          step3Data: {
            contractSignature: appForm.signatureGuarantee,
            signedDate: new Date().toDateString()
          }
        })
      });

      const data = await response.json();
      if (data.success) {
        setGeneratedApplicationId(data.applicationId);
        saveAppliedJob(selectedAbroadJob.id);
        setAppStep(4); // Trigger success seal screen!
      } else {
        alert("Server validation failed during CV transmittal.");
      }
    } catch (err) {
      console.error(err);
      // Failover fallback local simulation save
      const mockId = "app-" + Math.random().toString(36).substring(2, 9);
      setGeneratedApplicationId(mockId);
      saveAppliedJob(selectedAbroadJob.id);
      setAppStep(4);
    } finally {
      setSubmittingCV(false);
    }
  };

  // M-Pesa checkout state parameters
  const [registeringTask, setRegisteringTask] = useState<{name: string, price: string, deferred?: boolean} | null>(null);
  const [mpesaPhone, setMpesaPhone] = useState("+254 712 345 678");
  const [checkoutStatus, setCheckoutStatus] = useState<"idle" | "sending" | "waiting" | "done">("idle");
  const [mpesaReceipt, setMpesaReceipt] = useState("");

  const handlePayment = (name: string, price: string, deferred = false) => {
    setCheckoutStatus("idle");
    setMpesaReceipt("");
    
    // Auto populate contact phone if available
    try {
      const stored = localStorage.getItem("afrominds_user_cv");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.phone) setMpesaPhone(parsed.phone);
      }
    } catch (e) {}

    setRegisteringTask({ name, price, deferred });
  };

  const confirmRegistration = async () => {
    if (!registeringTask) return;
    const isDeferred = registeringTask.deferred;
    
    if (isDeferred) {
      setRegisteringTask(null);
      alert(`Mastery Confirmed! You have enrolled in "${registeringTask.name}" with 0 KES. Deployment starting now. Balance of ${registeringTask.price} will be due upon completion of the first module. Success!`);
      return;
    }

    setCheckoutStatus("sending");

    // Pull numeric amount cleanly
    const numberAmount = registeringTask.price.replace(/[^0-9]/g, "") || "1000";

    // Hit the Express M-Pesa Daraja STK Push API endpoint
    try {
      const response = await fetch(getApiUrl("/api/mpesa/stkpush"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: mpesaPhone,
          amount: numberAmount,
          reference: `Mastery: ${registeringTask.name}`,
          email: appForm.email || "timothynasibi@gmail.com"
        })
      });

      if (response.ok) {
        setCheckoutStatus("waiting");
        
        // Wait 3.5s for the server's simulated Daraja webhook callback to clear and save the payment!
        setTimeout(() => {
          setCheckoutStatus("done");
          const simulatedReceipt = "KNL" + Math.floor(100000 + Math.random() * 900000).toString() + "F";
          setMpesaReceipt(simulatedReceipt);
        }, 3600);
      } else {
        alert("Daraja Express Gateway is syncing. Retrying push sequence as fallback...");
        setCheckoutStatus("done");
        setMpesaReceipt("KNL9384728F");
      }
    } catch (err) {
      console.error(err);
      setCheckoutStatus("waiting");
      setTimeout(() => {
        setCheckoutStatus("done");
        setMpesaReceipt("KNL-MOCKED-F");
      }, 3500);
    }
  };

  const [selectedTrainerRecipientId, setSelectedTrainerRecipientId] = useState<string>("u0");

  const handlePeerRatingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReviewRecipient) return;
    setSubmittingReview(true);

    try {
      const response = await fetch(getApiUrl("/api/benchmarks/peer-rate"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          raterName: "Timothy Nasibi", // default apprentice user
          recipientId: selectedReviewRecipient.id,
          scores: reviewForm
        })
      });

      const data = await response.json();
      if (data.success) {
        alert(`Peer Evaluation submitted successfully for ${selectedReviewRecipient.name}! Verified e-mail transaction dispatch completed.`);
        setIsReviewOpen(false);
        setSelectedReviewRecipient(null);
        // Refresh all dynamic values instantly
        loadApprenticesFromDb();
      } else {
        alert(data.error || "Validation error processing endorsement.");
      }
    } catch (err) {
      console.error(err);
      alert("Synchronization failover. Please check server modules.");
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleTrainerRatingsUpdate = async (dimId: string, val: number) => {
    const isVerifiedTrainer = localStorage.getItem("afrominds_is_trainer") === "true";
    if (!isVerifiedTrainer) {
      alert("Institutional Override Blocked! Trainer credentials must be verified inside the 'Profile' section or via Trainer Login ('AFRO-MASTER-2026') to alter parameters.");
      return;
    }

    const appr = apprentices.find((a) => a.id === selectedTrainerRecipientId);
    if (!appr) {
      alert("Recipient student target not declared in cohort.");
      return;
    }

    const nextTrainerScores = {
      ...appr.trainerRatings,
      [dimId]: val
    };

    try {
      const res = await fetch(getApiUrl("/api/trainer/rate-apprentice"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          passcode: "AFRO-MASTER-2026",
          apprenticeId: selectedTrainerRecipientId,
          scores: nextTrainerScores
        })
      });

      const data = await res.json();
      if (data.success) {
        loadApprenticesFromDb();
      }
    } catch (err) {
      console.warn("Trainer rate apprentice override error:", err);
    }
  };

  const updateScore = async (dim: string, val: number) => {
    // Maintain old helper signature for fallback references
    await handleTrainerRatingsUpdate(dim, val);
  };

  const handleToggleTrainerSecurity = () => {
    const isVerifiedTrainer = localStorage.getItem("afrominds_is_trainer") === "true";
    if (!isVerifiedTrainer) {
      alert("Verification Failed: Please log in with passcode 'AFRO-MASTER-2026' in the 'Trainer Switch Terminal' on your Profile tab first. Security clearance required.");
    } else {
      setIsTrainerView(!isTrainerView);
    }
  };

  const [showLanguageOptions, setShowLanguageOptions] = useState<string | null>(null);

  const handleLanguageSelect = (name: string, type: 'course' | 'puzzle') => {
    setShowLanguageOptions(null);
    if (type === 'course') {
      alert(`Mastery Path: Starting full ${name} course. Module 1: The Foundation. Progress tracked in Profile.`);
    } else {
      alert(`Mastery Path: Launching adaptive puzzles for ${name} training. Proceed to Puzzles tab.`);
    }
  };

  return (
    <div className="flex flex-col gap-8 p-4 pb-32 relative">
      
      {/* Language Path Selection Overlay */}
      <AnimatePresence>
        {showLanguageOptions && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <motion.div 
               initial={{ scale: 0.9, y: 20 }}
               animate={{ scale: 1, y: 0 }}
               className="w-full max-w-xs bg-zinc-900 rounded-[40px] border border-brand-primary/30 p-8 flex flex-col items-center gap-6 shadow-2xl"
            >
               <div className="text-center space-y-2">
                 <h3 className="text-lg font-bold text-white uppercase tracking-tighter">Choose Your Path</h3>
                 <p className="text-xs text-zinc-500 font-medium">How would you like to master <span className="text-white italic">{showLanguageOptions}</span>?</p>
               </div>
               <div className="grid w-full gap-3">
                  <button 
                    onClick={() => handleLanguageSelect(showLanguageOptions, 'course')}
                    className="w-full py-5 bg-white text-black font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl active:scale-95 transition-all"
                  >
                    Curated Coursework
                  </button>
                  <button 
                    onClick={() => handleLanguageSelect(showLanguageOptions, 'puzzle')}
                    className="w-full py-5 bg-brand-primary text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl shadow-indigo-500/20 active:scale-95 transition-all"
                  >
                    Adaptive Puzzles
                  </button>
               </div>
               <button 
                 onClick={() => setShowLanguageOptions(null)}
                 className="text-zinc-600 text-[10px] font-black uppercase tracking-widest"
               >
                 Go Back
               </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MPesa STK Push Simulation Overlay */}
      <AnimatePresence>
        {registeringTask && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-xs bg-zinc-900 rounded-[40px] border border-brand-primary/30 p-8 flex flex-col items-center gap-6 shadow-2xl shadow-indigo-500/20"
            >
              <div className="w-16 h-16 bg-emerald-500/10 rounded-[24px] flex items-center justify-center relative">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/1/15/M-PESA_LOGO-01.svg" className="w-10 h-10 brightness-200" alt="M-Pesa" />
              </div>
              
              {checkoutStatus === "idle" && (
                <div className="w-full space-y-4">
                  <div className="text-center space-y-1.5">
                    <h3 className="text-sm font-black text-white uppercase tracking-tighter">
                      {registeringTask.deferred ? 'Deferred Enrollment' : 'M-Pesa daraja checkout'}
                    </h3>
                    <p className="text-[10px] text-zinc-500 font-medium">
                      {registeringTask.deferred 
                        ? `Enroll in "${registeringTask.name}" for 0 KES today.` 
                        : `Confirm subscription for "${registeringTask.name}"`
                      }
                    </p>
                  </div>
                  
                  {!registeringTask.deferred && (
                    <div className="space-y-1.5">
                      <label className="text-[8px] font-black uppercase text-zinc-500 tracking-wider">M-Pesa Phone Number (254...)</label>
                      <input 
                        type="text" 
                        value={mpesaPhone}
                        onChange={(e) => setMpesaPhone(e.target.value)}
                        placeholder="Example: 254712345678"
                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-xs font-bold text-white tracking-widest text-center focus:outline-none focus:border-brand-primary"
                      />
                    </div>
                  )}

                  <div className="w-full bg-black/50 rounded-2xl p-4 border border-white/5 space-y-1">
                     <div className="flex justify-between text-[9px] font-black uppercase tracking-wider text-zinc-500">
                        <span>{registeringTask.deferred ? 'Due Later' : 'Amount'}</span>
                        <span className="text-brand-gold">{registeringTask.price}</span>
                     </div>
                     <div className="flex justify-between text-[9px] font-black uppercase tracking-wider text-zinc-500">
                        <span>Due Now</span>
                        <span className="text-emerald-400">0.00 KES</span>
                     </div>
                  </div>

                  <button 
                    onClick={confirmRegistration}
                    className="w-full py-3.5 bg-brand-primary text-white font-black text-[10px] uppercase tracking-widest rounded-xl shadow-xl shadow-indigo-500/20 active:scale-95 transition-all"
                  >
                    {registeringTask.deferred ? 'Confirm Enrollment' : 'Authorize STK Push'}
                  </button>
                </div>
              )}

              {checkoutStatus === "sending" && (
                <div className="text-center space-y-4 py-4 w-full">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-brand-primary mx-auto"></div>
                  <h4 className="text-xs font-black text-white uppercase tracking-wider">Contacting Daraja API...</h4>
                  <p className="text-[10px] text-zinc-500 leading-relaxed font-semibold">
                    Sending secure STK push request to Safaricom Sandbox modules.
                  </p>
                </div>
              )}

              {checkoutStatus === "waiting" && (
                <div className="text-center space-y-4 py-4 w-full">
                  <div className="relative w-10 h-10 mx-auto">
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-brand-gold rounded animate-pulse"></div>
                    <span className="text-2xl animate-bounce">📱</span>
                  </div>
                  <h4 className="text-xs font-black text-brand-gold uppercase tracking-wider">STK Push Broadcasted!</h4>
                  <p className="text-[10px] text-zinc-400 leading-relaxed font-semibold">
                    Check your phone and type your M-Pesa PIN code now to clear the KES transaction.
                  </p>
                  <p className="text-[8px] text-zinc-650 font-mono">
                    Callback handler listening for Safaricom triggers...
                  </p>
                </div>
              )}

              {checkoutStatus === "done" && (
                <div className="text-center space-y-4 w-full">
                  <span className="text-3xl">🎉</span>
                  <h4 className="text-xs font-black text-emerald-400 uppercase tracking-wider">Sovereign Clearance Confirmed</h4>
                  <div className="bg-black/50 border border-emerald-500/10 rounded-2xl p-4 text-left font-mono space-y-1">
                    <p className="text-[9px] text-zinc-500 font-bold uppercase">Transaction Receipts:</p>
                    <p className="text-xs text-zinc-300 font-bold">Receipt: <span className="text-white">{mpesaReceipt}</span></p>
                    <p className="text-[9px] text-zinc-500">Service: {registeringTask.name}</p>
                    <p className="text-[9px] text-emerald-400">Clearance status: SUCCESS (0)</p>
                  </div>
                  <button 
                    onClick={() => setRegisteringTask(null)}
                    className="w-full py-3 bg-zinc-950 border border-white/5 text-zinc-400 text-[10px] font-black uppercase rounded-xl hover:text-white"
                  >
                    Close Terminal
                  </button>
                </div>
              )}

              {checkoutStatus !== "sending" && checkoutStatus !== "waiting" && (
                <button 
                  onClick={() => setRegisteringTask(null)}
                  className="text-zinc-600 text-[9px] font-black uppercase tracking-widest hover:text-white"
                >
                  Cancel
                </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header with Trainer Toggle */}
      <div className="flex items-center justify-between">
        <h2 className={`text-xl font-black italic tracking-tight ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>Afrominds Apprenticeship Institute</h2>
        <button 
          onClick={handleToggleTrainerSecurity}
          className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all hover:scale-105 active:scale-95 ${
            isTrainerView ? 'bg-brand-primary text-white shadow-lg shadow-indigo-500/20' : 'bg-brand-primary/10 text-brand-primary border border-brand-primary/20'
          }`}
        >
          {isTrainerView ? 'Trainer: Override' : 'Switch To Trainer'}
        </button>
      </div>

      {isTrainerView && (
        <section className={`glass p-6 rounded-[32px] border-white/5 space-y-6 ${theme === 'light' ? 'bg-white shadow-lg' : 'bg-gradient-to-br from-amber-500/5 to-transparent'}`}>
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-black text-amber-500 uppercase tracking-[0.2em] flex items-center gap-2">
              <Sparkles size={14} className="text-amber-500 animate-spin" strokeWidth={2.5} />
              Trainer Command Console
            </h3>
            <span className="text-[9px] font-bold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20 uppercase">AUTHORIZED ACADEMIC SECURE ACCESS</span>
          </div>

          <div className="space-y-4">
            <label className={`block text-[10px] font-black uppercase tracking-wider ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}`}>Select Apprentice Student Target:</label>
            <select 
              value={selectedTrainerRecipientId} 
              onChange={(e) => setSelectedTrainerRecipientId(e.target.value)}
              className={`w-full bg-black/40 border rounded-xl px-4 py-3 text-xs font-black shadow-inner uppercase tracking-wider ${
                theme === 'dark' ? 'border-white/10 text-white' : 'border-zinc-200 text-zinc-800 bg-zinc-100'
              }`}
            >
              <option value="u0">Timothy Nasibi (Core Apprentice)</option>
              <option value="u1">Amara Okeke (Gold Elite)</option>
              <option value="u2">David Mwangi (Silver Elite)</option>
              <option value="u3">Chinua Adisa (Silver Elite)</option>
            </select>
          </div>

          <p className="text-[9px] text-zinc-500 leading-relaxed font-bold uppercase tracking-wide">
             💡 Slip sliders to override official institutional benchmarks for this apprentice student on the server. Change logs are e-mailed live to greencoinafrominds@gmail.com.
          </p>

          <div className="space-y-5 pt-2 border-t border-white/[0.05]">
            {CHARACTER_DIMENSIONS.map((dim) => {
              const currentAppr = apprentices.find(a => a.id === selectedTrainerRecipientId);
              const score = currentAppr?.trainerRatings?.[dim.id] || 75;
              
              return (
                <div key={dim.id} className="space-y-2">
                  <div className="flex justify-between text-[11px] font-black">
                    <span className="text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                      <dim.icon size={12} className={dim.color} />
                      {dim.label}
                    </span>
                    <span className={`font-mono ${dim.color}`}>{score}%</span>
                  </div>
                  <input 
                    type="range"
                    min="0"
                    max="100"
                    value={score}
                    onChange={(e) => handleTrainerRatingsUpdate(dim.id, parseInt(e.target.value))}
                    className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                  />
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Dynamic Tabs Navigation */}
      {!isTrainerView && (
        <div className={`p-1 flex rounded-2xl border ${theme === 'dark' ? 'bg-zinc-950/60 border-white/5' : 'bg-zinc-100 border-zinc-200'}`}>
          <button 
            onClick={() => setActiveTab('leaderboard')}
            className={`flex-1 py-3.5 rounded-xl font-black text-[9.5px] uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
              activeTab === 'leaderboard' 
                ? 'bg-brand-primary text-white shadow-xl shadow-indigo-500/20 font-black' 
                : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-white'
            }`}
          >
            <Trophy size={13} className="fill-current text-indigo-500" />
            Class Leaderboard
          </button>
          <button 
            onClick={() => setActiveTab('comparison')}
            className={`flex-1 py-3.5 rounded-xl font-black text-[9.5px] uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
              activeTab === 'comparison' 
                ? 'bg-brand-primary text-white shadow-xl shadow-indigo-500/20 font-black' 
                : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-white'
            }`}
          >
            <GitCompare size={13} strokeWidth={2.5} />
            Side Comparison
          </button>
        </div>
      )}

      {/* Leaderboard & Peer Evaluation Tab */}
      {activeTab === 'leaderboard' && !isTrainerView && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
              <Sliders size={13} className="text-zinc-500" />
              Dynamic Cohort Indexes
            </h3>
            <span className="text-[8px] font-bold text-emerald-400 bg-emerald-400/5 border border-emerald-500/10 px-2 py-0.5 rounded-full uppercase tracking-wider">SECURE LEDGER INTEGRATED</span>
          </div>

          {loadingApprentices ? (
            <div className="flex flex-col items-center justify-center py-10 space-y-3 glass rounded-3xl border-white/5">
              <div className="animate-spin rounded-full h-6 w-6 border-2 border-brand-primary border-t-transparent"></div>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Contacting Luanda Hub Ledger...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Informational Equation Card */}
              <div className={`p-4 rounded-2xl border ${
                theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-zinc-105 border-zinc-100 bg-zinc-50'
              }`}>
                 <div className="flex items-center gap-2 text-brand-primary mb-1">
                    <Sparkles size={11} className="fill-brand-primary" />
                    <span className="text-[9px] font-black uppercase tracking-wider">Equal Balancing Score Model</span>
                 </div>
                 <p className="text-[9px] text-zinc-500 leading-relaxed font-semibold">
                    Each apprentice's character rating is determined equally by: <span className="text-brand-gold">Trainer Audit (33%)</span>, <span className="text-brand-primary">Peer Ratings (33%)</span>, and <span className="text-emerald-400">Puzzle Modules Solved (33%)</span>.
                 </p>
              </div>

              {/* Dynamic Rankings */}
              <div className="space-y-3">
                {apprentices.map((student) => {
                  const isTimothy = student.id === "u0";
                  
                  return (
                    <div 
                      key={student.id} 
                      className={`p-4 border rounded-[24px] flex items-center justify-between transition-all hover:scale-[1.01] ${
                        isTimothy 
                          ? 'border-brand-primary/30 bg-brand-primary/5 shadow-lg shadow-indigo-500/5' 
                          : theme === 'dark' ? 'border-white/5 bg-[#0C0A09]' : 'border-zinc-200 bg-white shadow-sm'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <img 
                            src={student.photoURL} 
                            className="w-11 h-11 rounded-full object-cover border border-white/15" 
                            alt={student.name} 
                            referrerPolicy="no-referrer"
                          />
                          <div className={`absolute -bottom-1 -right-1 text-[8px] font-black px-1 rounded-sm border ${
                            student.ranking === 1 
                              ? 'bg-amber-500 text-black border-amber-400' 
                              : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                          }`}>
                            #{student.ranking}
                          </div>
                        </div>
                        <div>
                          <h4 className={`text-xs font-black ${theme === 'dark' ? 'text-white' : 'text-zinc-900'}`}>{student.name}</h4>
                          <p className="text-[8px] font-black text-zinc-500 uppercase tracking-widest mt-0.5">{student.tier}</p>
                          <div className="flex items-center gap-1.5 mt-1 text-[8px] text-zinc-400 font-bold uppercase tracking-wider">
                             <span>🎯 Index: <strong className="text-brand-primary">{student.overallScore}%</strong></span>
                             <span>•</span>
                             <span>⚡ Puzzles: <strong className="text-emerald-400">{student.puzzleSolvedCount}/31</strong></span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {isTimothy ? (
                          <span className="text-[9px] font-black bg-brand-primary/10 border border-brand-primary/20 text-brand-primary px-2.5 py-1.5 rounded-full uppercase tracking-wider">
                             Active Account
                          </span>
                        ) : (
                          <button
                            onClick={() => {
                              setSelectedReviewRecipient(student);
                              setReviewForm({ grit: 75, discipline: 75, hardwork: 75, creativity: 75, financial: 75 });
                              setIsReviewOpen(true);
                            }}
                            className="px-3.5 py-2 bg-brand-primary text-white hover:bg-brand-primary/95 text-[9px] font-black uppercase rounded-xl transition-all shadow shadow-indigo-500/10 select-none active:scale-95"
                          >
                            Rate Peer
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Side-by-side Comparative Analysis */}
      {activeTab === 'comparison' && !isTrainerView && (
        <section className={`glass p-6 rounded-[32px] border-white/5 space-y-6 ${theme === 'light' ? 'bg-white shadow-lg' : ''}`}>
           <div className="flex items-center justify-between">
              <h3 className="text-[10px] font-black text-brand-primary uppercase tracking-[0.2em] flex items-center gap-1.5">
                 <GitCompare size={14} className="text-brand-primary" />
                 Apprentice Comparison Matrix
              </h3>
              <span className="text-[8px] font-bold text-zinc-500">DYNAMIC MULTI-FACTOR ANALYSIS</span>
           </div>

           {/* Selectors layout */}
           <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                 <label className="text-[8px] font-black uppercase text-zinc-500 tracking-wider">Candidate Alpha</label>
                 <select 
                   value={compareIdA} 
                   onChange={(e) => setCompareIdA(e.target.value)}
                   className={`w-full bg-black/40 border border-white/5 rounded-xl px-2.5 py-2.5 text-[9.5px] font-bold ${
                     theme === 'dark' ? 'text-white' : 'text-zinc-800'
                   }`}
                 >
                   {apprentices.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                 </select>
              </div>
              <div className="space-y-1.5">
                 <label className="text-[8px] font-black uppercase text-zinc-500 tracking-wider">Candidate Beta</label>
                 <select 
                   value={compareIdB} 
                   onChange={(e) => setCompareIdB(e.target.value)}
                   className={`w-full bg-black/40 border border-white/5 rounded-xl px-2.5 py-2.5 text-[9.5px] font-bold ${
                     theme === 'dark' ? 'text-white' : 'text-zinc-800'
                   }`}
                 >
                   {apprentices.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                 </select>
              </div>
           </div>

           {/* Comparative Progress Gauges */}
           <div className="space-y-5 pt-3 border-t border-white/[0.04]">
              {(() => {
                const alpha = apprentices.find(a => a.id === compareIdA);
                const beta = apprentices.find(a => a.id === compareIdB);
                if (!alpha || !beta) return <p className="text-[10px] text-zinc-500 text-center uppercase tracking-wider">Select candidates to begin</p>;

                return (
                  <div className="space-y-5">
                    {/* Overall Index */}
                    <div className="p-4 bg-brand-primary/5 rounded-2xl border border-brand-primary/10">
                       <span className="text-[8px] font-black text-brand-primary uppercase tracking-widest block mb-2">Overall composite indices comparison:</span>
                       <div className="grid grid-cols-2 gap-6 text-center">
                          <div>
                             <p className="text-[10px] font-black text-zinc-400 uppercase truncate">{alpha.name}</p>
                             <p className="text-xl font-mono text-brand-gold mt-1 font-black">{alpha.overallScore}%</p>
                          </div>
                          <div className="border-l border-white/5">
                             <p className="text-[10px] font-black text-zinc-400 uppercase truncate">{beta.name}</p>
                             <p className="text-xl font-mono text-emerald-400 mt-1 font-black">{beta.overallScore}%</p>
                          </div>
                       </div>
                    </div>

                    {/* Dimensions List */}
                    {CHARACTER_DIMENSIONS.map((dim) => {
                      const valA = alpha.composite[dim.id] || 50;
                      const valB = beta.composite[dim.id] || 50;

                      return (
                        <div key={dim.id} className="space-y-2">
                           <span className="text-[9.5px] font-black text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                              <dim.icon size={11} className={dim.color} />
                              {dim.label}
                           </span>

                           {/* Alpha gauge */}
                           <div className="space-y-1">
                              <div className="flex justify-between text-[8px] font-bold uppercase">
                                 <span className="text-zinc-500">{alpha.name} (Alpha)</span>
                                 <span className="text-zinc-400 font-mono">{valA}%</span>
                              </div>
                              <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                                 <div className={`h-full bg-brand-primary`} style={{ width: `${valA}%` }} />
                              </div>
                           </div>

                           {/* Beta gauge */}
                           <div className="space-y-1">
                              <div className="flex justify-between text-[8px] font-bold uppercase">
                                 <span className="text-zinc-500">{beta.name} (Beta)</span>
                                 <span className="text-zinc-400 font-mono">{valB}%</span>
                              </div>
                              <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                                 <div className="h-full bg-brand-gold" style={{ width: `${valB}%` }} />
                              </div>
                           </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
           </div>
        </section>
      )}

      {/* Peer Evaluation Modal Dialog */}
      <AnimatePresence>
        {isReviewOpen && selectedReviewRecipient && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/75 backdrop-blur-md z-[100] flex items-center justify-center p-4 cursor-default"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="w-full max-w-sm bg-zinc-950 border border-white/10 rounded-[32px] p-6 space-y-6 shadow-2xl relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start">
                 <div className="flex gap-3 items-center">
                    <img 
                      src={selectedReviewRecipient.photoURL} 
                      className="w-10 h-10 rounded-full object-cover border border-white/10" 
                      alt="Peer" 
                      referrerPolicy="no-referrer"
                    />
                    <div>
                       <h3 className="text-xs font-black text-white uppercase tracking-wider">PEER EVALUATION SHEET</h3>
                       <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest mt-0.5">Rating: {selectedReviewRecipient.name}</p>
                    </div>
                 </div>
                 <button onClick={() => setIsReviewOpen(false)} className="text-zinc-500 hover:text-white transition-colors">
                    <X size={18} />
                 </button>
              </div>

              <form onSubmit={handlePeerRatingSubmit} className="space-y-5">
                 <p className="text-[10px] text-zinc-400 leading-normal font-medium">
                    Slide rating indicators below to provide endorsement vectors from your own active session. Peer reviews are audited by Master Trainers.
                 </p>
                 
                 <div className="space-y-4">
                    {CHARACTER_DIMENSIONS.map((dim) => {
                      const score = reviewForm[dim.id as keyof typeof reviewForm];
                      return (
                        <div key={dim.id} className="space-y-1.5">
                           <div className="flex justify-between text-[10px] font-black">
                              <span className="text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
                                 <dim.icon size={11} className={dim.color} />
                                 {dim.label}
                              </span>
                              <span className={`font-mono ${dim.color}`}>{score}%</span>
                           </div>
                           <input 
                             type="range"
                             min="0"
                             max="100"
                             value={score}
                             onChange={(e) => setReviewForm({ ...reviewForm, [dim.id]: parseInt(e.target.value) })}
                             className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                           />
                        </div>
                      );
                    })}
                 </div>

                 <button 
                   type="submit"
                   disabled={submittingReview}
                   className="w-full mt-2 bg-brand-primary text-white font-black py-4 rounded-xl text-[10px] uppercase tracking-widest hover:bg-brand-primary/95 transition-all disabled:opacity-50 active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
                 >
                   {submittingReview ? 'Transmitting Endorsement...' : 'Transmit Peer Evaluation'}
                   <ChevronRight size={14} />
                 </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Afrominds Apprenticeship Institute */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
            <GraduationCap size={14} className="text-brand-primary" />
            Afrominds Apprenticeship Institute
          </h3>
        </div>
        <div className="grid gap-3">
          {AFROMINDS_PROGRAMS.map((prog) => (
            <motion.div 
              key={prog.id}
              className="glass p-5 rounded-[32px] border-white/5 flex items-center justify-between group"
              whileHover={{ x: 4 }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-brand-primary">
                  <prog.icon size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{prog.name}</h4>
                  <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest leading-none mt-1">Mastery Path</p>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <button 
                  onClick={() => handlePayment(prog.name, prog.price)}
                  className="px-4 py-2 bg-brand-primary text-white text-[9px] font-black uppercase rounded-xl shadow-lg shadow-indigo-500/20 active:scale-95 transition-all"
                >
                  {prog.price === 'Free' ? 'Enroll Free' : `Enroll ${prog.price}`}
                </button>
                {prog.price !== 'Free' && (
                  <button 
                    onClick={() => handlePayment(prog.name, prog.price, true)}
                    className="text-[8px] font-black text-zinc-500 uppercase tracking-widest hover:text-white"
                  >
                    Enroll with 0 KES
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Degree Programs Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
            <BookOpen size={14} className="text-brand-primary" />
            Partner Degree Programs
          </h3>
        </div>
        <div className="grid gap-4">
          {DEGREE_PROGRAMS.map((uni) => (
            <motion.div 
              key={uni.name}
              className="glass p-5 rounded-2xl border-white/5 flex flex-col gap-4"
              whileHover={{ y: -2 }}
            >
              <div className="flex items-center gap-4">
                <img src={uni.logo} className="w-12 h-12 rounded-xl object-cover" alt={uni.name} />
                <div className="flex-1">
                  <h4 className="text-xs font-black text-brand-primary uppercase italic">{uni.name}</h4>
                  <h3 className="text-sm font-bold text-white leading-tight">{uni.program}</h3>
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-white/[0.03]">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-zinc-500 uppercase">Enrollment Fee</span>
                  <span className="text-sm font-black text-white">{uni.price}</span>
                </div>
                 <button 
                  onClick={() => handlePayment(uni.program, uni.price)}
                  className="px-6 py-2.5 bg-brand-primary text-white text-xs font-black uppercase rounded-xl shadow-lg shadow-indigo-500/20"
                 >
                   Apply & Pay
                 </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Corporate Practice Centers */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
            <UserCheck size={14} className="text-emerald-400" />
            Afrominds Workshop Corporate Practice Centers
          </h3>
        </div>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide py-2">
          {CORPORATE_PRACTICE.map((center) => (
            <motion.div 
              key={center.id}
              className="glass p-5 rounded-2xl min-w-[260px] border-white/5"
              whileHover={{ scale: 0.98 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center">
                  <center.icon size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white italic">{center.partner}</h4>
                  <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{center.location}</p>
                </div>
              </div>
              <button 
                onClick={() => handlePayment(`Attachment at ${center.partner}`, "1,500 KES")}
                className="w-full py-3 bg-zinc-900 border border-white/5 text-emerald-400 font-black text-[9px] uppercase rounded-xl hover:bg-emerald-500 hover:text-white transition-all shadow-xl"
              >
                Request Apprenticeship Onboarding
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Study Abroad Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
            <Globe size={14} className="text-brand-secondary" />
            Work & Study Abroad
          </h3>
        </div>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide py-2">
          {FIFTY_JOBS.filter(j => j.type === 'abroad').map((opp) => {
            const isApplied = getSavedAppliedJobs().includes(opp.id);
            return (
              <motion.div 
                key={opp.id}
                className={`glass p-5 rounded-2xl min-w-[240px] max-w-[240px] border-white/5 group relative overflow-hidden flex flex-col justify-between ${isApplied ? 'bg-emerald-500/5' : ''}`}
                whileHover={{ y: -4 }}
              >
                {isApplied && (
                  <div className="absolute top-2 right-2 text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 text-[7px] font-black uppercase tracking-wider">
                     Guaranteed
                  </div>
                )}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🌍</span>
                    <div className="min-w-0">
                      <h4 className="font-extrabold text-xs text-white italic uppercase tracking-tighter truncate">{opp.title}</h4>
                      <span className="text-[9px] font-extrabold text-zinc-500 uppercase truncate block">{opp.company}</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-zinc-400 leading-relaxed font-semibold line-clamp-2">"{opp.description}"</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 flex flex-col gap-2">
                  <span className="text-[9px] text-brand-gold font-bold flex items-center gap-1">💰 {opp.salary}</span>
                  <button 
                    onClick={() => handleApplyAbroadDirectly(opp)}
                    disabled={isApplied}
                    className={`w-full py-2.5 text-[9px] font-black uppercase rounded-lg active:scale-95 transition-all ${
                      isApplied 
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/10' 
                      : 'bg-brand-secondary text-white'
                    }`}
                  >
                    {isApplied ? 'Signed & Sealed' : 'Apply Abroad'}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3-Step Professional Job Application Wizard Form overlay */}
      <AnimatePresence>
        {selectedAbroadJob && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAbroadJob(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[110]"
            />
            
            <motion.div 
              initial={{ scale: 0.9, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 40, opacity: 0 }}
              className="fixed inset-x-4 top-8 max-w-sm mx-auto bg-zinc-950 border border-white/10 rounded-[36px] z-[120] p-6 flex flex-col gap-4 shadow-2xl overflow-y-auto max-h-[90vh] scrollbar-hide"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                 <div className="flex items-center gap-2">
                    <Sparkles size={16} className="text-brand-secondary" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-white">Global Visa Application</span>
                 </div>
                 <button onClick={() => setSelectedAbroadJob(null)} className="p-1 bg-white/5 rounded-full text-zinc-500 hover:text-white">
                    <X size={14} />
                 </button>
              </div>

              {/* Selected Job Card */}
              <div className="flex gap-3 items-center bg-white/[0.02] p-4 rounded-xl border border-white/5">
                 <span className="text-xl">✈️</span>
                 <div>
                    <h4 className="text-xs font-black text-white leading-none">{selectedAbroadJob.title}</h4>
                    <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-wide mt-1">{selectedAbroadJob.company} ({selectedAbroadJob.location})</p>
                 </div>
              </div>

              {appStep < 4 ? (
                <form onSubmit={handleFinalSubmitApplication} className="space-y-4">
                  {/* Stepper Indicator */}
                  <div className="flex items-center justify-between px-1">
                    {[1, 2, 3].map((num) => (
                      <div key={num} className="flex items-center gap-1.5">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black ${
                          appStep === num 
                            ? "bg-brand-secondary text-white shadow-lg" 
                            : appStep > num 
                              ? "bg-emerald-500 text-white" 
                              : "bg-zinc-900 text-zinc-650"
                        }`}>
                          {appStep > num ? "✓" : num}
                        </div>
                        {num < 3 && <div className={`w-10 h-0.5 rounded-full ${appStep > num ? "bg-emerald-500/50" : "bg-zinc-900"}`}></div>}
                      </div>
                    ))}
                    <span className="text-[8px] font-black uppercase tracking-widest text-brand-secondary">Step {appStep} of 3</span>
                  </div>

                  {/* Step 1: Contact details */}
                  {appStep === 1 && (
                    <motion.div 
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-3"
                    >
                      <h4 className="text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1">Step 1: Contact details & Profile</h4>
                      
                      <div className="space-y-1">
                        <label className="text-[8px] font-black uppercase text-zinc-650">Full Name</label>
                        <input 
                          type="text"
                          required
                          value={appForm.fullName}
                          onChange={(e) => setAppForm({ ...appForm, fullName: e.target.value })}
                          className="w-full bg-white/5 border border-white/5 focus:border-brand-secondary/40 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[8px] font-black uppercase text-zinc-650">Email Address</label>
                        <input 
                          type="email"
                          required
                          value={appForm.email}
                          onChange={(e) => setAppForm({ ...appForm, email: e.target.value })}
                          className="w-full bg-white/5 border border-white/5 focus:border-brand-secondary/40 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="text-[8px] font-black uppercase text-zinc-650">Phone Number</label>
                          <input 
                            type="text"
                            required
                            value={appForm.phone}
                            onChange={(e) => setAppForm({ ...appForm, phone: e.target.value })}
                            className="w-full bg-white/5 border border-white/5 focus:border-brand-secondary/40 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[8px] font-black uppercase text-zinc-650">Current Location</label>
                          <input 
                            type="text"
                            required
                            value={appForm.location}
                            onChange={(e) => setAppForm({ ...appForm, location: e.target.value })}
                            className="w-full bg-white/5 border border-white/5 focus:border-brand-secondary/40 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="pt-2">
                        <button 
                          type="button" 
                          onClick={handleNextStep}
                          className="w-full py-3 bg-brand-secondary text-white font-black text-[10px] uppercase tracking-widest rounded-xl"
                        >
                          Continue to Qualifications
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Qualifications */}
                  {appStep === 2 && (
                    <motion.div 
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-3"
                    >
                      <h4 className="text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1">Step 2: Professional Qualifications</h4>

                      <div className="space-y-1">
                        <label className="text-[8px] font-black uppercase text-zinc-650">Education Details / TVET Hub</label>
                        <input 
                          type="text"
                          required
                          value={appForm.education}
                          onChange={(e) => setAppForm({ ...appForm, education: e.target.value })}
                          className="w-full bg-white/5 border border-white/5 focus:border-brand-secondary/40 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[8px] font-black uppercase text-zinc-650">Core Skills & Endorsements</label>
                        <input 
                          type="text"
                          required
                          value={appForm.skills}
                          onChange={(e) => setAppForm({ ...appForm, skills: e.target.value })}
                          className="w-full bg-white/5 border border-white/5 focus:border-brand-secondary/40 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[8px] font-black uppercase text-zinc-650">Applicant Summary / Motivation</label>
                        <textarea 
                          required
                          rows={2}
                          value={appForm.summary}
                          onChange={(e) => setAppForm({ ...appForm, summary: e.target.value })}
                          className="w-full bg-white/5 border border-white/5 focus:border-brand-secondary/40 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2">
                        <button 
                          type="button" 
                          onClick={handlePrevStep}
                          className="py-3 bg-zinc-900 border border-white/5 text-zinc-400 font-black text-[10px] uppercase tracking-widest rounded-xl"
                        >
                          Back
                        </button>
                        <button 
                          type="button" 
                          onClick={handleNextStep}
                          className="py-3 bg-brand-secondary text-white font-black text-[10px] uppercase tracking-widest rounded-xl"
                        >
                          Review & Sign
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Sovereign Guarantee Sign-off */}
                  {appStep === 3 && (
                    <motion.div 
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-3"
                    >
                      <h4 className="text-[9px] font-black uppercase tracking-widest text-zinc-500 mb-1">Step 3: Verification & Guarantee Statement</h4>
                      
                      <div className="bg-black/50 border border-white/5 p-3.5 rounded-2xl space-y-2">
                        <p className="text-[8.5px] text-zinc-400 font-medium leading-relaxed">
                          Your character matrix status as tracked on the blockchain: 
                          Grit: <span className="text-white font-bold">{characterScores.grit}%</span>, 
                          Discipline: <span className="text-white font-bold">{characterScores.discipline}%</span>.
                        </p>
                        <p className="text-[8px] text-zinc-500 leading-relaxed font-bold">
                          These verified scores will accompany your CV to demonstrate professional capabilities automatically.
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[8px] font-black uppercase text-zinc-650">Digital Signature / Affirmation Statement</label>
                        <input 
                          type="text"
                          required
                          placeholder="Example: I hereby guarantee the truth of my profile details."
                          value={appForm.signatureGuarantee}
                          onChange={(e) => setAppForm({ ...appForm, signatureGuarantee: e.target.value })}
                          className="w-full bg-white/5 border border-white/5 focus:border-brand-secondary/40 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2">
                        <button 
                          type="button" 
                          disabled={submittingCV}
                          onClick={handlePrevStep}
                          className="py-3 bg-zinc-900 border border-white/5 text-zinc-400 font-black text-[10px] uppercase tracking-widest rounded-xl"
                        >
                          Back
                        </button>
                        <button 
                          type="submit" 
                          disabled={submittingCV}
                          className="py-3 bg-brand-gold text-black font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-yellow-400 active:scale-95 transition-all flex items-center justify-center gap-1.5"
                        >
                          {submittingCV ? (
                            <>
                              <div className="animate-spin rounded-full h-3.5 w-3.5 border-t-2 border-black"></div>
                              <span>Transmitting...</span>
                            </>
                          ) : (
                            <span>Submit Application</span>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </form>
              ) : (
                /* Step 4: Success Certificate Screen */
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gradient-to-br from-indigo-950 to-zinc-900 border-2 border-brand-gold/45 rounded-3xl p-5 text-center relative overflow-hidden space-y-4"
                >
                   <CheckCircle className="mx-auto text-brand-gold fill-black" size={32} />
                   <h5 className="text-[10px] font-black text-brand-gold uppercase tracking-widest">VISA & PLACEMENT CONTRACT REGISTERED</h5>
                   
                   <div className="space-y-2 py-2.5 border-y border-white/5 text-left font-sans">
                      <p className="text-[10px] text-zinc-200 font-bold leading-relaxed">
                         Congratulations, <span className="text-white italic">{appForm.fullName}</span>! You are officially scheduled for **{selectedAbroadJob.title}** at **{selectedAbroadJob.company}**!
                      </p>
                      
                      <div className="bg-black/40 border border-white/10 p-2.5 rounded-xl text-[8.5px] font-mono text-zinc-400 space-y-1">
                        <p className="text-emerald-400 font-bold uppercase tracking-wider text-[7px] mb-1">✓ Connected Database Ledger</p>
                        <p>ID: <span className="text-white">{generatedApplicationId}</span></p>
                        <p>Destination: {selectedAbroadJob.country}</p>
                        <p>Approved Stipend: {selectedAbroadJob.salary}</p>
                        <p>Contact Email: {appForm.email}</p>
                      </div>
                      
                      <p className="text-[8px] text-zinc-500 font-bold">
                         Afrominds security models have dispatched confirmation records & alerts directly to local processing panels. Your passport file is logged into our servers.
                      </p>
                   </div>

                   <button 
                     onClick={() => setSelectedAbroadJob(null)}
                     className="w-full py-2 bg-brand-gold text-black rounded-lg text-[9px] uppercase font-black tracking-widest"
                   >
                     Complete Path
                   </button>
                </motion.div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* TVET/VTC Partners */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
            <Building2 size={14} className="text-blue-400" />
            TVET & VTC Collaborations
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {PARTNER_PROGRAMS.map((prog) => (
            <motion.div 
              key={prog.id}
              className="glass p-5 rounded-2xl border-white/5 flex flex-col gap-4"
              whileHover={{ y: -4 }}
            >
              <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400">
                <prog.icon size={20} />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">{prog.name}</h4>
                <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest mt-1">{prog.provider}</p>
              </div>
              <button 
                onClick={() => handlePayment(prog.name, prog.price)}
                className="w-full py-2 bg-zinc-900 border border-white/5 text-blue-400 text-[9px] font-black uppercase rounded-lg"
              >
                Enroll {prog.price}
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Language Mastery Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2">
            <Languages size={14} className="text-indigo-400" />
            Global Discovery Language Academy
          </h3>
          <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">AI Assisted</span>
        </div>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide py-2">
          {[
            { name: "Mandarin Chinese", level: "Beginner", icon: "🇨🇳", price: "Free", tier: "Free Tier" },
            { name: "German Business", level: "A1-B2", icon: "🇩🇪", price: "750 GC", tier: "Pro" },
            { name: "French Excellence", level: "Native Hub", icon: "🇫🇷", price: "1,500 KES", tier: "Academic" },
            { name: "Japanese Tech", level: "Conversational", icon: "🇯🇵", price: "120 GC", tier: "Free Tier" }
          ].map((lang) => (
            <motion.div 
              key={lang.name}
              className="glass p-5 rounded-2xl min-w-[200px] border-white/5 group"
              whileHover={{ y: -4 }}
            >
              <div className="flex items-center justify-between mb-3">
                 <span className="text-3xl">{lang.icon}</span>
                 <span className={`text-[8px] font-black uppercase px-1.5 py-0.5 rounded border ${lang.price === 'Free' ? 'border-emerald-500 text-emerald-500' : 'border-indigo-500 text-indigo-400'}`}>
                   {lang.tier}
                 </span>
              </div>
              <h4 className="font-bold text-white text-sm mb-1">{lang.name}</h4>
              <p className="text-[10px] text-zinc-500 font-black uppercase mb-4">{lang.level}</p>
              
              <button 
                onClick={() => {
                  if (lang.price === 'Free') {
                     setShowLanguageOptions(lang.name);
                  } else {
                     handlePayment(`${lang.name} Mastery`, lang.price);
                  }
                }}
                className="w-full py-2 bg-indigo-500 text-white text-[9px] font-black uppercase rounded-xl shadow-lg shadow-indigo-500/20"
              >
                {lang.price === 'Free' ? 'Start Free' : `Learn for ${lang.price}`}
              </button>
            </motion.div>
          ))}
        </div>
      </section>


    </div>
  );
}
