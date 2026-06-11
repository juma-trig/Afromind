import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, MessageCircle, Send, Plus, CheckCircle, Flame, Sparkles, X, Share2, CornerUpRight, Eye } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { getSavedReels, saveReels, Reel } from "../services/db";

// Simulated dynamic remarks corresponding to topics
const SIMULATED_CROWD_REMARKS = [
  "Wow, this is the sovereign technical excellence we need! 🚀",
  "Absolutely incredible work, keep building the continent!",
  "Is this on the Luanda Corridor node? I am nearby!",
  "Great tips on improving the Grit score, Kofi!",
  "Fascinated by the telemetry system of the Safaricom infrastructure.",
  "Which TVET is sponsoring this study? So clean!",
  "We are indeed the future. Digital sovereignty is the path. 🛡️"
];

const RANDOM_NIGERIAN_GHANAIAN_KENYAN_NAMES = [
  "Timothy Nasibi", "Musa Keita", "Ezenwa Okafor", "Kwame Boadu", 
  "Amani Kiprop", "Zola Ndlovu", "Lulu Mwakideu", "Fadekemi Alao"
];

export default function Reels() {
  const { user } = useAuth();
  const [reels, setReels] = useState<Reel[]>([]);
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const [showCommentsDrawer, setShowCommentsDrawer] = useState(false);
  const [newCommentText, setNewCommentText] = useState("");
  const [likedList, setLikedList] = useState<string[]>([]);
  const [sparkleActive, setSparkleActive] = useState<string | null>(null);

  useEffect(() => {
    setReels(getSavedReels());
  }, []);

  const currentReel = reels[activeReelIndex];

  const handleLike = (reelId: string) => {
    if (likedList.includes(reelId)) {
      setLikedList(likedList.filter(id => id !== reelId));
      const updated = reels.map(r => r.id === reelId ? { ...r, likes: r.likes - 1 } : r);
      setReels(updated);
      saveReels(updated);
    } else {
      setLikedList([...likedList, reelId]);
      const updated = reels.map(r => r.id === reelId ? { ...r, likes: r.likes + 1 } : r);
      setReels(updated);
      saveReels(updated);
      
      // Briefly trigger fun micro-animation
      setSparkleActive(reelId);
      setTimeout(() => setSparkleActive(null), 1000);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentReel || !newCommentText.trim()) return;

    const newComment = {
      id: "rc-user-" + Math.random().toString(36).substring(2, 9),
      user: user?.displayName || "Afrominds Master Apprentice",
      avatar: user?.photoURL || "https://api.dicebear.com/7.x/avataaars/svg?seed=Timothy",
      text: newCommentText,
      time: "Just now",
      likes: 0
    };

    const updatedReels = reels.map(r => {
      if (r.id === currentReel.id) {
        return {
          ...r,
          comments: [newComment, ...r.comments]
        };
      }
      return r;
    });

    setReels(updatedReels);
    saveReels(updatedReels);
    setNewCommentText("");

    // Simulate passive crowd reaction after 1.5 seconds to feel highly active!
    setTimeout(() => {
      const randomRemark = SIMULATED_CROWD_REMARKS[Math.floor(Math.random() * SIMULATED_CROWD_REMARKS.length)];
      const randomName = RANDOM_NIGERIAN_GHANAIAN_KENYAN_NAMES[Math.floor(Math.random() * RANDOM_NIGERIAN_GHANAIAN_KENYAN_NAMES.length)];
      
      const machineComment = {
        id: "rc-machine-" + Math.random().toString(36).substring(2, 9),
        user: randomName,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${randomName}`,
        text: randomRemark,
        time: "1s ago",
        likes: Math.floor(Math.random() * 5)
      };

      setReels(prevReels => {
        const withMachine = prevReels.map(r => {
          if (r.id === currentReel.id) {
            return {
              ...r,
              comments: [machineComment, ...r.comments]
            };
          }
          return r;
        });
        saveReels(withMachine);
        return withMachine;
      });
    }, 1500);
  };

  if (reels.length === 0 || !currentReel) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-zinc-500">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-brand-primary"></div>
        <p className="text-xs uppercase font-black tracking-widest mt-4">Initializing Reels Node...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-4 pb-32">
      {/* Page Title info */}
      <div className="flex items-center justify-between mb-2">
         <div className="flex items-center gap-2">
            <Flame className="text-brand-gold fill-brand-gold" size={18} />
            <h2 className="text-lg font-black text-white italic tracking-tight uppercase">Afrominds Reels</h2>
         </div>
         <span className="text-[8px] bg-brand-primary/10 text-brand-primary border border-brand-primary/20 px-2.5 py-1 rounded-full uppercase tracking-widest font-black flex items-center gap-1">
            <Sparkles size={10} />
            Simulated AI Feeds
         </span>
      </div>

      {/* Vertical Reel Viewer Structure */}
      <div className="relative w-full h-[520px] rounded-[36px] bg-black overflow-hidden border border-white/5 shadow-2xl flex flex-col">
        {/* Background Visual representation of vertical story */}
        <div className="absolute inset-0">
          <img 
            src={currentReel.videoThumb || "https://images.unsplash.com/photo-1558444458-5cc098c683b0?auto=format&fit=crop&q=80&w=800"} 
            className="w-full h-full object-cover opacity-80" 
            alt="reel visual" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60" />
        </div>

        {/* Top bar indicators inside the reel */}
        <div className="absolute top-4 left-6 right-6 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
             <img src={currentReel.avatar} className="w-8 h-8 rounded-full border-2 border-brand-primary" alt="avatar" />
             <div className="flex flex-col">
                <span className="text-[10px] font-black text-white uppercase tracking-wider">{currentReel.creator}</span>
                <span className="text-[8px] text-zinc-400 font-bold">Verified Master</span>
             </div>
          </div>
          <div className="flex gap-2.5">
             <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md border border-white/5 px-2.5 py-1 rounded-full text-[9px] text-zinc-300 font-bold">
               <Eye size={12} className="text-brand-secondary" />
               <span>{(currentReel.views + (likedList.includes(currentReel.id) ? 1 : 0)).toLocaleString()}</span>
             </div>
          </div>
        </div>

        {/* Sparkle/Flame Reaction Overlay Micro-Anims */}
        <AnimatePresence>
          {sparkleActive === currentReel.id && (
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1.5, opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
            >
              <div className="bg-brand-primary/10 backdrop-blur-sm p-6 rounded-full border border-brand-primary/20">
                <Heart size={80} fill="#6366f1" className="text-brand-primary" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Left Side Navigation or Swipe Toggles */}
        <div className="absolute top-1/2 left-4 -translate-y-1/2 flex flex-col gap-2 z-10">
          <button 
            onClick={() => setActiveReelIndex((prev) => Math.max(0, prev - 1))}
            disabled={activeReelIndex === 0}
            className={`w-9 h-9 rounded-xl flex items-center justify-center border border-white/10 ${activeReelIndex === 0 ? 'bg-white/5 text-zinc-700' : 'bg-black/50 hover:bg-black/70 text-white'}`}
          >
            ▲
          </button>
          <button 
            onClick={() => setActiveReelIndex((prev) => Math.min(reels.length - 1, prev + 1))}
            disabled={activeReelIndex === reels.length - 1}
            className={`w-9 h-9 rounded-xl flex items-center justify-center border border-white/10 ${activeReelIndex === reels.length - 1 ? 'bg-white/5 text-zinc-700' : 'bg-black/50 hover:bg-black/70 text-white'}`}
          >
            ▼
          </button>
        </div>

        {/* Right Action floating panel */}
        <div className="absolute right-6 bottom-24 flex flex-col gap-6 items-center z-10">
           {/* Like button */}
           <div className="flex flex-col items-center gap-1">
              <motion.button 
                whileTap={{ scale: 0.8 }}
                onClick={() => handleLike(currentReel.id)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${likedList.includes(currentReel.id) ? 'bg-brand-primary text-white shadow-lg shadow-indigo-500/30' : 'bg-black/60 border border-white/10 text-white hover:bg-black/80'}`}
              >
                <Heart size={20} fill={likedList.includes(currentReel.id) ? "currentColor" : "none"} />
              </motion.button>
              <span className="text-[10px] font-black text-white drop-shadow">{currentReel.likes}</span>
           </div>

           {/* Comment button */}
           <div className="flex flex-col items-center gap-1">
              <button 
                onClick={() => setShowCommentsDrawer(true)}
                className="w-12 h-12 rounded-full bg-black/60 border border-white/10 text-white flex items-center justify-center hover:bg-black/80 relative"
              >
                <MessageCircle size={20} />
                <span className="absolute -top-1 -right-1 bg-brand-primary text-white text-[8px] font-black px-1.5 py-0.5 rounded-full">
                  {currentReel.comments.length}
                </span>
              </button>
              <span className="text-[10px] font-black text-white drop-shadow">Chat</span>
           </div>

           {/* Direct Share button */}
           <div className="flex flex-col items-center gap-1">
              <button 
                onClick={() => alert("Reels link copied! Boost this node to your local Whatsapp and Telegram circles. 📲")}
                className="w-12 h-12 rounded-full bg-black/60 border border-white/10 text-white flex items-center justify-center hover:bg-black/80"
              >
                <Share2 size={18} />
              </button>
              <span className="text-[10px] font-black text-white drop-shadow">Core</span>
           </div>
        </div>

        {/* Bottom details card overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/90 to-transparent flex flex-col gap-2 z-10">
          <div className="flex flex-wrap gap-1.5">
            {currentReel.tags.map(tag => (
              <span key={tag} className="text-[8px] bg-brand-primary/10 text-brand-primary border border-brand-primary/30 font-black uppercase px-2 py-0.5 rounded-md">
                #{tag}
              </span>
            ))}
          </div>
          <h3 className="text-sm font-black text-white italic tracking-tight leading-snug">{currentReel.title}</h3>
          <p className="text-[11px] text-zinc-400 font-medium leading-relaxed mb-4">{currentReel.description}</p>
        </div>
      </div>

      {/* Swipe hints */}
      <span className="text-[9px] text-zinc-500 font-black uppercase tracking-widest text-center">
         Use buttons on the left or scroll up/down to browse other reels
      </span>

      {/* Dynamic Comment Section Overlay Dialog */}
      <AnimatePresence>
        {showCommentsDrawer && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCommentsDrawer(false)}
              className="fixed inset-0 bg-black z-[80]"
            />
            {/* Bottom Drawer */}
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-x-0 bottom-0 max-w-md mx-auto h-[480px] bg-zinc-950 border-t border-white/10 rounded-t-[40px] z-[90] p-6 flex flex-col"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-4">
                 <div className="flex items-center gap-2">
                    <MessageCircle size={18} className="text-brand-primary" />
                    <h3 className="text-xs font-black uppercase tracking-widest text-white">Active Feed Panel</h3>
                    <span className="text-[9px] bg-zinc-900 border border-white/5 text-zinc-500 px-2 py-0.5 rounded-md">
                       {currentReel.comments.length}
                    </span>
                 </div>
                 <button 
                   onClick={() => setShowCommentsDrawer(false)}
                   className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white"
                 >
                    <X size={16} />
                 </button>
              </div>

              {/* Comments stream */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-hide">
                 {currentReel.comments.map((comment) => (
                   <div key={comment.id} className="flex gap-3 items-start border-b border-white/[0.02] pb-3">
                      <img src={comment.avatar} className="w-8 h-8 rounded-xl border border-white/10 shrink-0" alt="avatar" />
                      <div className="flex-1 space-y-1">
                         <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-wider text-white">{comment.user}</span>
                            <span className="text-[9px] text-zinc-600 font-bold">{comment.time}</span>
                         </div>
                         <p className="text-xs text-zinc-300 font-medium leading-relaxed">{comment.text}</p>
                      </div>
                   </div>
                 ))}
                 
                 {currentReel.comments.length === 0 && (
                   <p className="text-center text-[10px] text-zinc-600 uppercase font-black tracking-widest py-8">No feedback yet. Be the first to verify!</p>
                 )}
              </div>

              {/* Submit Form */}
              <form onSubmit={handleAddComment} className="mt-4 pt-4 border-t border-white/5 flex gap-2">
                 <input 
                   type="text"
                   value={newCommentText}
                   onChange={(e) => setNewCommentText(e.target.value)}
                   placeholder="Post verified feedback on this reel..."
                   className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold text-white placeholder-zinc-600 focus:outline-none focus:border-brand-primary"
                 />
                 <button 
                   type="submit"
                   className="w-11 h-11 bg-brand-primary rounded-xl flex items-center justify-center text-white active:scale-95 transition-all shrink-0"
                 >
                    <Send size={16} />
                 </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
