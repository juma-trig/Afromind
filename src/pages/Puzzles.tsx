import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Zap, Target, HelpCircle, Wallet, Lock } from 'lucide-react';
import { MOCK_STUDENT_RANKING } from '../constants';
import { getApiUrl } from '../utils/api';

const PUZZLES = [
  {
    id: 1,
    title: "Mandarin Tones",
    category: "Language (Mandarin)",
    difficulty: "Novice",
    reward: 100,
    characterReward: { dim: 'discipline', val: 5 },
    cost: 10,
    question: "What does the third tone (v-shaped) usually imply in Pinyin?",
    options: ["Flat high pitch", "Rising pitch", "Falling and then rising pitch", "Quick falling pitch"],
    correct: 2,
    details: "Mastering tones is the foundation of spoken Mandarin."
  },
  {
    id: 2,
    title: "French Connectivity",
    category: "Language (French)",
    difficulty: "Apprentice",
    reward: 120,
    characterReward: { dim: 'creativity', val: 4 },
    cost: 15,
    question: "How do you say 'I am building the future' in French?",
    options: ["Je construis l'avenir", "Je suis futur", "J'ai l'avenir", "Je vais demain"],
    correct: 0,
    details: "French is the language of diplomacy and African tech corridors."
  },
  {
    id: 3,
    title: "Pattern Recognition",
    category: "Logic (Patterns)",
    difficulty: "Journeyman",
    reward: 250,
    characterReward: { dim: 'grit', val: 8 },
    cost: 40,
    question: "Complete the sequence: 2, 6, 12, 20, 30, ?",
    options: ["36", "40", "42", "45"],
    correct: 2,
    details: "Logical deduction is key to architectural systems."
  },
  {
    id: 4,
    title: "The Silent Connector",
    category: "Riddle",
    difficulty: "Expert",
    reward: 500,
    characterReward: { dim: 'discipline', val: 15 },
    cost: 100,
    question: "I have keys but no locks. I have a space but no rooms. You can enter, but never leave. I am the lifeline of the Afrominds workstation. What am I?",
    options: ["The Cloud", "A Keyboard", "The Internet", "A Digital Wallet"],
    correct: 1,
    details: "Thinking outside the grid is required for senior mastery."
  },
  {
    id: 5,
    title: "Portuguese Business",
    category: "Language (Portuguese)",
    difficulty: "Novice",
    reward: 80,
    characterReward: { dim: 'financial', val: 3 },
    cost: 10,
    question: "In Luanda, how do you politely say 'Success is a journey'?",
    options: ["O sucesso é uma viagem", "Sucesso é bom", "Vou ganhar", "Fizemos tudo"],
    correct: 0,
    details: "Angola's market requires cultural and linguistic precision."
  },
  {
    id: 6,
    title: "Cyber: Phishing Signal",
    category: "Cyber Security",
    difficulty: "Apprentice",
    reward: 140,
    characterReward: { dim: 'discipline', val: 7 },
    cost: 25,
    question: "A user receives an email from 'safaricom.support@gmail.com' asking for their M-Pesa PIN. What is the immediate red flag?",
    options: ["The domain name", "The urgency", "The request for PIN", "All of the above"],
    correct: 3,
    details: "Social engineering is the #1 vector for financial breaches."
  },
  {
    id: 7,
    title: "Marketing: SEO Depth",
    category: "Digital Marketing",
    difficulty: "Journeyman",
    reward: 200,
    characterReward: { dim: 'creativity', val: 9 },
    cost: 35,
    question: "What does 'Backlinking' primarily improve in a digital strategy?",
    options: ["Social following", "Domain Authority", "Page load speed", "Logo visibility"],
    correct: 1,
    details: "Digital visibility is built on verified authority."
  },
  {
    id: 8,
    title: "Electrical: Ohm's Law",
    category: "Electrical Engineering",
    difficulty: "Apprentice",
    reward: 160,
    characterReward: { dim: 'hardwork', val: 8 },
    cost: 20,
    question: "If Voltage (V) is 12V and Resistance (R) is 4 Ohms, what is the Current (I)?",
    options: ["3 Amps", "8 Amps", "16 Amps", "48 Amps"],
    correct: 0,
    details: "Grounding in physics is essential for Luanda grid projects."
  },
  {
    id: 9,
    title: "Eng: Truss Stress",
    category: "Engineering",
    difficulty: "Master",
    reward: 400,
    characterReward: { dim: 'grit', val: 15 },
    cost: 80,
    question: "In a simple bridge truss, which members are typically under compression?",
    options: ["Bottom cord", "Top cord", "The supports", "None of them"],
    correct: 1,
    details: "Structural integrity defines the lifespan of corporate centers."
  },
  {
    id: 10,
    title: "Digital: CTR Metric",
    category: "Digital Marketing",
    difficulty: "Novice",
    reward: 90,
    characterReward: { dim: 'financial', val: 5 },
    cost: 15,
    question: "CTR stands for Click-Through Rate. How is it calculated?",
    options: ["Clicks / Views * 100", "Views / Clicks", "Clicks + Sales", "Total Spend / Clicks"],
    correct: 0,
    details: "Efficiency in spend is the core of financial mastery."
  },
  {
    id: 11,
    title: "Cyber: RSA Encryption",
    category: "Cyber Security",
    difficulty: "Master",
    reward: 600,
    characterReward: { dim: 'discipline', val: 20 },
    cost: 150,
    question: "RSA encryption is primarily based on what mathematical difficulty?",
    options: ["Factoring Prime Numbers", "The Traveling Salesman Problem", "Quantum Entanglement", "Pixel Sorting"],
    correct: 0,
    details: "Cryptography is the armor of the digital age."
  },
  {
    id: 12,
    title: "Electrical: AC vs DC",
    category: "Electrical Engineering",
    difficulty: "Journeyman",
    reward: 300,
    characterReward: { dim: 'grit', val: 12 },
    cost: 60,
    question: "Why is Alternating Current (AC) preferred for long-distance transmission?",
    options: ["Higher safety", "Easier to step up/down voltage", "Less expensive wire", "Better colors"],
    correct: 1,
    details: "Grid scale distribution requires AC's flexibility."
  },
  {
    id: 13,
    title: "Eng: CAD Orthographic",
    category: "Engineering",
    difficulty: "Apprentice",
    reward: 180,
    characterReward: { dim: 'creativity', val: 10 },
    cost: 30,
    question: "In standard 1st angle projection, where is the 'Top View' placed relative to the 'Front View'?",
    options: ["Above", "Below", "Right", "Left"],
    correct: 1,
    details: "Precision in visualization prevents construction debt."
  },
  {
    id: 14,
    title: "Cyber: Zero Trust",
    category: "Cyber Security",
    difficulty: "Expert",
    reward: 550,
    characterReward: { dim: 'hardwork', val: 18 },
    cost: 110,
    question: "What is the core philosophy of 'Zero Trust' architecture?",
    options: ["Never trust, always verify", "Ignore external firewalls", "Trust users inside the HQ", "Encrypt only passwords"],
    correct: 0,
    details: "Identity is the new perimeter in the decentralized office."
  },
  {
    id: 15,
    title: "Marketing: Influencer ROI",
    category: "Digital Marketing",
    difficulty: "Apprentice",
    reward: 150,
    characterReward: { dim: 'financial', val: 7 },
    cost: 25,
    question: "When measuring influencer effectiveness, what matters more than follower count?",
    options: ["Profile color", "Engagement Rate", "Bio link length", "Last name"],
    correct: 1,
    details: "Authenticity breeds conversion in the social marketplace."
  },
  {
    id: 16,
    title: "Electrical: Circuit Breakers",
    category: "Electrical Engineering",
    difficulty: "Novice",
    reward: 100,
    characterReward: { dim: 'discipline', val: 5 },
    cost: 15,
    question: "What is the primary function of a circuit breaker?",
    options: ["Increase voltage", "Store power", "Interrupt excessive current", "Cool the wires"],
    correct: 2,
    details: "Safety mechanisms are the first lesson of the practice center."
  },
  {
    id: 17,
    title: "Eng: Material Fatigue",
    category: "Engineering",
    difficulty: "Expert",
    reward: 450,
    characterReward: { dim: 'grit', val: 14 },
    cost: 90,
    question: "Material fatigue is failure caused by:",
    options: ["One large load", "Cold temperatures", "Repeated cyclic loading", "Rusting only"],
    correct: 2,
    details: "Long-term infrastructure requires stress testing cycles."
  },
  {
    id: 18,
    title: "Spanish: Professional",
    category: "Language (Spanish)",
    difficulty: "Expert",
    reward: 350,
    characterReward: { dim: 'discipline', val: 10 },
    cost: 70,
    question: "Which word means 'Sustainability' in a corporate Spanish report?",
    options: ["Sostenibilidad", "Dinero", "Rapidez", "Mañana"],
    correct: 0,
    details: "Global ESG reports require precise terminology."
  },
  {
    id: 19,
    title: "Cyber: DDoS Attack",
    category: "Cyber Security",
    difficulty: "Journeyman",
    reward: 280,
    characterReward: { dim: 'grit', val: 10 },
    cost: 55,
    question: "DDoS stands for Distributed _______ of Service.",
    options: ["Denial", "Data", "Digital", "Domain"],
    correct: 0,
    details: "Availability is one of the three pillars of the CIA triad."
  },
  {
    id: 20,
    title: "Electrical: Transformer Ratio",
    category: "Electrical Engineering",
    difficulty: "Expert",
    reward: 500,
    characterReward: { dim: 'financial', val: 15 },
    cost: 100,
    question: "A step-down transformer has 1000 turns on primary and 50 turns on secondary. What is the ratio?",
    options: ["20:1", "1:20", "50:1", "10:1"],
    correct: 0,
    details: "Power management is a game of ratios."
  },
  {
    id: 21,
    title: "Cyber: Logic Bomb",
    category: "Cyber Security",
    difficulty: "Expert",
    reward: 550,
    characterReward: { dim: 'discipline', val: 18 },
    cost: 110,
    question: "A malicious code segment inserted into a program that lies dormant until triggered is a:",
    options: ["Logic Bomb", "Trojan Horse", "Worm", "Rootkit"],
    correct: 0,
    details: "Dormant code is a high-risk security threat in legacy banking systems."
  },
  {
    id: 22,
    title: "Marketing: Viral Loop",
    category: "Digital Marketing",
    difficulty: "Journeyman",
    reward: 220,
    characterReward: { dim: 'creativity', val: 12 },
    cost: 40,
    question: "What is the primary mechanism of a 'Viral Loop' in user growth?",
    options: ["Paid ads", "User referrals", "Search SEO", "Billboard signs"],
    correct: 1,
    details: "Exponential growth requires automated invitation engines."
  },
  {
    id: 23,
    title: "Elec: Solar Yield",
    category: "Electrical Engineering",
    difficulty: "Apprentice",
    reward: 170,
    characterReward: { dim: 'hardwork', val: 9 },
    cost: 25,
    question: "Which factor most affects the efficiency of a photovoltaic panel?",
    options: ["Angle of incidence", "Wind speed", "Panel color", "Nearby wire length"],
    correct: 0,
    details: "Optimizing the tilt is basic practice in Luanda's sun-rich corridor."
  },
  {
    id: 24,
    title: "Eng: Hydraulic Press",
    category: "Engineering",
    difficulty: "Master",
    reward: 450,
    characterReward: { dim: 'grit', val: 20 },
    cost: 95,
    question: "Pascal's principle states that pressure applied to a fluid is transmitted:",
    options: ["Only down", "Only in the direction of force", "Undiminished in all directions", "Only to the walls"],
    correct: 2,
    details: "Fluid power is the muscle of industrial corporate machines."
  },
  {
    id: 25,
    title: "Lang: Zulu Greeting",
    category: "Language (Zulu)",
    difficulty: "Novice",
    reward: 80,
    characterReward: { dim: 'discipline', val: 5 },
    cost: 10,
    question: "How do you say 'Hello' (plural) in IsiZulu?",
    options: ["Sawubona", "Sanibonani", "Ngiyabonga", "Hamba kahle"],
    correct: 1,
    details: "Cultural inclusivity is a core pillar of the Afrominds network."
  },
  {
    id: 26,
    title: "Cyber: Brute Force",
    category: "Cyber Security",
    difficulty: "Apprentice",
    reward: 130,
    characterReward: { dim: 'discipline', val: 8 },
    cost: 20,
    question: "A 'Brute Force' attack targets what mainly?",
    options: ["Passwords", "Hard drives", "Monitors", "Cables"],
    correct: 0,
    details: "Length and complexity are the only real defenses against automated cracking."
  },
  {
    id: 27,
    title: "Marketing: CAC Ratio",
    category: "Digital Marketing",
    difficulty: "Expert",
    reward: 500,
    characterReward: { dim: 'financial', val: 15 },
    cost: 100,
    question: "If CAC (Customer Acquisition Cost) is higher than LTV (Lifetime Value), the business is:",
    options: ["Profitable", "Scaling", "Unsustainable", "Stable"],
    correct: 2,
    details: "LTV > CAC is the golden rule of scalable master-ventures."
  },
  {
    id: 28,
    title: "Eng: Wind Loading",
    category: "Engineering",
    difficulty: "Journeyman",
    reward: 320,
    characterReward: { dim: 'grit', val: 11 },
    cost: 65,
    question: "High-rise structures must be designed to withstand 'Vortex Shedding' caused by:",
    options: ["Gravity", "Wind", "Seismic waves", "Heat expansion"],
    correct: 1,
    details: "Aerodynamics in architecture prevents structural oscillations."
  },
  {
    id: 29,
    title: "Elec: Battery Chemistry",
    category: "Electrical Engineering",
    difficulty: "Master",
    reward: 580,
    characterReward: { dim: 'hardwork', val: 22 },
    cost: 140,
    question: "Common high-density batteries in EVs use which element for the cathode?",
    options: ["Iron", "Lead", "Lithium", "Copper"],
    correct: 2,
    details: "Lithium-ion is the spine of the global energy transition."
  },
  {
    id: 30,
    title: "Lang: Swahili Business",
    category: "Language (Swahili)",
    difficulty: "Apprentice",
    reward: 140,
    characterReward: { dim: 'financial', val: 9 },
    cost: 25,
    question: "'Biashara' means what in East African commerce?",
    options: ["Friendship", "Business/Trade", "Journey", "Marketplace"],
    correct: 1,
    details: "Swahili is the lingua franca of the Silicon Savannah."
  },
  {
    id: 31,
    title: "Cyber: SQL Injection",
    category: "Cyber Security",
    difficulty: "Journeyman",
    reward: 280,
    characterReward: { dim: 'discipline', val: 11 },
    cost: 50,
    question: "Sanitizing user input is the primary defense against:",
    options: ["DDoS", "SQL Injection", "RAM shortage", "Blue screen"],
    correct: 1,
    details: "Trusting user input blindly is the origin of the world's largest leaks."
  }
];

export default function Puzzles() {
  const [selectedPuzzle, setSelectedPuzzle] = useState<typeof PUZZLES[0] | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'success' | 'fail' | null>(null);
  const [coins, setCoins] = useState(1200);
  const [isAnswered, setIsAnswered] = useState(false);
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...new Set(PUZZLES.map(p => p.category))];
  const filteredPuzzles = filter === 'All' ? PUZZLES : PUZZLES.filter(p => p.category === filter);

  const handleSubmit = () => {
    if (selectedOption === null || !selectedPuzzle) return;
    
    setIsAnswered(true);
    if (selectedOption === selectedPuzzle.correct) {
      setFeedback('success');
      setCoins(prev => prev + selectedPuzzle.reward);
      
      // Dispatch puzzle proficiency progression to fullstack engine
      fetch(getApiUrl("/api/benchmarks/puzzle-solve"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: "u0", puzzleId: selectedPuzzle.id })
      }).catch(err => console.warn("Puzzle proficiency sync offline fallback:", err));
    } else {
      setFeedback('fail');
      setCoins(prev => Math.max(0, prev - selectedPuzzle.cost));
    }

    setTimeout(() => {
      setFeedback(null);
      setSelectedOption(null);
      setIsAnswered(false);
      setSelectedPuzzle(null);
    }, 3000);
  };

  return (
    <div className="flex flex-col gap-6 p-4 pb-32">
      {/* Header Info */}
      <div className="flex items-center justify-between glass p-6 rounded-[32px] border-brand-gold/20 bg-gradient-to-br from-zinc-900 via-zinc-900 to-brand-gold/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-primary rounded-2xl flex items-center justify-center text-white shadow-lg">
             <Brain size={20} />
          </div>
          <div>
             <h2 className="text-sm font-black text-white uppercase tracking-[0.2em]">Mastery Vault</h2>
             <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest leading-none">Global Discovery Lab</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-brand-gold/10 px-4 py-2 rounded-2xl border border-brand-gold/30 shadow-xl shadow-brand-gold/5">
          <Zap size={14} className="text-brand-gold fill-brand-gold" />
          <span className="text-xs font-black text-brand-gold tracking-tighter">{coins.toLocaleString()} GC</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!selectedPuzzle ? (
          <motion.div 
            key="list"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col gap-6"
          >
            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-4 px-4">
               {categories.map(cat => (
                 <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest whitespace-nowrap transition-all border ${
                    filter === cat 
                    ? 'bg-brand-primary text-white border-brand-primary shadow-lg shadow-indigo-500/20' 
                    : 'bg-zinc-900 text-zinc-500 border-white/5 hover:border-white/10'
                  }`}
                 >
                   {cat}
                 </button>
               ))}
            </div>

            {/* Puzzles Grid/List */}
            <div className="grid gap-4">
              {filteredPuzzles.map((puzzle) => (
                <motion.div 
                  key={puzzle.id}
                  onClick={() => setSelectedPuzzle(puzzle)}
                  className="glass p-5 rounded-[28px] border-white/[0.03] flex items-center justify-between group cursor-pointer hover:bg-white/[0.02] active:scale-[0.98] transition-all"
                  whileHover={{ x: 4 }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center text-zinc-500 group-hover:text-brand-primary border border-white/5 group-hover:border-brand-primary/20 transition-colors">
                       <Zap size={20} />
                    </div>
                    <div>
                       <h3 className="text-sm font-bold text-white tracking-tight leading-none mb-1">{puzzle.title}</h3>
                       <div className="flex items-center gap-2">
                          <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">{puzzle.category}</span>
                          <span className="w-1 h-1 bg-zinc-700 rounded-full"></span>
                          <span className="text-[8px] font-bold text-brand-gold uppercase">{puzzle.difficulty}</span>
                       </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                     <span className="text-xs font-black text-white italic">+{puzzle.reward} GC</span>
                     <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">Fee: {puzzle.cost} GC</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="detail"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="glass p-8 rounded-[40px] border-white/5 flex flex-col gap-6 shadow-2xl relative overflow-hidden"
          >
            {/* Background Accent */}
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-brand-primary/10 rounded-full blur-3xl"></div>
            
            <button 
              onClick={() => setSelectedPuzzle(null)}
              className="absolute top-6 left-6 text-zinc-600 text-[9px] font-black uppercase tracking-widest flex items-center gap-2 hover:text-white"
            >
              <HelpCircle size={12} /> Back to Vault
            </button>

            <div className="mt-8">
               <div className="bg-brand-primary/10 px-4 py-1.5 rounded-full border border-brand-primary/20 w-fit mb-6">
                  <span className="text-[9px] font-black text-brand-primary uppercase tracking-widest">{selectedPuzzle.category} Master Challenge</span>
               </div>
               
               <h2 className="text-2xl font-bold text-white leading-tight italic mb-2">
                 "{selectedPuzzle.question}"
               </h2>
               <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-[0.1em]">{selectedPuzzle.details}</p>
            </div>

            <div className="grid gap-3">
              {selectedPuzzle.options.map((option, i) => (
                <button
                  key={i}
                  disabled={isAnswered}
                  onClick={() => setSelectedOption(i)}
                  className={`p-6 rounded-[24px] text-left text-sm font-bold transition-all border ${
                    selectedOption === i 
                    ? isAnswered 
                      ? feedback === 'success' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-red-500/20 border-red-500 text-red-400'
                      : 'bg-brand-primary text-white border-brand-primary shadow-2xl shadow-indigo-500/30 font-black' 
                    : isAnswered && i === selectedPuzzle.correct
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                      : 'bg-white/5 text-zinc-400 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-3">
                       <span className="w-6 h-6 rounded-lg bg-black/50 flex items-center justify-center text-[10px] font-black text-zinc-500">{String.fromCharCode(65 + i)}</span>
                       {option}
                    </span>
                    {isAnswered && i === selectedPuzzle.correct && <Zap size={14} className="text-emerald-400 fill-emerald-400" />}
                  </div>
                </button>
              ))}
            </div>

            {!isAnswered ? (
              <button 
                disabled={selectedOption === null}
                onClick={handleSubmit}
                className="w-full py-5 bg-white text-black font-black uppercase tracking-[0.2em] text-xs rounded-[24px] mt-4 disabled:opacity-50 active:scale-95 transition-all shadow-xl shadow-white/5"
              >
                Launch Solution
              </button>
            ) : (
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className={`p-8 rounded-[32px] text-center flex flex-col items-center gap-4 ${
                  feedback === 'success' ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border border-red-500/20 text-red-400'
                }`}
              >
                 <div className="w-16 h-16 bg-current opacity-10 rounded-full flex items-center justify-center">
                    {feedback === 'success' ? <Target size={32} /> : <Brain size={32} />}
                 </div>
                 <div>
                    <h4 className="font-black uppercase text-sm tracking-widest">{feedback === 'success' ? 'Authentication Success' : 'Anomaly Detected'}</h4>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mt-1">
                      {feedback === 'success' ? `+${selectedPuzzle.reward} GC Deposited` : `-${selectedPuzzle.cost} GC Overdraw`}
                    </p>
                 </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistence Stats */}
      <div className="grid grid-cols-2 gap-4 mt-4">
         <div className="glass p-5 rounded-[28px] border-white/5 flex flex-col items-center text-center">
            <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1">Grit Index</span>
            <span className="text-xl font-black text-white italic">78%</span>
            <div className="w-full h-1 bg-zinc-900 rounded-full mt-3 overflow-hidden">
               <div className="w-[78%] h-full bg-brand-primary"></div>
            </div>
         </div>
         <div className="glass p-5 rounded-[28px] border-white/5 flex flex-col items-center text-center">
            <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-1">Solved</span>
            <span className="text-xl font-black text-white italic">14/50</span>
            <div className="w-full h-1 bg-zinc-900 rounded-full mt-3 overflow-hidden">
               <div className="w-[28%] h-full bg-brand-gold"></div>
            </div>
         </div>
      </div>
    </div>
  );
}

