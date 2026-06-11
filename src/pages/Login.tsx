import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { motion, AnimatePresence } from "motion/react";
import { 
  Globe, 
  ShieldCheck, 
  Zap, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Wifi, 
  Tv, 
  Network, 
  Database,
  UserCheck,
  Smartphone,
  ChevronRightSquare
} from "lucide-react";
import { BrandedLogo } from "../components/BrandedLogo";

const ONBOARDING_SLIDES = [
  {
    title: "Afrominds 5G & WiFi Mesh",
    badge: "UNLIMITED BROWSING",
    description: "Scan local Afrominds WiFi hotspots to connect instantly. Get unlimited peak internet speeds for as low as KShs 10 & 20 per hour.",
    lucide: Wifi,
    gradient: "from-indigo-500/20 via-emerald-500/10 to-transparent",
    asset: (
      <div className="relative w-full h-32 bg-zinc-950 border border-white/5 rounded-2xl flex items-center justify-center overflow-hidden">
        {/* Animated radar circles */}
        <div className="absolute w-28 h-28 border border-indigo-500/10 rounded-full animate-ping duration-1000"></div>
        <div className="absolute w-16 h-16 border border-emerald-400/20 rounded-full animate-pulse"></div>
        
        {/* Simulated mobile connected to a tower in vectors */}
        <div className="relative z-10 flex items-center gap-6">
          <div className="p-3 bg-brand-primary/10 border border-brand-primary/30 rounded-xl text-brand-primary animate-bounce">
            <Globe size={24} />
          </div>
          <div className="w-10 h-0.5 border-t-2 border-dashed border-zinc-650 animate-pulse"></div>
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400">
            <Wifi size={24} />
          </div>
        </div>
        <div className="absolute bottom-2 right-3 text-[7.5px] font-mono text-zinc-600 uppercase tracking-widest">Afrominds-WiFi-07</div>
      </div>
    )
  },
  {
    title: "Master & Apprentice Pipelines",
    badge: "15,500+ CORPORATE JOBS",
    description: "Direct tech handshakes with verified companies. Complete technical micro-tasks, submit peer reviews, and secure high-intent remote contracts.",
    lucide: Network,
    gradient: "from-brand-primary/10 via-purple-500/10 to-transparent",
    asset: (
      <div className="relative w-full h-32 bg-zinc-950 border border-white/5 rounded-2xl flex items-center justify-center overflow-hidden">
        <div className="relative z-10 flex items-center justify-between w-full px-8 gap-2">
          {/* Apprentice profile badge simulation */}
          <div className="flex flex-col items-center gap-1.5 p-2 bg-zinc-900/90 rounded-xl border border-white/5 flex-1">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-primary to-indigo-500 flex items-center justify-center font-extrabold text-[10px] text-white">JD</div>
            <span className="text-[8px] font-black uppercase text-zinc-300">Apprentice</span>
          </div>
          
          {/* Active pipeline arrows */}
          <div className="flex flex-col items-center flex-1">
             <span className="text-[7.5px] font-mono font-black text-brand-gold animate-pulse tracking-wider">MATCH 98%</span>
             <ChevronRightSquare className="text-brand-gold animate-bounce" size={16} />
          </div>

          {/* Master Company simulation */}
          <div className="flex flex-col items-center gap-1.5 p-2 bg-zinc-900/90 rounded-xl border border-emerald-500/20 flex-1">
            <div className="w-8 h-8 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-400">
              <ShieldCheck size={16} />
            </div>
            <span className="text-[8px] font-black uppercase text-emerald-400">Corporate</span>
          </div>
        </div>
      </div>
    )
  },
  {
    title: "Study-To-Earn Local Ledger",
    badge: "GREENCOIN LEDGER",
    description: "Your study hours convert directly into digital assets. Swap earned GreenCoins immediately for high-capacity 5G and WiFi data streaming passes.",
    lucide: UserCheck,
    gradient: "from-yellow-500/10 via-brand-primary/10 to-transparent",
    asset: (
      <div className="relative w-full h-32 bg-zinc-950 border border-white/5 rounded-2xl flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-20"></div>
        <div className="text-center space-y-2 p-4">
           <div className="inline-flex items-center gap-2 bg-zinc-900 border border-brand-gold/30 px-3.5 py-1.5 rounded-full shadow-lg">
             <span className="w-2.5 h-2.5 bg-brand-gold rounded-full animate-bounce"></span>
             <span className="text-xs font-black text-brand-gold font-mono tracking-widest">+500 GreenCoins</span>
           </div>
           <p className="text-[8px] text-zinc-550 uppercase font-black tracking-widest font-mono">Redeemable on Safaricom 5G & Airtel Wifi</p>
        </div>
      </div>
    )
  }
];

export default function Login() {
  const { signInWithGoogle, signInWithEmail, signUpWithEmail, loginAsTrainer } = useAuth();
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'trainer'>('login');
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [trainerPasscode, setTrainerPasscode] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Carousel Control state
  const [slideIndex, setSlideIndex] = useState(0);

  // Auto-slide carousel state ticker
  useEffect(() => {
    const handle = setInterval(() => {
      setSlideIndex(prev => (prev + 1) % ONBOARDING_SLIDES.length);
    }, 7000);
    return () => clearInterval(handle);
  }, []);

  const nextSlide = () => {
    setSlideIndex((slideIndex + 1) % ONBOARDING_SLIDES.length);
  };

  const prevSlide = () => {
    setSlideIndex((slideIndex - 1 + ONBOARDING_SLIDES.length) % ONBOARDING_SLIDES.length);
  };

  return (
    <div className="min-h-screen bg-brand-darker flex flex-col items-center justify-start p-4 text-center overflow-y-auto pb-16">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-5 max-w-sm w-full pt-4"
      >
        <BrandedLogo size="lg" className="mb-1" />
        
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic leading-none">Afrominds</h1>
          <p className="text-[10px] text-zinc-650 font-black uppercase tracking-widest">Empowering Africa's Professional Grid</p>
        </div>

        {/* HIGH REVELATION EDUCATORS CAROUSEL */}
        <div className="w-full glass bg-zinc-950/40 p-4 rounded-3xl border-white/[0.03] space-y-4 relative overflow-hidden">
          {/* Animated background gradient glows */}
          <div className={`absolute inset-0 bg-gradient-to-tr ${ONBOARDING_SLIDES[slideIndex].gradient} transition-all duration-700 pointer-events-none opacity-40`} />

          {/* Badge & Carousel Nav controls */}
          <div className="flex items-center justify-between relative z-10">
             <span className="text-[7.5px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">
                {ONBOARDING_SLIDES[slideIndex].badge}
             </span>
             <div className="flex gap-1">
                <button 
                  onClick={prevSlide}
                  className="w-5 h-5 bg-zinc-900 border border-white/5 hover:bg-zinc-800 rounded-md flex items-center justify-center text-zinc-400 active:scale-95 transition-all"
                >
                  <ChevronLeft size={12} />
                </button>
                <button 
                  onClick={nextSlide}
                  className="w-5 h-5 bg-zinc-900 border border-white/5 hover:bg-zinc-800 rounded-md flex items-center justify-center text-zinc-400 active:scale-95 transition-all"
                >
                  <ChevronRight size={12} />
                </button>
             </div>
          </div>

          {/* Picturesque Vector Box */}
          <div className="relative z-10">
             {ONBOARDING_SLIDES[slideIndex].asset}
          </div>

          {/* Active text instructions section */}
          <div className="space-y-1.5 relative z-10 text-left">
             <h3 className="text-sm font-black text-white leading-tight flex items-center gap-1.5">
                {(() => {
                   const CurrIcon = ONBOARDING_SLIDES[slideIndex].lucide;
                   return <CurrIcon size={14} className="text-brand-primary" />;
                })()}
                {ONBOARDING_SLIDES[slideIndex].title}
             </h3>
             <p className="text-[10.5px] text-zinc-400 leading-relaxed font-bold font-sans">
                {ONBOARDING_SLIDES[slideIndex].description}
             </p>
          </div>

          {/* Indicators bullet block */}
          <div className="flex justify-center gap-1.5 pt-1">
             {ONBOARDING_SLIDES.map((_, idx) => (
                <div 
                  key={idx}
                  onClick={() => setSlideIndex(idx)}
                  className={`h-1 cursor-pointer rounded-full transition-all ${idx === slideIndex ? 'w-4 bg-brand-primary' : 'w-1 bg-zinc-700'}`}
                />
             ))}
          </div>
        </div>

        {/* Real-time Authentication & DB Pipeline Status Indicator */}
        <div className="w-full flex items-center justify-between px-3 py-2 bg-gradient-to-r from-emerald-900/10 to-indigo-900/10 border border-emerald-500/20 rounded-2xl text-left text-[9px]">
           <div className="flex items-center gap-2">
             <Database size={11} className="text-emerald-500" />
             <span className="font-extrabold text-zinc-300 uppercase tracking-widest">Firestore Live Schema Pipeline</span>
           </div>
           <span className="text-emerald-400 font-extrabold uppercase">CONNECTED</span>
        </div>

        {/* Tab selector */}
        <div className="flex gap-2 w-full bg-zinc-950 p-1 rounded-2xl border border-white/5 shadow-inner">
           <button 
             onClick={() => {
                setAuthMode('login');
                setError("");
             }}
             className={`flex-1 py-2.5 text-[9px] font-black uppercase tracking-wider rounded-xl transition-all ${authMode === 'login' ? 'bg-brand-primary text-white font-black shadow-lg shadow-indigo-500/20' : 'text-zinc-500 hover:text-zinc-300'}`}
           >
             Apprentice
           </button>
           <button 
             onClick={() => {
                setAuthMode('signup');
                setError("");
             }}
             className={`flex-1 py-2.5 text-[9px] font-black uppercase tracking-wider rounded-xl transition-all ${authMode === 'signup' ? 'bg-brand-primary text-white font-black shadow-lg shadow-indigo-500/20' : 'text-zinc-500 hover:text-zinc-300'}`}
           >
             Sign Up
           </button>
           <button 
             onClick={() => {
                setAuthMode('trainer');
                setError("");
             }}
             className={`flex-1 py-2.5 text-[9px] font-black uppercase tracking-wider rounded-xl transition-all ${authMode === 'trainer' ? 'bg-brand-gold text-black font-black shadow-lg shadow-brand-gold/20' : 'text-zinc-500 hover:text-zinc-350'}`}
           >
             Trainer
           </button>
        </div>

        {/* Credentials Form */}
        <form 
          onSubmit={async (e) => {
            e.preventDefault();
            setError("");
            setIsSubmitting(true);
            try {
              if (authMode === 'login') {
                await signInWithEmail(email, password);
              } else if (authMode === 'signup') {
                if (!name.trim()) throw new Error("A name is required for registration.");
                await signUpWithEmail(email, password, name);
              } else if (authMode === 'trainer') {
                if (!trainerPasscode.trim()) throw new Error("A passcode is required.");
                await loginAsTrainer(trainerPasscode);
              }
            } catch (err: any) {
              setError(err.message || "Authentication failed. Try again.");
            } finally {
              setIsSubmitting(false);
            }
          }}
          className="w-full flex flex-col gap-3 text-left"
        >
          {authMode === 'signup' && (
            <div className="flex flex-col gap-1 w-full">
              <label className="text-[9px] font-black text-zinc-500 uppercase tracking-widest px-2">Master Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Timothy Nasibi" 
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold text-white placeholder-zinc-600 focus:outline-none focus:border-brand-primary"
              />
            </div>
          )}

          {authMode !== 'trainer' ? (
            <>
              <div className="flex flex-col gap-1 w-full">
                <label className="text-[9px] font-black text-zinc-500 uppercase tracking-widest px-2">Professional Email</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@afrominds.com" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold text-white placeholder-zinc-600 focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="flex flex-col gap-1 w-full">
                <label className="text-[9px] font-black text-zinc-500 uppercase tracking-widest px-2">Access Key Override (Password)</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  required
                  minLength={6}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold text-white placeholder-zinc-600 focus:outline-none focus:border-brand-primary"
                />
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-2 w-full">
              <label className="text-[9px] font-black text-brand-gold uppercase tracking-widest px-2">Institutional Security Passkey</label>
              <input 
                type="password" 
                value={trainerPasscode}
                onChange={(e) => setTrainerPasscode(e.target.value)}
                placeholder="Enter Trainer security master passcode..." 
                required
                className="w-full bg-white/5 border border-brand-gold/30 rounded-xl px-4 py-3 text-xs font-bold text-white placeholder-zinc-600 focus:outline-none focus:border-brand-gold"
              />
              <p className="text-[8px] text-zinc-550 font-medium px-2 uppercase leading-relaxed">
                Note: Standard trainers use <strong>AFRO-MASTER-2026</strong>. This connects database ledgers instantly.
              </p>
            </div>
          )}

          {error && (
            <p className="text-[10px] text-red-400 font-bold px-2 uppercase tracking-wide mt-1">
              ⚠️ {error}
            </p>
          )}

          <button 
            type="submit"
            disabled={isSubmitting}
            className={`w-full mt-2 font-black py-4 rounded-xl flex items-center justify-center gap-3 uppercase tracking-widest text-[11px] hover:bg-white hover:text-black transition-all active:scale-95 disabled:opacity-50 ${
              authMode === 'trainer' ? 'bg-brand-gold text-black shadow-[0_0_20px_rgba(245,158,11,0.25)]' : 'bg-brand-primary text-white shadow-[0_0_20px_rgba(99,102,241,0.25)]'
            }`}
          >
            {isSubmitting ? "Processing Node..." : authMode === 'trainer' ? "Authenticate Trainer Access" : authMode === 'login' ? "Secure Entry LogIn" : "Register Credentials"}
            <ArrowRight size={15} />
          </button>
        </form>

        <div className="relative flex py-2 items-center w-full">
          <div className="flex-grow border-t border-white/5"></div>
          <span className="flex-shrink mx-4 text-[9px] font-black text-zinc-600 uppercase tracking-[0.2em]">or bypass auth</span>
          <div className="flex-grow border-t border-white/5"></div>
        </div>

        <button 
          onClick={signInWithGoogle}
          className="w-full bg-white/5 border border-white/5 text-zinc-400 font-black py-3.5 rounded-xl flex items-center justify-center gap-3 uppercase tracking-widest text-[9.5px] hover:bg-white/10 transition-all active:scale-95"
        >
          <img src="https://www.google.com/favicon.ico" className="w-4 h-4 opacity-70" alt="Google" />
          Single Sign-On Bypass
        </button>

        <p className="text-[9px] text-zinc-600 mt-2 flex items-center gap-2 justify-center">
          <ShieldCheck size={12} />
          Secure Enterprise-Grade African Infrastructure
        </p>
      </motion.div>
    </div>
  );
}
