import { Search, UserPlus, MessageSquare, Phone, Video, Send } from "lucide-react";
import { motion } from "motion/react";

export default function Messages() {
  const chats = [
    { name: "Amara Okeke", msg: "Hey, thanks for the React tips!", time: "10m", active: true },
    { name: "Recruiter @MTN", msg: "Your application is under review.", time: "2h", active: false },
    { name: "David Mwangi", msg: "Are we still on for the study session?", time: "5h", active: false },
    { name: "Afrominds Support", msg: "Welcome to the premium club! 🚀", time: "1d", active: false },
  ];

  return (
    <div className="flex flex-col">
      {/* Search and Network Stats */}
      <div className="p-4 flex flex-col gap-6">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search connections..." 
            className="w-full bg-brand-dark border border-brand-border rounded-xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-primary/30 transition-all text-white placeholder:text-zinc-600"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
        </div>

        <div className="flex gap-3">
          <button className="flex-1 bg-zinc-900 border border-white/5 p-3.5 rounded-xl flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-white transition-colors">
            <UserPlus size={16} className="text-brand-primary" />
            Grow Network
          </button>
          <button className="flex-1 bg-zinc-900 border border-white/5 p-3.5 rounded-xl flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-white transition-colors">
            <MessageSquare size={16} className="text-brand-primary" />
            Group Chat
          </button>
        </div>
      </div>

      {/* Active Now */}
      <div className="px-4 mb-8">
        <h3 className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] mb-4">Active Mentors</h3>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide py-2">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="relative shrink-0">
              <div className="w-16 h-16 rounded-2xl border border-brand-primary/30 p-0.5 bg-brand-primary/5">
                <img 
                  src={`https://i.pravatar.cc/150?u=chat${i+50}`} 
                  className="w-full h-full rounded-[14px] object-cover" 
                  alt="User" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-indigo-500 border-2 border-brand-darker rounded-full shadow-lg shadow-indigo-500/50"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Conversations */}
      <div className="flex flex-col pb-10">
        <h3 className="px-4 text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] mb-4">Recent Inquiries</h3>
        {chats.map((chat, i) => (
          <motion.button 
            key={i}
            className="px-6 py-5 flex items-center justify-between hover:bg-white/[0.02] transition-all border-b border-white/[0.03] group"
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <img 
                  src={`https://i.pravatar.cc/150?img=${i+25}`} 
                  className="w-14 h-14 rounded-2xl object-cover grayscale transition-all group-hover:grayscale-0 border border-white/5" 
                  alt={chat.name}
                  referrerPolicy="no-referrer"
                />
                {chat.active && (
                  <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-indigo-500 border border-brand-darker rounded-full"></div>
                )}
              </div>
              <div className="text-left">
                <h4 className="font-bold text-sm text-zinc-200 group-hover:text-white transition-colors">{chat.name}</h4>
                <p className={`text-xs mt-1 truncate max-w-[180px] font-medium leading-relaxed ${chat.active ? 'text-zinc-400' : 'text-zinc-600'}`}>
                  {chat.msg}
                </p>
              </div>
            </div>
            <div className="text-right flex flex-col items-end gap-2">
              <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">{chat.time}</p>
              {chat.active && (
                <div className="w-1.5 h-1.5 bg-brand-primary rounded-full shadow-sm shadow-indigo-500/50"></div>
              )}
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
