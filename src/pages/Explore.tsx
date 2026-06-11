import { useState } from "react";
import { Utensils, Heart, Globe, Search, Zap, Star, UserPlus, MessageCircle, BookOpen, Languages, PlusCircle, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { MOCK_FOOD_ITEMS, MOCK_LANGUAGES } from "../constants";

type HubTab = 'food' | 'dating' | 'languages';

export default function Explore() {
  const [activeTab, setActiveTab] = useState<HubTab>('food');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderedItem, setOrderedItem] = useState<{name: string, price: string} | null>(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [orderDetails, setOrderDetails] = useState({ date: '', time: '' });

  const handleOrderInitiate = (name: string, price: string) => {
    setOrderedItem({ name, price });
    setShowOrderModal(true);
  };

  const simulateFoodOrder = () => {
    if (!orderDetails.date || !orderDetails.time) {
      alert("Please select delivery date and time!");
      return;
    }
    
    setShowOrderModal(false);
    setIsProcessing(true);
    
    // Simulate MPesa prompt
    setTimeout(() => {
      setIsProcessing(false);
      alert(`Success! MPesa payment for ${orderedItem?.name} received. Your Greenplate delivery is scheduled for ${orderDetails.date} at ${orderDetails.time}. 🍲`);
      setOrderedItem(null);
    }, 3000);
  };

  return (
    <div className="flex flex-col min-h-screen relative">
      
      {/* Order Customization Modal */}
      <AnimatePresence>
        {showOrderModal && (
          <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-6">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass p-8 rounded-[32px] border-white/10 max-w-sm w-full shadow-2xl"
            >
              <h3 className="text-xl font-bold text-white mb-2 italic">Delivery Details</h3>
              <p className="text-xs text-zinc-500 mb-6 font-medium">Fine-tune your Afrominds Greenplate experience.</p>
              
              <div className="flex flex-col gap-4">
                 <div>
                    <label className="text-[10px] font-black text-brand-primary uppercase tracking-widest block mb-2">Preferred Date</label>
                    <input 
                      type="date" 
                      onChange={(e) => setOrderDetails(prev => ({ ...prev, date: e.target.value }))}
                      className="w-full bg-zinc-900 border border-white/5 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-brand-primary"
                    />
                 </div>
                 <div>
                    <label className="text-[10px] font-black text-brand-primary uppercase tracking-widest block mb-2">Delivery Time</label>
                    <input 
                      type="time" 
                      onChange={(e) => setOrderDetails(prev => ({ ...prev, time: e.target.value }))}
                      className="w-full bg-zinc-900 border border-white/5 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-brand-primary"
                    />
                 </div>
                 
                 <button 
                  onClick={simulateFoodOrder}
                  className="w-full mt-4 py-4 bg-emerald-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl shadow-emerald-500/20"
                 >
                   Confirm & Pay via MPesa
                 </button>
                 <button 
                  onClick={() => setShowOrderModal(false)}
                  className="w-full text-zinc-600 text-[10px] font-black uppercase"
                 >
                   Back to Menu
                 </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {isProcessing && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-6">
          <div className="glass p-8 rounded-3xl border-emerald-500/30 max-w-sm w-full shadow-2xl flex flex-col items-center gap-4">
             <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500 mb-2">
                <img src="https://upload.wikimedia.org/wikipedia/commons/1/15/M-PESA_LOGO-01.svg" className="h-8" alt="MPesa" />
             </div>
             <p className="text-sm font-bold text-white text-center">Processing MPesa for {orderedItem?.name}...</p>
             <p className="text-[10px] text-zinc-500 uppercase font-black animate-pulse">Waiting for PIN authorization</p>
          </div>
        </div>
      )}

      {/* Tab Switcher */}
      <div className="p-4 bg-brand-dark sticky top-0 z-10 border-b border-white/[0.03]">
        <div className="flex bg-zinc-900/50 p-1 rounded-xl border border-white/5">
          <button 
            onClick={() => setActiveTab('food')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === 'food' ? 'bg-brand-primary text-white shadow-lg shadow-indigo-500/20' : 'text-zinc-500'
            }`}
          >
            <Utensils size={14} /> Greenplate
          </button>
          <button 
            onClick={() => setActiveTab('dating')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === 'dating' ? 'bg-pink-500 text-white' : 'text-zinc-500'
            }`}
          >
            <Heart size={14} /> Dating
          </button>
          <button 
            onClick={() => setActiveTab('languages')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === 'languages' ? 'bg-blue-500 text-white' : 'text-zinc-500'
            }`}
          >
            <Globe size={14} /> Languages
          </button>
        </div>
      </div>

      <div className="flex-1 p-4 pb-24">
        <AnimatePresence mode="wait">
          {activeTab === 'food' && (
            <motion.div 
              key="food"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col gap-2">
                <h2 className="text-xl font-bold text-white tracking-tight">Greenplate Delivery</h2>
                <p className="text-xs text-zinc-500">Order nutritious meals prepared by our event training programs.</p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {MOCK_FOOD_ITEMS.map((item) => (
                  <div key={item.id} className="glass p-4 rounded-2xl flex gap-4 border-white/5">
                    <img src={item.image} className="w-24 h-24 rounded-xl object-cover shadow-lg border border-white/5" alt={item.name} />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-white text-sm italic">{item.name}</h4>
                        <p className="text-[10px] text-zinc-500 mt-1 line-clamp-2 leading-relaxed">{item.description}</p>
                      </div>
                      <div className="flex flex-col gap-2 mt-2">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-brand-gold/10 rounded border border-brand-gold/20">
                            <Zap size={10} className="text-brand-gold fill-brand-gold" />
                            <span className="text-[11px] font-black text-brand-gold">{item.priceGC} GC</span>
                          </div>
                          <span className="text-[10px] font-bold text-zinc-500">|</span>
                          <span className="text-[11px] font-black text-white">{item.priceKES} KES</span>
                        </div>
                        <button 
                          onClick={() => handleOrderInitiate(item.name, `${item.priceKES} KES`)}
                          className="w-full bg-brand-primary text-white py-2 rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-indigo-500/10 text-[10px] font-black uppercase"
                        >
                          <ShoppingBag size={14} /> Checkout
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'dating' && (
            <motion.div 
              key="dating"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col gap-6"
            >
              <div className="glass p-8 rounded-3xl bg-gradient-to-br from-pink-500/20 to-brand-darker border-pink-500/20 relative overflow-hidden text-center">
                <Heart className="mx-auto text-pink-500 mb-4 animate-pulse" size={48} />
                <h2 className="text-2xl font-bold text-white mb-2 italic">Afrominds Dating</h2>
                <p className="text-xs text-zinc-400 mb-6 mx-auto max-w-[200px]">Connect with fellow professionals and masters on a deeper level.</p>
                <button className="bg-pink-500 text-white font-black text-[10px] uppercase tracking-widest py-4 px-8 rounded-xl shadow-xl shadow-pink-500/20 active:scale-95 transition-all">
                  Create Dating Profile
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                 {[
                   { name: "Zara", age: 24, role: "UI/UX Master", img: "https://images.unsplash.com/photo-1531123897727-8f129e16f99c?q=80&w=300&h=400&fit=crop" },
                   { name: "Malik", age: 28, role: "Cloud Architect", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&h=400&fit=crop" },
                   { name: "Nia", age: 26, role: "Data Scientist", img: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?q=80&w=300&h=400&fit=crop" },
                   { name: "Kofi", age: 30, role: "Business Lead", img: "https://images.unsplash.com/photo-1521119989659-a83eee4882ef?q=80&w=300&h=400&fit=crop" }
                 ].map((profile, i) => (
                   <div key={i} className="aspect-[3/4] rounded-2xl overflow-hidden relative group border border-white/5">
                     <img src={profile.img} className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-500" alt={profile.name} />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                     <div className="absolute bottom-3 left-3 text-left">
                       <h4 className="text-xs font-bold text-white">{profile.name}, {profile.age}</h4>
                       <p className="text-[8px] font-black text-pink-400 uppercase tracking-widest">{profile.role}</p>
                     </div>
                   </div>
                 ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'languages' && (
            <motion.div 
              key="languages"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col gap-2">
                <h2 className="text-xl font-bold text-white tracking-tight">Language Exchange</h2>
                <p className="text-xs text-zinc-500">Master African languages to communicate effectively across the continent.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {MOCK_LANGUAGES.map((lang) => (
                  <div key={lang.id} className="glass p-5 rounded-2xl border-white/5 flex flex-col items-center text-center gap-3">
                    <div className="text-4xl">{lang.flag}</div>
                    <div>
                      <h4 className="font-bold text-white text-base italic">{lang.name}</h4>
                      <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mt-1">{lang.students.toLocaleString()} Students</p>
                    </div>
                    <button 
                      onClick={() => lang.price === "Free" 
                        ? alert(`Starting Free ${lang.name} course with AI Pronunciation Mastery...`)
                        : handleOrderInitiate(lang.name, lang.price || "500 KES")
                      }
                      className="w-full bg-brand-primary text-white font-black text-[9px] uppercase tracking-widest py-2.5 rounded-lg shadow-lg shadow-indigo-500/20 active:scale-95 transition-all"
                    >
                      {lang.price === "Free" ? "Start Learning" : `Enroll: ${lang.price || "500 KES"}`}
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
