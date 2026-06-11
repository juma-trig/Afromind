/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Bell, Search, PlusCircle, Globe, Zap } from "lucide-react";
import { BOTTOM_NAV_ITEMS } from "./constants";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import MasterApprentice from "./pages/MasterApprentice";
import Messages from "./pages/Messages";
import Profile from "./pages/Profile";
import Premium from "./pages/Premium";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Apprenticeships from "./pages/Apprenticeships";
import Explore from "./pages/Explore";
import Puzzles from "./pages/Puzzles";
import Login from "./pages/Login";
import { BrandedLogo } from "./components/BrandedLogo";
import Reels from "./pages/Reels";

import { Menu, X, Settings, HelpCircle, LogOut, Code, Film } from "lucide-react";
import React, { useState } from "react";
import { ThemeProvider, useTheme } from "./contexts/ThemeContext";

function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { theme } = useTheme();

  return (
    <div className={`flex flex-col min-h-screen max-w-md mx-auto relative overflow-x-hidden transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-brand-darker text-white dark' 
        : 'bg-zinc-50 text-zinc-900 light'
    }`}>
      {/* Side Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -200 }}
              className="fixed inset-y-0 left-0 w-64 bg-zinc-950 border-r border-white/5 z-[70] p-6 shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                 <BrandedLogo size="sm" />
                 <button onClick={() => setIsDrawerOpen(false)} className="text-zinc-500"><X size={20} /></button>
              </div>

              <div className="flex flex-col gap-2 flex-1 overflow-y-auto">
                 {[
                   { label: 'Afrominds Reels', icon: Film, path: '/reels' },
                   { label: 'Cloud Workspace', icon: Code, path: '/mentor' },
                   { label: 'Settings', icon: Settings, path: '/profile' },
                   { label: 'Help Center', icon: HelpCircle, path: '/messages' },
                   { label: 'Premium 5G', icon: Globe, path: '/premium' },
                 ].map((nav) => (
                   <Link 
                    key={nav.path}
                    to={nav.path}
                    onClick={() => setIsDrawerOpen(false)}
                    className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 text-zinc-400 hover:text-white transition-all font-bold text-sm"
                   >
                     <nav.icon size={18} />
                     <span>{nav.label}</span>
                   </Link>
                 ))}
              </div>

              <button className="flex items-center gap-3 p-4 text-red-500 font-black text-xs uppercase tracking-widest mt-auto">
                 <LogOut size={18} />
                 Sign Out
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-50 glass px-4 py-3 flex items-center justify-between shadow-2xl">
        <div className="flex items-center gap-3">
          <button onClick={() => setIsDrawerOpen(true)} className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-zinc-400 active:scale-95 transition-all">
            <Menu size={20} />
          </button>
          <div className="flex flex-col">
             <span className="text-base font-black text-white italic tracking-tighter uppercase leading-none">Afrominds</span>
             <span className="text-[7px] font-bold text-brand-secondary tracking-widest uppercase">Mastery Collective</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/premium" className="flex items-center gap-1 bg-brand-primary/10 text-brand-primary px-3 py-1.5 rounded-full border border-brand-primary/20 text-[9px] font-black uppercase tracking-wider">
            <Zap size={11} className="fill-brand-primary" />
            <span>5G Active</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto glass-dark border-t border-white/5 px-6 py-3 flex items-center justify-between z-50">
        {BOTTOM_NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-1 transition-colors ${
                isActive ? "text-brand-primary" : "text-zinc-500"
              }`}
            >
              <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="w-1 h-1 bg-brand-primary rounded-full mt-0.5"
                />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

function AppContent() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return null;

  if (!user) {
    return (
      <Routes>
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reels" element={<Reels />} />
        <Route path="/apprenticeships" element={<Apprenticeships />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/mentor" element={<MasterApprentice />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/puzzles" element={<Puzzles />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/premium" element={<Premium />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}
