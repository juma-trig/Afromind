import { Send, User, Sparkles, Brain, GraduationCap, Target } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { getMentorAdvice } from "../services/geminiService";
import { MOCK_USER } from "../constants";

interface Message {
  role: 'user' | 'ai';
  text: string;
}

export default function MasterApprentice() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: "Welcome, Apprentice. I am the Afrominds AI Master. I am here to guide your corporate journey and technical training. What shall we master today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    
    setIsTyping(true);
    const response = await getMentorAdvice(userMsg, {
      skills: MOCK_USER.skills,
      interests: MOCK_USER.interests
    });
    setIsTyping(false);
    
    setMessages(prev => [...prev, { role: 'ai', text: response || "I remain at your service, Apprentice." }]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] p-4">
      {/* Mentor Header */}
      <div className="glass rounded-2xl p-5 mb-4 flex items-center gap-4 bg-gradient-to-br from-indigo-500/10 to-transparent border border-indigo-500/10">
        <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
          <Sparkles size={24} />
        </div>
        <div>
          <h2 className="font-bold text-white tracking-tight leading-none mb-1">Afrominds AI Master Apprentice</h2>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
            <p className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase">Master Online</p>
          </div>
        </div>
      </div>

      {/* Suggested Prompts */}
      <div className="flex gap-2 overflow-x-auto mb-6 scrollbar-hide py-1">
        {[
          { label: "Review my skills", icon: Brain },
          { label: "Find internships", icon: Target },
          { label: "Learning roadmap", icon: GraduationCap }
        ].map((item, i) => (
          <button 
            key={i}
            onClick={() => setInput(item.label)}
            className="flex items-center gap-2 bg-zinc-900 border border-white/5 whitespace-nowrap px-4 py-2.5 rounded-xl text-[11px] font-bold text-zinc-400 hover:border-brand-primary hover:text-white transition-all shadow-sm"
          >
            <item.icon size={14} className="text-brand-primary" />
            {item.label.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto flex flex-col gap-4 mb-4 pr-2 scrollbar-hide"
      >
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] p-4 rounded-xl text-sm leading-relaxed shadow-xl ${
                msg.role === 'user' 
                  ? 'bg-indigo-600 text-white font-bold rounded-tr-none shadow-indigo-500/20' 
                  : 'bg-zinc-900 border border-white/5 text-zinc-300 rounded-tl-none'
              }`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-zinc-900 border border-white/5 p-4 rounded-xl rounded-tl-none flex gap-1.5 shadow-xl">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input Area */}
      <div className="flex gap-2 p-1">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask for advice..." 
          className="flex-1 bg-zinc-900 border border-white/5 rounded-xl py-4 px-6 text-sm focus:outline-none focus:border-brand-primary/30 transition-all shadow-inner text-white placeholder:text-zinc-600"
        />
        <button 
          onClick={handleSend}
          className="bg-brand-primary p-4 rounded-xl text-white hover:bg-indigo-400 active:scale-95 transition-all shadow-lg shadow-indigo-500/20"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
