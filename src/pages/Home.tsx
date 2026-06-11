import React, { useState, useEffect } from "react";
import { Heart, MessageCircle, Share2, MoreHorizontal, Image as ImageIcon, Video, FileText, Send, Zap, Sparkles, PlusCircle, UserCheck, Star, X, CheckCircle } from "lucide-react";
import { MOCK_STORIES, MOCK_POSTS } from "../constants";
import { motion, AnimatePresence } from "motion/react";
import { getSavedPosts, savePost, Post } from "../services/db";

const AFRICAN_PRESET_IMAGES = [
  { id: "img-solar", label: "Solar Array", url: "https://images.unsplash.com/photo-1509391366360-feaffa64dbe8?auto=format&fit=crop&q=80&w=600" },
  { id: "img-tech", label: "Kampala Code Lab", url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=600" },
  { id: "img-engineer", label: "Mechanical Workshop", url: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=600" },
  { id: "img-office", label: "Fintech Summit", url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600" },
  { id: "img-logistic", label: "Luanda Depot", url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600" },
];

const AUTO_REACTIONS = [
  "Brilliant milestone! The collective benefits from your grit. 🚀",
  "Superb technical progress. Let's keep leveling up the continental ledger!",
  "Are you planning to deploy this nodes module on the Vihiga grid?",
  "This is a sterling showcase of master craftsmanship! Massive respect, brother.",
  "Incredible focus! Keep scaling up those GreenCoin balances."
];

export default function Home() {
  const [postContent, setPostContent] = useState("");
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [isDeploying, setIsDeploying] = useState(false);
  const [showPhotoPicker, setShowPhotoPicker] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [likedPosts, setLikedPosts] = useState<string[]>([]);
  const [activeCommentsPostId, setActiveCommentsPostId] = useState<string | null>(null);
  const [newCommentTexts, setNewCommentTexts] = useState<{ [postId: string]: string }>({});
  const [stkPushVisible, setStkPushVisible] = useState(false);
  const [stkTarget, setStkTarget] = useState("");
  const [isAiConsulting, setIsAiConsulting] = useState(false);
  const [coachAdviceIndex, setCoachAdviceIndex] = useState(0);

  // Load custom saved posts and blend with realistic MOCK posts on load
  useEffect(() => {
    const saved = getSavedPosts();
    // Augment static posts with a wide range of real photos and descriptions
    const merged = [...saved, ...MOCK_POSTS];
    setPosts(merged);
  }, []);

  const coachAdvices = [
    "Good evening, Apprentice. Based on your recent success in Language Puzzles, your Creativity and Discipline benchmarks have spiked. Shall we focus on the Luanda Energy Corridor module today?",
    "Alert: Zion Energy Luanda has just posted 5 new technical signals. Your current Grit score (78%) makes you a prime candidate for the 'Grid Resilience' certification.",
    "Mastery Check: Your peer ratings in the Luanda Hub are in the 90th percentile. I recommend endorsing 3 peers today to further boost your 'Collective Leadership' index.",
    "Data Signal: The Afrominds Institute has detected a gap in your 'Automotive Electronics' theory. I have prepared a 5-minute flash card session to bridge this."
  ];

  const cycleAdvice = () => {
    setCoachAdviceIndex((prev) => (prev + 1) % coachAdvices.length);
  };

  const [activeStory, setActiveStory] = useState<any>(null);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  const nextStoryPart = () => {
    if (!activeStory) return;
    if (activeStoryIndex < activeStory.storyline.length - 1) {
      setActiveStoryIndex(activeStoryIndex + 1);
    } else {
      setActiveStory(null);
      setActiveStoryIndex(0);
    }
  };

  const handleDeploy = () => {
    if (!postContent.trim()) return;
    setIsDeploying(true);
    
    setTimeout(() => {
      const newPost: Post = {
        id: `p-${Date.now()}`,
        author: { 
          name: "Kofi Mensah", 
          avatar: "https://images.unsplash.com/photo-1521119989659-a83eee4882ef?q=80&w=200&h=200&fit=crop", 
          headline: "Aspiring Cloud Architect | Ghana Hub" 
        },
        content: postContent,
        type: selectedPhoto ? "image" : "text",
        mediaUrl: selectedPhoto || undefined,
        likes: 1,
        comments: 0,
        time: "Just now"
      };

      savePost(newPost);
      setPosts([newPost, ...posts]);
      setPostContent("");
      setSelectedPhoto(null);
      setShowPhotoPicker(false);
      setIsDeploying(false);

      // Simulate a supportive master following up with human-like comments after 2.5 seconds!
      setTimeout(() => {
        const reaction = AUTO_REACTIONS[Math.floor(Math.random() * AUTO_REACTIONS.length)];
        alert(`🔔 Notification: David Mwangi and 4 other people liked your pulse! They commented: "${reaction}"`);
      }, 2500);

    }, 1200);
  };

  const toggleLike = (postId: string) => {
    if (likedPosts.includes(postId)) {
      setLikedPosts(likedPosts.filter(id => id !== postId));
      setPosts(prev => prev.map(p => p.id === postId ? { ...p, likes: p.likes - 1 } : p));
    } else {
      setLikedPosts([...likedPosts, postId]);
      setPosts(prev => prev.map(p => p.id === postId ? { ...p, likes: p.likes + 1 } : p));
    }
  };

  const handleAddComment = (postId: string) => {
    const text = newCommentTexts[postId];
    if (!text || !text.trim()) return;

    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return { ...p, comments: p.comments + 1 };
      }
      return p;
    }));

    setNewCommentTexts(prev => ({ ...prev, [postId]: "" }));
    alert("Feedback logged! Verification servers have successfully broadcasted your comment across local hubs.");
  };

  const triggerStkPush = (target: string) => {
    setStkTarget(target);
    setStkPushVisible(true);
    setTimeout(() => {
      setStkPushVisible(false);
      alert(`M-Pesa Transaction Successful! STK Push for "${target}" confirmed. Welcome to the workspace!`);
    }, 3000);
  };

  return (
    <div className="flex flex-col gap-6 p-4 pb-32">
      {/* Story Viewer Overlay */}
      <AnimatePresence>
        {activeStory && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
          >
             <div className="relative w-full max-w-md h-full bg-zinc-900 overflow-hidden" onClick={nextStoryPart}>
                {/* Progress Bars */}
                <div className="absolute top-4 left-4 right-4 flex gap-1 z-20">
                    {activeStory.storyline.map((_: any, i: number) => (
                      <div key={i} className="h-0.5 flex-1 bg-white/20 rounded-full overflow-hidden">
                         <motion.div 
                           className="h-full bg-white"
                           initial={{ width: 0 }}
                           animate={{ width: i < activeStoryIndex ? '100%' : i === activeStoryIndex ? '100%' : '0%' }}
                           transition={{ duration: i === activeStoryIndex ? 5 : 0 }}
                         />
                      </div>
                    ))}
                </div>

                {/* Content */}
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-black">
                   {activeStory.storyline[activeStoryIndex].type === 'image' ? (
                     <img 
                       src={activeStory.storyline[activeStoryIndex].url} 
                       className="w-full h-full object-cover" 
                       alt="story content" 
                     />
                   ) : (
                     <div className="flex flex-col items-center justify-center gap-6 p-12">
                        <Sparkles size={48} className="text-brand-primary" />
                        <h2 className="text-3xl font-black text-white italic leading-tight">
                          {activeStory.storyline[activeStoryIndex].content}
                        </h2>
                     </div>
                   )}
                   
                   {/* Caption */}
                   <div className="absolute bottom-12 left-0 right-0 p-8 bg-gradient-to-t from-black to-transparent">
                      <p className="text-white text-base font-bold drop-shadow-lg leading-relaxed">{activeStory.storyline[activeStoryIndex].caption}</p>
                   </div>
                </div>

                {/* Close Button */}
                <button 
                  onClick={(e) => { e.stopPropagation(); setActiveStory(null); }}
                  className="absolute top-8 right-6 z-30 text-white/50 hover:text-white"
                >
                   <X size={24} />
                </button>

                {/* User Info */}
                <div className="absolute top-8 left-6 z-30 flex items-center gap-3">
                   <img src={activeStory.avatar} className="w-8 h-8 rounded-full border border-white/20" alt="avatar" />
                   <span className="text-white font-black text-xs uppercase tracking-widest">{activeStory.user}</span>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stories Section of Africans */}
      <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        <div className="flex flex-col items-center gap-1 shrink-0">
          <div 
            onClick={() => alert("Ready to post a daily micro-video? Tap 'Afrominds Reels' inside your sidebar menu to browse and upload short-form learning nodes!")}
            className="w-16 h-16 rounded-full border-2 border-dashed border-zinc-700 p-0.5 relative cursor-pointer active:scale-95 transition-transform"
          >
             <div className="w-full h-full rounded-full bg-zinc-800 flex items-center justify-center text-zinc-500">
                <PlusCircle size={24} />
             </div>
             <div className="absolute bottom-0 right-0 w-5 h-5 bg-brand-primary rounded-full border-2 border-black flex items-center justify-center text-white text-[10px] font-black">+</div>
          </div>
          <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">My Story</span>
        </div>
        
        {MOCK_STORIES.map(story => (
          <div key={story.id} className="flex flex-col items-center gap-1 shrink-0">
            <div 
              onClick={() => { setActiveStory(story); setActiveStoryIndex(0); }}
              className={`w-16 h-16 rounded-full border-2 p-0.5 transition-transform active:scale-95 cursor-pointer ${story.ringColor}`}
            >
              <div className="w-full h-full rounded-full overflow-hidden border border-black">
                <img src={story.avatar} className="w-full h-full object-cover" alt="story" />
              </div>
            </div>
            <span className="text-[8px] font-black text-white uppercase tracking-widest">{story.user}</span>
          </div>
        ))}
      </div>

      {/* STK Push Overlay */}
      <AnimatePresence>
        {stkPushVisible && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-xs bg-zinc-900 rounded-[40px] border border-emerald-500/30 p-8 flex flex-col items-center gap-6 shadow-2xl shadow-emerald-500/10"
            >
              <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center relative">
                <div className="absolute inset-[-4px] rounded-3xl border-2 border-emerald-500/20 border-t-emerald-500 animate-spin"></div>
                <img src="https://upload.wikimedia.org/wikipedia/commons/1/15/M-PESA_LOGO-01.svg" className="w-12 h-12 brightness-200" alt="M-Pesa" />
              </div>
              <div className="text-center space-y-2">
                <h3 className="text-lg font-bold text-white uppercase tracking-tighter">Enter M-Pesa PIN</h3>
                <p className="text-xs text-zinc-500 font-medium">Authorization request for <span className="text-white font-bold">{stkTarget}</span></p>
              </div>
              <div className="w-full bg-black/50 rounded-2xl p-4 border border-white/5 space-y-1">
                 <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-zinc-600">
                    <span>Pay To</span>
                    <span>AFROMINDS PLATFORM</span>
                 </div>
                 <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-zinc-600">
                    <span>Charge</span>
                    <span className="text-emerald-400">84.50 KES</span>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Post Section */}
      <div className="glass rounded-[32px] p-5 shadow-2xl border-white/[0.03]">
        <div className="flex gap-4">
           <div className="w-11 h-11 bg-zinc-900 rounded-xl overflow-hidden shrink-0 border border-white/10">
              <img src="https://images.unsplash.com/photo-1521119989659-a83eee4882ef?q=80&w=200&h=200&fit=crop" className="w-full h-full object-cover" alt="User" />
           </div>
           <textarea 
             value={postContent}
             onChange={(e) => setPostContent(e.target.value)}
             placeholder="What tech innovation are you mastering today? Share photos!"
             disabled={isDeploying}
             className="w-full bg-transparent border-none py-2 px-1 text-sm focus:outline-none text-white resize-none h-16 placeholder:text-zinc-600 disabled:opacity-50 font-bold"
           />
        </div>

        {/* Selected Photo display preview */}
        {selectedPhoto && (
          <div className="mt-3 relative w-full h-32 rounded-2xl overflow-hidden border border-white/10">
             <img src={selectedPhoto} className="w-full h-full object-cover" alt="chosen attachment" />
             <button 
               onClick={() => setSelectedPhoto(null)}
               className="absolute top-2 right-2 w-7 h-7 bg-black/70 rounded-full flex items-center justify-center text-white"
             >
                <X size={14} />
             </button>
          </div>
        )}

        {/* Quick African Stock Post Photo picker */}
        {showPhotoPicker && (
          <div className="mt-4 p-4 rounded-2xl bg-black/50 border border-white/5 space-y-2">
             <span className="text-[8px] font-black uppercase tracking-widest text-zinc-500">Pick Workplace Photo:</span>
             <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-hide">
                {AFRICAN_PRESET_IMAGES.map((img) => (
                  <button 
                    key={img.id}
                    onClick={() => {
                      setSelectedPhoto(img.url);
                      setShowPhotoPicker(false);
                    }}
                    className="flex-shrink-0 text-center space-y-1 group"
                  >
                     <div className="w-14 h-14 rounded-xl overflow-hidden border border-white/10 group-hover:border-brand-primary">
                        <img src={img.url} className="w-full h-full object-cover" alt={img.label} />
                     </div>
                     <p className="text-[7px] text-zinc-500 group-hover:text-white truncate max-w-[60px]">{img.label}</p>
                  </button>
                ))}
             </div>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-white/[0.03] flex items-center justify-between">
           <div className="flex items-center gap-4">
              <button 
                onClick={() => setShowPhotoPicker(!showPhotoPicker)}
                className="flex items-center gap-2 text-zinc-500 hover:text-brand-primary"
              >
                 <ImageIcon size={18} />
                 <span className="text-[10px] font-black uppercase tracking-widest">Attach Photo</span>
              </button>
              <button 
                onClick={() => alert("Want to post vertical training video? Tap 'Afrominds Reels' inside your sidebar menu!")}
                className="flex items-center gap-2 text-zinc-500 hover:text-brand-primary"
              >
                 <Video size={18} />
                 <span className="text-[10px] font-black uppercase tracking-widest">Video Node</span>
              </button>
           </div>
           <button 
             onClick={handleDeploy}
             disabled={!postContent.trim() || isDeploying}
             className="bg-brand-primary text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-500/20 disabled:opacity-50 transition-all flex items-center gap-2"
           >
              {isDeploying ? <Zap size={14} className="animate-spin" /> : "Publish Pulse"}
           </button>
        </div>
      </div>

      {/* Feed Posts */}
      <div className="flex flex-col gap-6">
        {/* AI Master Apprentice Coach Advice widget */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="glass rounded-[32px] p-6 border-brand-primary/20 bg-gradient-to-br from-indigo-500/10 to-transparent shadow-2xl space-y-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white shadow-lg">
                  {isAiConsulting ? <Zap className="animate-pulse" size={20} /> : <Sparkles size={20} />}
               </div>
               <div>
                  <h3 className="text-sm font-bold text-white italic">AI Master Coach</h3>
                  <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest">Active Intelligence</p>
               </div>
            </div>
            <span className="text-[8px] border border-emerald-500/20 text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md uppercase font-bold">online</span>
          </div>

          <div className="bg-zinc-900/50 backdrop-blur-md rounded-2xl p-4 border border-white/5 space-y-3">
             <p className="text-xs text-zinc-300 italic font-medium leading-relaxed">
               {isAiConsulting 
                 ? "Telemetry Signal Synced: I am scanning your character records. Current grid results show 78% Grit. The Dublin Cloud microservice path is open. Master your puzzles!"
                 : coachAdvices[coachAdviceIndex]
               }
             </p>
             <div className="flex flex-col gap-1.5">
                <div className="flex gap-2">
                  <button 
                    onClick={() => triggerStkPush("Luanda Grid Module Enrollment")}
                    className="flex-1 py-3 bg-brand-primary/10 border border-brand-primary/30 rounded-xl text-[9px] font-black text-brand-primary uppercase tracking-widest text-left px-4 flex items-center justify-between hover:bg-brand-primary/20 active:scale-95 transition-all text-white"
                  >
                    Enroll 50 KES
                  </button>
                  <button 
                    onClick={cycleAdvice}
                    className="aspect-square w-11 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-zinc-500 hover:text-white"
                    title="Next Advice"
                  >
                     <Zap size={14} />
                  </button>
                </div>
                <button 
                  onClick={() => setIsAiConsulting(!isAiConsulting)}
                  className={`w-full py-3 rounded-xl text-[9px] font-black uppercase tracking-widest text-left px-4 flex items-center justify-between transition-all ${isAiConsulting ? 'bg-brand-primary text-white' : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'}`}
                >
                  {isAiConsulting ? "End Voice Consult" : "Consult AI Master"} <span>Instant</span>
                </button>
             </div>
          </div>
        </motion.div>

        {posts.map((post) => {
          const isLiked = likedPosts.includes(post.id);
          const showComments = activeCommentsPostId === post.id;
          
          return (
            <motion.div 
              key={post.id} 
              className="glass rounded-[32px] overflow-hidden shadow-2xl border-white/[0.03] transition-all"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {/* Post Header */}
              <div className="p-4 flex items-center justify-between border-b border-white/[0.03]">
                <div className="flex items-center gap-3">
                  <img 
                    src={post.author.avatar} 
                    className="w-9 h-9 rounded-xl object-cover border border-white/10" 
                    alt={post.author.name}
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-white leading-none">{post.author.name}</h3>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-tight mt-1 truncate max-w-[200px]">{post.author.headline}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">{post.time}</span>
                  <button className="text-zinc-600 hover:text-white">
                    <MoreHorizontal size={16} />
                  </button>
                </div>
              </div>

              {/* Post Content */}
              <div className="px-5 py-4 space-y-3">
                <p className="text-xs text-zinc-300 leading-relaxed font-bold">{post.content}</p>
                {post.mediaUrl && (
                  <div className="w-full h-44 rounded-2xl overflow-hidden border border-white/10 relative">
                     <img src={post.mediaUrl} className="w-full h-full object-cover" alt="post attachment" />
                  </div>
                )}
              </div>

              {/* Post Actions & Interactions (Functional) */}
              <div className="px-5 py-4 flex flex-col gap-3 bg-white/[0.01] border-t border-white/[0.03]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => toggleLike(post.id)}
                      className={`flex items-center gap-1.5 transition-all text-xs font-black uppercase tracking-widest ${isLiked ? 'text-brand-primary' : 'text-zinc-500 hover:text-brand-primary'}`}
                    >
                      <Heart size={18} fill={isLiked ? "currentColor" : "none"} />
                      <span>{post.likes}</span>
                    </button>

                    <button 
                      onClick={() => setActiveCommentsPostId(showComments ? null : post.id)}
                      className="flex items-center gap-1.5 text-zinc-500 hover:text-white text-xs font-black uppercase tracking-widest"
                    >
                      <MessageCircle size={18} />
                      <span>{post.comments} comments</span>
                    </button>
                  </div>
                  
                  {/* Rating Index updates */}
                  <div className="flex items-center gap-0.5 bg-black/40 px-2.5 py-1.5 rounded-xl border border-white/5">
                     {[1,2,3,4,5].map(star => (
                       <button 
                         key={star} 
                         onClick={() => alert(`Sign off index verified: Grit verification score scaled up for ${post.author.name}!`)}
                         className="hover:scale-125 transition-transform"
                       >
                          <Star size={11} className={star <= 4 ? "text-brand-gold fill-brand-gold" : "text-zinc-700"} />
                       </button>
                     ))}
                  </div>
                </div>

                {/* Expanded Inline Comments Thread */}
                {showComments && (
                  <div className="pt-3 border-t border-white/5 space-y-3 animate-fade-in">
                     <div className="flex gap-2">
                        <input 
                          type="text"
                          value={newCommentTexts[post.id] || ""}
                          onChange={(e) => setNewCommentTexts({ ...newCommentTexts, [post.id]: e.target.value })}
                          placeholder="Type simulated feedback node..."
                          className="flex-grow bg-white/5 border border-white/10 text-xs text-white rounded-xl px-3 py-2 placeholder-zinc-600 focus:outline-none focus:border-brand-primary"
                        />
                        <button 
                          onClick={() => handleAddComment(post.id)}
                          className="p-2 bg-brand-primary text-white rounded-xl active:scale-95 transition-all"
                        >
                           <Send size={14} />
                        </button>
                     </div>
                     <div className="space-y-2 max-h-32 overflow-y-auto">
                        <div className="flex gap-2 items-start text-[11px] bg-white/[0.02] p-2 rounded-xl">
                           <img src="https://images.unsplash.com/photo-1531123897727-8f129e16f99c?q=80&w=100&h=100&fit=crop" className="w-5 h-5 rounded-md object-cover" alt="avatar" />
                           <div>
                              <span className="font-bold text-white mr-1.5">Sarah M.</span>
                              <span className="text-zinc-400">Absolutely agreed! Local systems integration gives real performance edge.</span>
                           </div>
                        </div>
                     </div>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
