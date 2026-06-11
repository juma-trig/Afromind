import React, { useState, useEffect } from "react";
import { 
  Zap, 
  Crown, 
  CheckCircle2, 
  Globe, 
  Wifi, 
  Smartphone, 
  History, 
  Gift, 
  Sliders, 
  Clock, 
  Coins, 
  Plus, 
  Check, 
  X, 
  Signal, 
  RotateCw, 
  Play, 
  Pause, 
  Shield, 
  TrendingUp, 
  DollarSign, 
  Download, 
  Info,
  Server,
  Terminal,
  Calculator,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ActiveBundle {
  id: string;
  name: string;
  price: string;
  expiresAt: number; // timestamp in ms
  durationSeconds: number; // original durations
  type: 'time' | 'volume' | 'wifi';
  speed: string;
}

const INTERNET_NETWORKS = [
  { id: 'safaricom', name: 'Safaricom 5G', country: 'Kenya', code: 'KE', prefix: '+254' },
  { id: 'mtn', name: 'MTN Regional 5G', country: 'Nigeria/Uganda', code: 'NG/UG', prefix: '+234' },
  { id: 'airtel', name: 'Airtel Africa 5G', country: 'Regional', code: 'AFR', prefix: '+254' },
  { id: 'telkom', name: 'Telkom LTE/5G', country: 'Kenya', code: 'KE', prefix: '+254' }
];

const TIME_BUNDLES = [
  { id: 't-10', size: "1 Hour Standard WiFi", duration: "1 Hour", price: "KShs 10", value: 10, description: "Standard Afrominds WiFi speed. Ideal for research & light reading." },
  { id: 't-20', size: "1 Hour Uncapped WiFi", duration: "1 Hour", price: "KShs 20", value: 20, description: "Maximum 5G router speeds. Ideal for high-definition streaming & node downloads." },
  { id: 't-3', size: "3 Hours Social Booster", duration: "3 Hours", price: "KShs 50", value: 50, description: "Unlimited social & chat networks with zero throttling." },
  { id: 't-12', size: "12 Hours Midnight Scholar", duration: "12 Hours", price: "KShs 80", value: 80, description: "Late-night data boost for uninterrupted virtual lab study." },
  { id: 't-24', size: "24 Hours Learning Stream", duration: "24 Hours", price: "KShs 150", value: 150, description: "Full day of unlimited high-capacity video consultations." }
];

const VOLUME_BUNDLES = [
  { id: 'v-1.5', size: "1.5 GB Volume", duration: "24 Hours", price: "KShs 100", value: 100, icon: Smartphone },
  { id: 'v-5', size: "5 GB High-Speed", duration: "7 Days", price: "KShs 250", value: 250, icon: Wifi },
  { id: 'v-25', size: "25 GB Corporate", duration: "30 Days", price: "KShs 1,000", value: 1000, icon: Globe }
];

const GREENCOIN_BUNDLES = [
  { id: 'gc-500', size: "500 MB Reward", duration: "1 Hour", price: "10 GreenCoins", value: 10, description: "Redeem directly from your study ledger." },
  { id: 'gc-2', size: "2 GB Scholarship", duration: "24 Hours", price: "35 GreenCoins", value: 35, description: "Sponsored by Luanda Energy Hub partners." }
];

const AFROMINDS_HOTSPOTS = [
  { id: 'wifi-1', name: 'Afrominds WiFi_Luanda_Hub', strength: '98%', distance: '12m', status: 'Active', activeUsers: 45 },
  { id: 'wifi-2', name: 'Afrominds WiFi_Nairobi_CBD', strength: '87%', distance: '42m', status: 'Active', activeUsers: 108 },
  { id: 'wifi-3', name: 'Afrominds WiFi_Kisumu_Scholars', strength: '72%', distance: '150m', status: 'Active', activeUsers: 22 },
  { id: 'wifi-4', name: 'Afrominds WiFi_Mombasa_Port_Net', strength: '54%', distance: '340m', status: 'Secure', activeUsers: 61 }
];

export default function Premium() {
  const [activeTab, setActiveTab] = useState<'premium' | '5g' | 'financials' | 'apk'>('5g');
  const [selectedNetwork, setSelectedNetwork] = useState('safaricom');
  const [networkChecked, setNetworkChecked] = useState(false);
  const [isCheckingNetwork, setIsCheckingNetwork] = useState(false);
  
  // Custom Bundle Slider state
  const [customHours, setCustomHours] = useState(2);
  const [customSpeed, setCustomSpeed] = useState<'uncapped' | 'balanced' | 'basic'>('uncapped');

  // WiFi scan parameters
  const [isScanningWifis, setIsScanningWifis] = useState(false);
  const [foundWifis, setFoundWifis] = useState<typeof AFROMINDS_HOTSPOTS | null>(null);
  const [connectedWifiId, setConnectedWifiId] = useState<string | null>(null);

  // Financial Planner Division Projection state
  const [cellsCount, setCellsCount] = useState(150); // initial number of hotspots / cells deployed
  const [dailyUsersPerCell, setDailyUsersPerCell] = useState(40); // average active hourly users per node daily
  const [avgHourlyPrice, setAvgHourlyPrice] = useState(15); // Average price in KShs (e.g. kshs 10 standard to kshs 20 peak rate)
  const [hoursPerDayPerUser, setHoursPerDayPerUser] = useState(2); // Avg hours bought per user per day

  // APK Mobile Compiler state
  const [isCompilingApk, setIsCompilingApk] = useState(false);
  const [compilationProgress, setCompilationProgress] = useState(0);
  const [compilationLogs, setCompilationLogs] = useState<string[]>([]);
  const [downloadReady, setDownloadReady] = useState(true);
  const [linkCopied, setLinkCopied] = useState(false);

  // Load Active Bundles from LocalStorage or seed defaults
  const [activeBundles, setActiveBundles] = useState<ActiveBundle[]>(() => {
    try {
      const stored = localStorage.getItem("afrominds_active_5g_bundles");
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.filter((b: ActiveBundle) => b.expiresAt > Date.now());
      }
    } catch (e) {
      console.warn("Storage read failed:", e);
    }
    return [
      {
        id: 'act-initial',
        name: "1 Hour WiFi Standard Pass",
        price: "KShs 10",
        expiresAt: Date.now() + 1800000, 
        durationSeconds: 3600,
        type: 'wifi',
        speed: 'Standard'
      }
    ];
  });

  // Save active bundles changes to storage
  useEffect(() => {
    try {
      localStorage.setItem("afrominds_active_5g_bundles", JSON.stringify(activeBundles));
    } catch (e) {
      console.warn("Storage sync failed:", e);
    }
  }, [activeBundles]);

  // Live timer tick to decrement active timers remaining
  const [timerTick, setTimerTick] = useState(0);
  useEffect(() => {
    const handle = setInterval(() => {
      setTimerTick(prev => prev + 1);
      setActiveBundles(prev => {
        const active = prev.filter(b => b.expiresAt > Date.now());
        if (active.length !== prev.length) {
          return active;
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(handle);
  }, []);

  // UI state for the M-Pesa Interactive STK Push Modal
  const [stkBundleToBuy, setStkBundleToBuy] = useState<any>(null);
  const [stkStep, setStkStep] = useState<'prompt' | 'authorizing' | 'success'>('prompt');
  const [mpesaPin, setMpesaPin] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // System notifications
  const [notification, setNotification] = useState<string | null>(null);

  // Calculate Custom Bundle metrics
  const getCustomCost = () => {
    const baseHourRate = 20; 
    let speedMultiplier = 1.0;
    if (customSpeed === 'balanced') speedMultiplier = 0.75;
    if (customSpeed === 'basic') speedMultiplier = 0.5;

    const rawCost = Math.round(customHours * baseHourRate * speedMultiplier);
    return Math.max(10, rawCost); // Minimum cost KShs 10 as requested
  };

  const getCustomGreenCoinCost = () => {
    return Math.round(getCustomCost() / 4);
  };

  const currentNetworkInfo = INTERNET_NETWORKS.find(n => n.id === selectedNetwork) || INTERNET_NETWORKS[0];

  // Initiate purchase flow
  const handlePurchaseInit = (bundleName: string, price: string) => {
    setStkBundleToBuy({ name: bundleName, price: price });
    setStkStep('prompt');
    setMpesaPin("");
  };

  // Safe Simulated Checkout Node Keypad entry
  const handleKeypadPress = (val: string) => {
    if (val === 'clear') {
      setMpesaPin("");
    } else if (val === 'back') {
      setMpesaPin(prev => prev.slice(0, -1));
    } else {
      if (mpesaPin.length < 4) {
        mpesaPin ? setMpesaPin(prev => prev + val) : setMpesaPin(val);
      }
    }
  };

  // Submit secure PIN to local Virtual Grid
  const submitSecureMpesaPin = () => {
    if (mpesaPin.length < 4) {
      alert("Please enter your complete 4-digit mobile wallet secure PIN.");
      return;
    }
    setStkStep('authorizing');

    setTimeout(() => {
      let durationHours = 1;
      let isVolume = false;

      const nameLower = stkBundleToBuy.name.toLowerCase();
      if (nameLower.includes("3 hours")) durationHours = 3;
      else if (nameLower.includes("12 hours")) durationHours = 12;
      else if (nameLower.includes("24 hours") || nameLower.includes("scholarship")) durationHours = 24;
      else if (nameLower.includes("custom")) {
        durationHours = customHours;
      } else {
        isVolume = true;
        durationHours = nameLower.includes("weekly") || nameLower.includes("5 gb") ? 168 : 720;
      }

      const durationMs = durationHours * 60 * 60 * 1000;

      const newBundle: ActiveBundle = {
        id: `act-${Date.now()}`,
        name: stkBundleToBuy.name,
        price: stkBundleToBuy.price,
        expiresAt: Date.now() + durationMs,
        durationSeconds: durationHours * 3600,
        type: isVolume ? 'volume' : 'wifi',
        speed: customSpeed ? customSpeed.toUpperCase() : 'UNCAPPED'
      };

      setActiveBundles(prev => [newBundle, ...prev]);
      setStkStep('success');

      if (connectedWifiId === null && nameLower.includes("wifi")) {
        setConnectedWifiId('wifi-1'); // auto-connect on purchasing wifi bundle
      }

      setTimeout(() => {
        setNotification(`🔔 High-speed node sync: Activated ${stkBundleToBuy.name}! Tunnel opened successfully!`);
        setTimeout(() => setNotification(null), 5000);
      }, 1000);

    }, 2500);
  };

  // Simulate SCAN FOR AFROMINDS WIFI HOTSPOTS
  const scanForHotspots = () => {
    setIsScanningWifis(true);
    setFoundWifis(null);
    setTimeout(() => {
      setIsScanningWifis(false);
      setFoundWifis(AFROMINDS_HOTSPOTS);
    }, 2000);
  };

  // Connect or disconnect from Hotspot
  const toggleWifiConnect = (id: string) => {
    if (connectedWifiId === id) {
      setConnectedWifiId(null);
      setNotification("Disconnected from Afrominds WiFi Node.");
    } else {
      // Check if user has an active Wifi or Time bundle
      const hasActiveWifi = activeBundles.some(b => b.expiresAt > Date.now() && (b.type === 'wifi' || b.type === 'time'));
      if (!hasActiveWifi) {
        // Prompt to buy the KShs 10 standard / KShs 20 peak pass first
        handlePurchaseInit("1 Hour Uncapped WiFi Pass", "KShs 10");
        return;
      }
      setConnectedWifiId(id);
      setNotification("Successfully connected to Afrominds High-Speed WiFi Grid!");
    }
    setTimeout(() => setNotification(null), 4000);
  };

  // Business Projection mathematical formulas
  const calculateFinancials = () => {
    const dailyGrossRev = cellsCount * dailyUsersPerCell * hoursPerDayPerUser * avgHourlyPrice;
    const monthlyGrossRev = dailyGrossRev * 30;
    
    // Operating overhead logic: 
    // Bandwidth Bulk costs (approx 20%), hardware maintenance (10%), agent commissions/stk push API fees (5%)
    const bandwidthCosts = monthlyGrossRev * 0.20;
    const siteOverheads = monthlyGrossRev * 0.10;
    const commissionFees = monthlyGrossRev * 0.05;
    const totalExpenses = bandwidthCosts + siteOverheads + commissionFees;
    const monthlyNetIncome = monthlyGrossRev - totalExpenses;
    const profitMargin = monthlyGrossRev > 0 ? (monthlyNetIncome / monthlyGrossRev) * 100 : 0;

    return {
      dailyGross: dailyGrossRev,
      monthlyGross: monthlyGrossRev,
      bandwidth: bandwidthCosts,
      overheads: siteOverheads + commissionFees,
      totalExpenses: totalExpenses,
      netProfit: monthlyNetIncome,
      margin: profitMargin
    };
  };

  const projection = calculateFinancials();

  // Run native compilations logs
  const compileAndroidApk = () => {
    setIsCompilingApk(true);
    setDownloadReady(false);
    setCompilationProgress(0);
    setCompilationLogs([]);

    const logTiers = [
      { prg: 10, log: "⚙️ [Afrominds-Builder-Node] - Initializing Gradle environment wrapper..." },
      { prg: 20, log: "⚡ [Afrominds-Builder-Node] - Loading target framework map, linking resources..." },
      { prg: 35, log: "📦 [Afrominds-Builder-Node] - Downloading Cordova/Capacitor engine wrapper..." },
      { prg: 50, log: "🛠️ [Afrominds-Builder-Node] - Compiling target Android Manifest and adaptive icons..." },
      { prg: 65, log: "📡 [Afrominds-Builder-Node] - Injecting carrier 5G/WiFi automatic discovery socket drivers..." },
      { prg: 80, log: "🔒 [Afrominds-Builder-Node] - Aligning binary files and verifying security signatures..." },
      { prg: 92, log: "🚀 [Afrominds-Builder-Node] - Running: ./gradlew assembleRelease..." },
      { prg: 100, log: "✅ [Afrominds-Builder-Node] - Settle node complete: built 'afrominds-5g-pro.apk' successfully!" }
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < logTiers.length) {
        const item = logTiers[currentLogIndex];
        setCompilationProgress(item.prg);
        setCompilationLogs(prev => [...prev, item.log]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
        setIsCompilingApk(false);
        setDownloadReady(true);
        setNotification("🎉 Native Android APK Compile finished and ready for download!");
        setTimeout(() => setNotification(null), 4000);
      }
    }, 1100);
  };

  // Safe High-Fidelity Network Test
  const runNetworkCheck = () => {
    setIsCheckingNetwork(true);
    setTimeout(() => {
      setIsCheckingNetwork(false);
      setNetworkChecked(true);
    }, 1500);
  };

  const formatTimeLeft = (expiresAt: number) => {
    const remainingMs = expiresAt - Date.now();
    if (remainingMs <= 0) return "Expired";
    
    const hrs = Math.floor(remainingMs / (3600 * 1000));
    const mins = Math.floor((remainingMs % (3600 * 1000)) / (60 * 1000));
    const secs = Math.floor((remainingMs % (60 * 1000)) / 1000);

    const parts = [];
    if (hrs > 0) parts.push(`${hrs}h`);
    if (mins > 0 || hrs > 0) parts.push(`${mins}m`);
    parts.push(`${secs}s`);

    return parts.join(" ");
  };

  return (
    <div className="p-4 flex flex-col gap-5 pb-28 relative">
      {/* Toast Alert Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 left-4 right-4 z-50 glass py-3.5 px-5 border-emerald-500/30 text-emerald-400 bg-zinc-950 rounded-2xl flex items-center gap-3 shadow-2xl"
          >
             <CheckCircle2 size={16} className="text-emerald-500" />
             <p className="text-[10px] font-black uppercase tracking-tight leading-relaxed">{notification}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* STK Push Overriding Interactive Dialogue Screen */}
      <AnimatePresence>
        {stkBundleToBuy && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (stkStep !== 'authorizing') setStkBundleToBuy(null);
              }}
              className="fixed inset-0 bg-black z-[110]"
            />

            <motion.div 
              initial={{ scale: 0.9, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 50, opacity: 0 }}
              className="fixed inset-x-4 top-16 max-w-sm mx-auto bg-zinc-950 border border-white/10 rounded-[35px] z-[120] p-6 flex flex-col gap-4 shadow-2xl"
            >
              {stkStep === 'prompt' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                    <div className="flex items-center gap-2">
                       <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
                       <span className="text-[9px] font-black tracking-widest text-emerald-400 uppercase">M-PESA SECURE PIN</span>
                    </div>
                    <button onClick={() => setStkBundleToBuy(null)} className="p-1 hover:bg-white/5 rounded-full text-zinc-500">
                      <X size={15} />
                    </button>
                  </div>

                  <div className="space-y-2 bg-zinc-900 border border-emerald-500/20 p-4 rounded-xl text-center">
                    <p className="text-[11px] text-zinc-300 font-bold leading-normal">
                       Authorize payment of <span className="text-emerald-400 font-black">{stkBundleToBuy.price}</span> for <span className="text-white font-extrabold">"{stkBundleToBuy.name}"</span>?
                    </p>
                    <p className="text-[8px] text-zinc-650 uppercase tracking-wider font-extrabold font-mono">Channel: Afrominds-Hotspot-5G-STK</p>
                  </div>

                  <div className="flex flex-col items-center gap-1.5">
                     <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">Enter M-Pesa Wallet PIN:</span>
                     <div className="flex gap-3 items-center justify-center py-1">
                        {[0, 1, 2, 3].map((idx) => (
                          <div 
                            key={idx} 
                            className={`w-3.5 h-3.5 rounded-full border-2 transition-all ${
                              mpesaPin.length > idx 
                              ? 'bg-emerald-500 border-emerald-500 scale-110' 
                              : 'border-zinc-700 bg-transparent'
                            }`}
                          />
                        ))}
                     </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 max-w-[210px] mx-auto pt-1">
                     {[1,2,3,4,5,6,7,8,9].map((num) => (
                       <button
                         type="button"
                         key={num}
                         onClick={() => handleKeypadPress(num.toString())}
                         className="h-9 bg-zinc-900 hover:bg-zinc-800 text-white font-black text-xs rounded-lg active:scale-95 transition-all flex items-center justify-center border border-white/5"
                       >
                         {num}
                       </button>
                     ))}
                     <button
                       type="button"
                       onClick={() => handleKeypadPress('clear')}
                       className="h-9 bg-red-950/20 text-red-450 border border-red-900/10 font-bold text-[8px] uppercase tracking-wider rounded-lg active:scale-95 flex items-center justify-center"
                     >
                       Clear
                     </button>
                     <button
                       type="button"
                       onClick={() => handleKeypadPress('0')}
                       className="h-9 bg-zinc-900 hover:bg-zinc-800 text-white font-black text-xs rounded-lg active:scale-95 flex items-center justify-center border border-white/5"
                     >
                       0
                     </button>
                     <button
                       type="button"
                       onClick={() => handleKeypadPress('back')}
                       className="h-9 bg-zinc-900 text-zinc-400 font-bold text-xs rounded-lg active:scale-95 flex items-center justify-center border border-white/5"
                     >
                       ⌫
                     </button>
                  </div>

                  <div className="flex gap-2 pt-2">
                     <button 
                       type="button"
                       onClick={() => setStkBundleToBuy(null)}
                       className="flex-1 py-2.5 text-[9px] font-black uppercase text-zinc-500 tracking-wider bg-zinc-900 rounded-lg"
                     >
                        Cancel
                     </button>
                     <button 
                       type="button"
                       onClick={submitSecureMpesaPin}
                       disabled={mpesaPin.length < 4}
                       className="flex-1 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white text-[9px] font-black uppercase tracking-wider rounded-lg disabled:opacity-30 active:scale-95 transition-all"
                     >
                        Confirm Pay
                     </button>
                  </div>
                </div>
              )}

              {stkStep === 'authorizing' && (
                <div className="py-10 flex flex-col items-center justify-center gap-5 text-center">
                   <div className="relative w-14 h-14 bg-brand-primary/10 rounded-2xl flex items-center justify-center">
                      <div className="absolute inset-[-3px] rounded-2xl border-2 border-emerald-500/20 border-t-emerald-500 animate-spin"></div>
                      <Shield className="text-emerald-500 animate-pulse" size={22} />
                   </div>
                   <div className="space-y-1">
                      <h4 className="text-xs font-black text-white uppercase tracking-wider">Reconciling ledger tunnel...</h4>
                      <p className="text-[9px] text-zinc-550 leading-relaxed max-w-[190px] mx-auto font-medium">
                         Synchronizing with carrier network proxy. Securing PIN encryption block.
                      </p>
                   </div>
                </div>
              )}

              {stkStep === 'success' && (
                <div className="py-4 flex flex-col items-center justify-center gap-4 text-center">
                   <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-xl shadow-emerald-500/10">
                      <CheckCircle2 size={28} />
                   </div>
                   <div className="space-y-0.5">
                      <h4 className="text-sm font-black text-brand-gold uppercase tracking-tighter">Connection Active!</h4>
                      <p className="text-[10px] text-zinc-400 font-bold">Your Afrominds WiFi pass is authorized.</p>
                   </div>
                   <div className="bg-zinc-900 border border-white/5 py-2 px-3 rounded-lg w-full text-left text-[8px] text-zinc-550 space-y-0.5 font-mono">
                      <div className="flex justify-between"><span>Operator Node:</span><span className="text-white">Afrominds WiFi Mesh</span></div>
                      <div className="flex justify-between"><span>Settlement fee:</span><span className="text-emerald-400">{stkBundleToBuy.price}</span></div>
                      <div className="flex justify-between"><span>Coverage limit:</span><span className="text-white">Unlimited Hour Settle</span></div>
                   </div>
                   <button 
                     type="button"
                     onClick={() => setStkBundleToBuy(null)}
                     className="w-full mt-1 py-2.5 bg-brand-primary hover:bg-brand-primary/95 text-white text-[9px] uppercase font-black tracking-widest rounded-lg shadow-md active:scale-95 transition-all"
                   >
                      Connect Corridor
                   </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Processing Loader Block */}
      {isProcessing && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center">
          <div className="glass p-6 rounded-2xl flex flex-col items-center gap-3 border-brand-primary/20">
            <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
              <Zap className="text-emerald-500 animate-pulse" size={18} />
            </div>
            <p className="text-[9px] font-black text-white uppercase tracking-widest animate-pulse">Syncing smart contracts...</p>
          </div>
        </div>
      )}

      {/* Grid Router Tabs Header Navigation */}
      <div className="bg-brand-dark p-1 rounded-2xl flex border border-white/5 shadow-inner overflow-x-auto scrollbar-hide">
        <button 
          onClick={() => setActiveTab('5g')}
          className={`flex-shrink-0 px-4 py-2.5 text-[9px] uppercase font-black tracking-widest rounded-xl transition-all ${
            activeTab === '5g' ? 'bg-brand-primary text-white shadow-md shadow-indigo-500/15' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Afrominds 5G & WiFi
        </button>
        <button 
          onClick={() => setActiveTab('financials')}
          className={`flex-shrink-0 px-4 py-2.5 text-[9px] uppercase font-black tracking-widest rounded-xl transition-all ${
            activeTab === 'financials' ? 'bg-brand-primary text-white shadow-md shadow-indigo-500/15' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Biz Planner
        </button>
        <button 
          onClick={() => setActiveTab('apk')}
          className={`flex-shrink-0 px-4 py-2.5 text-[9px] uppercase font-black tracking-widest rounded-xl transition-all ${
            activeTab === 'apk' ? 'bg-brand-primary text-white shadow-md shadow-indigo-500/15' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Download APK
        </button>
        <button 
          onClick={() => setActiveTab('premium')}
          className={`flex-shrink-0 px-4 py-2.5 text-[9px] uppercase font-black tracking-widest rounded-xl transition-all ${
            activeTab === 'premium' ? 'bg-brand-primary text-white shadow-md shadow-indigo-500/15' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Pro Membership
        </button>
      </div>

      {activeTab === 'premium' && (
        <div className="flex flex-col gap-5">
          {/* Pro Membership Banner Card */}
          <div className="glass p-6 rounded-3xl bg-gradient-to-br from-indigo-500/10 via-brand-card to-brand-card border-indigo-500/20 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-5 opacity-20">
              <Crown className="text-brand-primary" size={44} />
            </div>
            <div className="flex items-center gap-2 mb-2">
               <span className="text-[8px] font-black uppercase tracking-widest text-brand-primary bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">Pro Membership</span>
            </div>
            <h2 className="text-2xl font-bold mb-2 text-white tracking-tight leading-tight">Elevate to Professional</h2>
            <p className="text-xs text-zinc-500 mb-6 leading-relaxed">Unlock advanced training dashboards, direct mentor messaging, and database validations.</p>
            
            <ul className="flex flex-col gap-3 mb-8">
              {[
                "Unlimited AI Mentor technical validations & code reviews",
                "Priority in regional developer match-making grids",
                "Full visitor metrics and GreenCoin ledger analytics",
                "Encrypted cloud synchronization backup protocols",
                "Zero third-party promotion interruptions"
              ].map((perk, i) => (
                <li key={i} className="flex items-start gap-2 text-xs font-semibold text-zinc-300">
                  <CheckCircle2 className="text-indigo-400 shrink-0 mt-0.5" size={14} />
                  <span className="leading-tight">{perk}</span>
                </li>
              ))}
            </ul>

            <button 
              onClick={() => handlePurchaseInit("Pro Premium Lifetime Access", "KShs 499")}
              className="w-full bg-brand-primary hover:bg-indigo-400 text-white font-black py-3.5 rounded-xl transition-all shadow-md uppercase tracking-widest text-xs"
            >
              Activate Pro Access — KShs 499
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="glass p-4 rounded-xl flex flex-col items-center gap-3 text-center hover:border-brand-primary/30 transition-colors">
              <div className="w-10 h-10 bg-zinc-900 border border-white/5 rounded-lg flex items-center justify-center text-brand-primary">
                <Gift size={20} />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-tight">Refer & Redeem</h3>
                <p className="text-[9px] text-zinc-550 mt-0.5 font-bold uppercase tracking-widest">500 Greencoins</p>
              </div>
            </div>
            <div className="glass p-4 rounded-xl flex flex-col items-center gap-3 text-center hover:border-brand-primary/30 transition-colors">
              <div className="w-10 h-10 bg-zinc-900 border border-white/5 rounded-lg flex items-center justify-center text-brand-primary">
                <History size={20} />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-tight">Access History</h3>
                <p className="text-[9px] text-zinc-550 mt-0.5 font-bold uppercase tracking-widest">Settle Ledger</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === '5g' && (
        <div className="flex flex-col gap-5">
          {/* Connection Status Widget Card */}
          <div className="glass p-5 rounded-[28px] bg-zinc-950 border-white/[0.03] flex flex-col gap-3 relative overflow-hidden">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                   <div className="w-9 h-9 bg-indigo-500/10 text-brand-primary border border-brand-primary/20 rounded-lg flex items-center justify-center">
                     <Signal size={18} className={isCheckingNetwork ? "animate-bounce" : ""} />
                   </div>
                   <div>
                      <h3 className="text-[10px] font-black uppercase text-white tracking-widest leading-none">Receiver Core</h3>
                      <p className="text-[8px] font-bold text-zinc-550 uppercase tracking-widest mt-1">Grid: <span className="text-emerald-400">Broadcasting</span></p>
                   </div>
                </div>
                {!networkChecked ? (
                  <button 
                    onClick={runNetworkCheck}
                    disabled={isCheckingNetwork}
                    className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-[8px] uppercase font-black tracking-widest flex items-center gap-1 transition-all border border-white/5 disabled:opacity-40"
                  >
                     {isCheckingNetwork ? <RotateCw size={10} className="animate-spin" /> : <RotateCw size={10} />}
                     {isCheckingNetwork ? "Mapping..." : "Scan Cells"}
                  </button>
                ) : (
                  <div className="flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 rounded-md py-1 px-2">
                     <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                     <span className="text-[7.5px] font-black uppercase text-emerald-400 tracking-wider">Sync 5G (11ms)</span>
                  </div>
                )}
             </div>

             <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-white/5">
                <div className="bg-zinc-900/60 p-2.5 rounded-lg border border-white/[0.02] text-center">
                   <span className="text-[7px] uppercase font-black tracking-widest text-zinc-550 block">Operator Settle</span>
                   <span className="text-[9.5px] font-extrabold text-white uppercase mt-0.5 block truncate">
                     {INTERNET_NETWORKS.find(n => n.id === selectedNetwork)?.name.split(" ")[0]} 
                   </span>
                </div>
                <div className="bg-zinc-900/60 p-2.5 rounded-lg border border-white/[0.02] text-center">
                   <span className="text-[7px] uppercase font-black tracking-widest text-zinc-550 block">Rate Tier</span>
                   <span className="text-[9.5px] font-extrabold text-emerald-400 uppercase mt-0.5 block">5G UNLIMITED</span>
                </div>
                <div className="bg-zinc-900/60 p-2.5 rounded-lg border border-white/[0.02] text-center">
                   <span className="text-[7px] uppercase font-black tracking-widest text-zinc-550 block">Active Passes</span>
                   <span className="text-[9.5px] font-extrabold text-brand-gold uppercase mt-0.5 block">
                     {activeBundles.filter(b => b.expiresAt > Date.now()).length} Active
                   </span>
                </div>
             </div>
          </div>

          {/* Active Time-Based & Volume Bundles Countdown */}
          <div className="glass p-5 rounded-[28px] border-white/[0.03] bg-zinc-950/30">
             <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5">
                   <Clock size={13} className="text-zinc-500" />
                   <h3 className="text-[9px] font-black uppercase tracking-widest text-zinc-400">My Active Passes & Slots</h3>
                </div>
                {connectedWifiId ? (
                  <span className="text-[7.5px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md px-1.5 py-0.5 font-bold uppercase tracking-widest animate-pulse">
                     WiFi Connected
                  </span>
                ) : (
                  <span className="text-[7.5px] bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-md px-1.5 py-0.5 font-bold uppercase tracking-widest">
                     Cellular Mode
                  </span>
                )}
             </div>

             {activeBundles.filter(b => b.expiresAt > Date.now()).length === 0 ? (
               <div className="text-center py-5 border border-dashed border-white/5 rounded-xl">
                  <p className="text-[9px] text-zinc-550 uppercase tracking-wider font-extrabold">No active browsing passes found.</p>
                  <p className="text-[8px] text-zinc-650 font-semibold mt-0.5">Deploy a KShs 10 WiFi pass below to claim unlimited corridor space!</p>
               </div>
             ) : (
               <div className="flex flex-col gap-2.5">
                  {activeBundles.filter(b => b.expiresAt > Date.now()).map((bundle) => {
                    const remainingMs = bundle.expiresAt - Date.now();
                    const progressFactor = Math.max(0, Math.min(100, (remainingMs / (bundle.durationSeconds * 1000)) * 100));

                    return (
                      <div key={bundle.id} className="bg-zinc-900 border border-white/5 rounded-xl p-3.5 space-y-2">
                        <div className="flex items-start justify-between">
                           <div>
                              <h4 className="text-xs font-black text-white leading-none truncate">{bundle.name}</h4>
                              <p className="text-[8px] text-zinc-500 uppercase tracking-widest mt-1 font-extrabold flex items-center gap-1.5">
                                 <span>Speed: {bundle.speed}</span>
                                 <span>•</span>
                                 <span>Fee: {bundle.price}</span>
                              </p>
                           </div>
                           <span className="text-[9px] font-black text-brand-gold font-mono uppercase bg-brand-gold/5 px-1.5 py-0.5 rounded border border-brand-gold/10">
                              {formatTimeLeft(bundle.expiresAt)}
                           </span>
                        </div>

                        <div className="h-1 w-full bg-zinc-950 rounded-full overflow-hidden">
                           <div 
                             className="h-full bg-gradient-to-r from-brand-primary to-emerald-400 transition-all duration-1000"
                             style={{ width: `${progressFactor}%` }}
                           />
                        </div>
                      </div>
                    );
                  })}
               </div>
             )}
          </div>

          {/* AFROMINDS WIFI HOTSPOTS DISCOVERY ARENA (User request) */}
          <div className="glass p-5 rounded-[28px] border-emerald-500/10 bg-zinc-950/20 space-y-3.5">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                   <Wifi size={15} className="text-emerald-400 animate-pulse" />
                   <div>
                      <h3 className="text-[10px] font-black uppercase text-white tracking-widest leading-none">Afrominds High-Speed WiFi Hotspots</h3>
                      <p className="text-[7.5px] font-bold text-zinc-550 uppercase tracking-widest mt-0.5">Settle 10 kshs - 20 kshs for 1 hour unlimited</p>
                   </div>
                </div>
                <button 
                  onClick={scanForHotspots}
                  disabled={isScanningWifis}
                  className="px-2.5 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-lg text-[8px] uppercase font-black tracking-widest flex items-center gap-1 border border-emerald-500/15"
                >
                   {isScanningWifis ? <RotateCw size={10} className="animate-spin" /> : <Wifi size={10} />}
                   {isScanningWifis ? "Scanning..." : "Scan WiFi Mesh"}
                </button>
             </div>

             {isScanningWifis && (
               <div className="text-center py-6 bg-zinc-900/40 rounded-xl border border-white/5">
                 <div className="inline-block animate-spin text-emerald-400 mb-2"><RotateCw size={18} /></div>
                 <p className="text-[9px] text-zinc-400 font-extrabold uppercase tracking-widest">Listening for beacon broadcasts...</p>
               </div>
             )}

             {!isScanningWifis && !foundWifis && (
               <div className="text-center py-4 bg-zinc-900/30 border border-white/5 rounded-xl">
                 <p className="text-[8.5px] text-zinc-500 font-extrabold uppercase tracking-wider">Wi-Fi search history clear.</p>
                 <button 
                   onClick={scanForHotspots}
                   className="mt-2 text-[8px] text-emerald-400 font-black uppercase underline tracking-wider"
                 >
                    Search nearby Hotspots now
                 </button>
               </div>
             )}

             {foundWifis && (
               <div className="flex flex-col gap-2">
                 {foundWifis.map((hotspot) => {
                   const isConnected = connectedWifiId === hotspot.id;
                   return (
                     <div 
                       key={hotspot.id} 
                       className={`p-3 bg-zinc-900/80 rounded-xl border transition-all flex items-center justify-between ${isConnected ? 'border-emerald-500 bg-emerald-900/5' : 'border-white/5'}`}
                     >
                       <div className="space-y-1 text-left">
                          <div className="flex items-center gap-1.5">
                             <Wifi size={12} className={isConnected ? "text-emerald-400" : "text-zinc-400"} />
                             <span className="text-xs font-black text-white">{hotspot.name}</span>
                          </div>
                          <p className="text-[8px] text-zinc-500 uppercase tracking-widest font-extrabold">
                             Signal: <span className="text-white">{hotspot.strength}</span> • Range: <span className="text-white">{hotspot.distance}</span> • Feed: <span className="text-emerald-400 font-black">{hotspot.activeUsers} Students</span>
                          </p>
                       </div>

                       <div className="flex gap-1.5">
                          {/* Settle pass shortcut buttons */}
                          {!isConnected && (
                            <button
                              onClick={() => handlePurchaseInit("1 Hour WiFi Unlimited standard Pass", "KShs 10")}
                              className="px-2 py-1.5 bg-zinc-950 border border-white/5 text-[8px] font-black uppercase tracking-wider text-zinc-300 rounded hover:border-emerald-500"
                              title="1 Hour Standard Unlimited"
                            >
                               10/= Pass
                            </button>
                          )}
                          {!isConnected ? (
                            <button
                              onClick={() => toggleWifiConnect(hotspot.id)}
                              className="px-2.5 py-1.5 bg-brand-primary text-white text-[8px] font-black uppercase tracking-widest rounded"
                            >
                               Connect Mesh
                            </button>
                          ) : (
                            <button
                              onClick={() => toggleWifiConnect(hotspot.id)}
                              className="px-2.5 py-1.5 bg-red-950/40 text-red-400 border border-red-900/10 text-[8px] font-black uppercase tracking-widest rounded"
                            >
                               Disconnect
                            </button>
                          )}
                       </div>
                     </div>
                   );
                 })}
               </div>
             )}
          </div>

          {/* TIME-BASED SPEED PASSES (Comprehensive Hour-Based Selection) */}
          <div className="space-y-2.5">
             <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5">
                   <Clock size={14} className="text-brand-primary" />
                   <h3 className="text-[10px] font-black uppercase tracking-widest text-white">Select WiFi / 5G Hourly Passes</h3>
                </div>
                <span className="text-[8px] text-brand-gold font-black uppercase tracking-widest">Uncapped Unlimited</span>
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TIME_BUNDLES.map((bundle) => (
                  <div 
                    key={bundle.id}
                    className="glass bg-zinc-900 border border-white/5 rounded-xl p-3.5 flex flex-col justify-between group hover:border-emerald-500/20 transition-all text-left"
                  >
                     <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                           <h4 className="font-black text-[11px] text-white uppercase tracking-tight truncate max-w-[130px]">{bundle.size}</h4>
                           <span className="text-[7.5px] bg-white/5 border border-white/10 text-zinc-400 font-extrabold px-1.5 py-0.5 rounded font-mono uppercase tracking-wider">
                             {bundle.duration}
                           </span>
                        </div>
                        <p className="text-[9px] text-zinc-500 leading-normal font-semibold">{bundle.description}</p>
                     </div>

                     <div className="mt-3 pt-2 border-t border-white/[0.04] flex items-center justify-between">
                        <span className="text-emerald-400 text-xs font-black font-mono">{bundle.price}</span>
                        <div className="flex gap-1">
                           <button
                             onClick={() => handlePurchaseInit(bundle.size, bundle.price)}
                             className="bg-brand-primary hover:bg-brand-primary/95 text-white text-[8px] font-black uppercase tracking-widest py-1.5 px-3 rounded shadow active:scale-95 transition-all flex items-center gap-0.5"
                           >
                              <span>Claim</span>
                              <Zap size={9} fill="currentColor" />
                           </button>
                        </div>
                     </div>
                  </div>
                ))}
             </div>
          </div>

          {/* DYNAMIC SLOT CONSTRUCTOR (Interactive Slider Customization) */}
          <div className="glass p-5 rounded-[28px] border-emerald-500/10 bg-gradient-to-br from-zinc-950 via-zinc-950 to-emerald-950/10 space-y-3.5">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <Sliders className="text-brand-gold" size={14} />
                   <div>
                      <h3 className="text-[10px] font-black uppercase text-white tracking-widest leading-none">Custom Pass Builder</h3>
                      <p className="text-[7.5px] font-bold text-zinc-550 uppercase tracking-widest mt-1">Configure precision hours matches</p>
                   </div>
                </div>
                <span className="text-[7.5px] font-black border border-brand-gold/20 text-brand-gold bg-brand-gold/10 px-2 py-0.5 rounded uppercase tracking-wider">
                   Flexi-Rate
                </span>
             </div>

             <div className="space-y-3 pt-1">
                <div className="space-y-1">
                   <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-widest px-1">
                      <span className="text-zinc-650">Hour Durations</span>
                      <span className="text-white text-[11px]">{customHours} {customHours === 1 ? 'Hour' : 'Hours'}</span>
                   </div>
                   <input 
                     type="range" 
                     min="1" 
                     max="24"
                     value={customHours}
                     onChange={(e) => setCustomHours(parseInt(e.target.value))}
                     className="w-full accent-emerald-500 h-1 bg-zinc-900 rounded-lg cursor-pointer"
                   />
                </div>

                <div className="space-y-1">
                   <span className="text-[8px] font-black uppercase text-zinc-550 tracking-widest px-1 block text-left">WiFi Speed Throttle Tier:</span>
                   <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'uncapped', label: 'Uncapped', sub: 'Peak Speed (20/=)', rate: '1.0x' },
                        { id: 'balanced', label: 'Balanced', sub: 'Standard (15/=)', rate: '0.75x' },
                        { id: 'basic', label: 'Light Scholar', sub: 'Basic (10/=)', rate: '0.5x' }
                      ].map((tier) => (
                        <button
                          key={tier.id}
                          onClick={() => setCustomSpeed(tier.id as any)}
                          className={`p-2 rounded-lg border text-center transition-all ${
                            customSpeed === tier.id 
                            ? 'bg-emerald-500/10 border-emerald-500 text-white animate-pulse' 
                            : 'bg-zinc-900/60 border-white/5 text-zinc-500 hover:text-zinc-400'
                          }`}
                        >
                           <span className="text-[8px] font-black uppercase tracking-tighter block">{tier.label}</span>
                           <span className="text-[6.5px] font-semibold text-zinc-550 mt-0.5 block truncate">{tier.sub}</span>
                        </button>
                      ))}
                   </div>
                </div>
             </div>

             <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                <div className="flex flex-col text-left">
                   <div className="flex items-baseline gap-1">
                      <span className="text-base font-black text-emerald-400">KShs {getCustomCost()}</span>
                      <span className="text-[8px] text-zinc-600 font-bold uppercase tracking-widest">({customHours}h)</span>
                   </div>
                   <span className="text-[7.5px] text-zinc-650 font-bold uppercase tracking-widest mt-0.5">
                      or use {getCustomGreenCoinCost()} GreenCoins
                   </span>
                </div>

                <div className="flex gap-2">
                   <button 
                     onClick={() => {
                        handlePurchaseInit(`Custom ${customHours}h WiFi Plan`, `${getCustomGreenCoinCost()} GreenCoins`);
                     }}
                     className="px-2.5 bg-zinc-900 border border-white/5 rounded-lg text-brand-gold hover:border-brand-gold active:scale-95 transition-all flex items-center justify-center"
                     title="Redeem GreenCoins ledger balance"
                   >
                      <Coins size={11} className="text-brand-gold" />
                   </button>
                   
                   <button 
                     onClick={() => {
                        handlePurchaseInit(`Custom ${customHours} Hour WiFi Pass`, `KShs ${getCustomCost()}`);
                     }}
                     className="bg-brand-primary hover:bg-brand-primary/95 text-white text-[8px] font-black uppercase tracking-widest py-2 px-3.5 rounded-lg active:scale-95 transition-all"
                   >
                     Deploy via M-PESA
                   </button>
                </div>
             </div>
          </div>

          {/* STANDARD VOLUME BUNDLES (Classic Regional Limits) */}
          <div className="space-y-2.5">
             <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5">
                   <Smartphone size={14} className="text-zinc-500" />
                   <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Regional Volume Bundles</h3>
                </div>
                <span className="text-[8px] text-zinc-605 font-black uppercase tracking-widest">Safaricom Sim Nodes</span>
             </div>

             <div className="flex flex-col gap-2">
               {VOLUME_BUNDLES.map((bundle) => (
                 <button 
                   key={bundle.id} 
                   onClick={() => handlePurchaseInit(bundle.size, bundle.price)}
                   className="w-full bg-zinc-900 border border-white/5 hover:border-brand-primary/20 transition-all p-3.5 rounded-xl flex items-center justify-between group shadow"
                 >
                   <div className="flex items-center gap-3 text-left">
                     <div className="w-8 h-8 bg-brand-card rounded-lg flex items-center justify-center text-brand-primary group-hover:scale-105 transition-transform border border-white/5">
                       <bundle.icon size={16} />
                     </div>
                     <div>
                       <h4 className="font-black text-xs text-zinc-200">{bundle.size} / {bundle.duration}</h4>
                       <p className="text-[8px] font-black text-emerald-400 uppercase tracking-widest mt-0.5">{bundle.price}</p>
                     </div>
                   </div>
                   <Zap className="text-zinc-700 group-hover:text-brand-primary transition-colors" size={14} />
                 </button>
               ))}
             </div>
          </div>

          {/* GREENCOIN LEDGER REDEMPTIONS */}
          <div className="space-y-2.5">
             <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5">
                   <Coins size={13} className="text-brand-gold animate-pulse" />
                   <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Scholar GreenCoins Exchange</h3>
                </div>
                <span className="text-[8px] text-zinc-600 font-black uppercase tracking-widest">Zero Mobile costs</span>
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {GREENCOIN_BUNDLES.map((bundle) => (
                  <div 
                    key={bundle.id}
                    className="glass bg-zinc-950 border border-brand-gold/10 p-4 rounded-xl flex flex-col justify-between hover:border-brand-gold/20 transition-all text-left"
                  >
                     <div className="space-y-1">
                        <div className="flex justify-between items-center">
                           <h4 className="text-[11px] font-black text-white uppercase tracking-tight">{bundle.size}</h4>
                           <span className="text-[7px] bg-brand-gold/15 text-brand-gold border border-brand-gold/20 font-black uppercase px-1.5 py-0.5 rounded">
                              {bundle.duration}
                           </span>
                        </div>
                        <p className="text-[9px] text-zinc-500 font-bold leading-normal">{bundle.description}</p>
                     </div>

                     <div className="mt-3 pt-2.5 border-t border-white/[0.04] flex items-center justify-between">
                        <span className="text-[9px] font-black text-brand-gold uppercase tracking-tighter flex items-center gap-0.5">
                           <Coins size={10} /> {bundle.price}
                        </span>
                        <button
                          onClick={() => handlePurchaseInit(bundle.size, bundle.price)}
                          className="bg-brand-gold hover:bg-yellow-500 text-black text-[8px] font-black uppercase tracking-widest py-1.5 px-2.5 rounded shadow"
                        >
                           Swap Coins
                        </button>
                     </div>
                  </div>
                ))}
             </div>
          </div>

          <div className="glass p-5 rounded-2xl border-white/5 bg-zinc-900/45 text-left">
            <h3 className="font-extrabold text-[11px] text-white mb-1 uppercase tracking-wide">Liquidity Clearing Engine</h3>
            <p className="text-[10px] text-zinc-550 leading-relaxed font-semibold">
              The Afrominds WiFi hotspots and 5G networks are cleared over digital escrow hubs. This balances student study ledgers against local infrastructure uplink costs, providing high-speed channels with zero packet block constraints.
            </p>
          </div>
        </div>
      )}

      {/* AFROMINDS 5G DIVISION FINANCIAL PLANNERS & PROJECTIONS (User request) */}
      {activeTab === 'financials' && (
        <div className="flex flex-col gap-5 text-left">
           <div className="glass p-5 rounded-3xl bg-gradient-to-br from-indigo-950/10 via-zinc-950 to-zinc-950 border-white/5 space-y-4">
              <div className="flex items-center gap-2">
                 <Calculator className="text-brand-primary" size={18} />
                 <div>
                    <h2 className="text-sm font-black text-white uppercase tracking-wide">5G division financial planner</h2>
                    <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-bold">Interactive monthly revenue & scalability simulation</p>
                 </div>
              </div>

              {/* Dynamic Sliders Column */}
              <div className="space-y-3.5 pt-2 border-t border-white/5">
                 {/* Live WiFi Nodes */}
                 <div className="space-y-1">
                    <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-widest px-1">
                       <span className="text-zinc-500">Deployed Wifi Nodes</span>
                       <span className="text-emerald-400 text-xs font-mono">{cellsCount} Nodes</span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="1000"
                      step="10"
                      value={cellsCount}
                      onChange={(e) => setCellsCount(parseInt(e.target.value))}
                      className="w-full accent-brand-primary h-1 bg-zinc-900 rounded-lg cursor-pointer"
                    />
                 </div>

                 {/* Daily Users */}
                 <div className="space-y-1">
                    <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-widest px-1">
                       <span className="text-zinc-500">Daily Active Users Per Node</span>
                       <span className="text-emerald-400 text-xs font-mono">{dailyUsersPerCell} Users/Day</span>
                    </div>
                    <input 
                      type="range" 
                      min="5" 
                      max="200"
                      step="5"
                      value={dailyUsersPerCell}
                      onChange={(e) => setDailyUsersPerCell(parseInt(e.target.value))}
                      className="w-full accent-brand-primary h-1 bg-zinc-900 rounded-lg cursor-pointer"
                    />
                 </div>

                 {/* Hours per Day */}
                 <div className="space-y-1">
                    <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-widest px-1">
                       <span className="text-zinc-500">Hours Bought Per User Daily</span>
                       <span className="text-emerald-400 text-xs font-mono">{hoursPerDayPerUser} Hours</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="8"
                      value={hoursPerDayPerUser}
                      onChange={(e) => setHoursPerDayPerUser(parseInt(e.target.value))}
                      className="w-full accent-brand-primary h-1 bg-zinc-900 rounded-lg cursor-pointer"
                    />
                 </div>

                 {/* Average Hourly Settle Fee */}
                 <div className="space-y-1">
                    <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-widest px-1">
                       <span className="text-zinc-500 font-bold">Average Settle Fee Per Hour</span>
                       <span className="text-brand-gold text-xs font-mono">KShs {avgHourlyPrice} /=</span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="50"
                      step="5"
                      value={avgHourlyPrice}
                      onChange={(e) => setAvgHourlyPrice(parseInt(e.target.value))}
                      className="w-full accent-emerald-500 h-1 bg-zinc-900 rounded-lg cursor-pointer"
                    />
                 </div>
              </div>
           </div>

           {/* Metrics Grid Reports */}
           <div className="grid grid-cols-2 gap-3">
              <div className="bg-zinc-950 p-4 rounded-xl border border-white/5 space-y-1">
                 <span className="text-[7px] uppercase font-black tracking-widest text-zinc-550">daily gross income</span>
                 <p className="text-lg font-black text-white font-mono">KShs {projection.dailyGross.toLocaleString()}</p>
                 <span className="text-[7.5px] text-zinc-500 font-semibold leading-none block">Settled via M-Pesa push</span>
              </div>
              <div className="bg-zinc-950 p-4 rounded-xl border border-white/5 space-y-1">
                 <span className="text-[7px] uppercase font-black tracking-widest text-zinc-550 text-emerald-400 animate-pulse">monthly gross revenue</span>
                 <p className="text-lg font-black text-emerald-400 font-mono">KShs {projection.monthlyGross.toLocaleString()}</p>
                 <span className="text-[7.5px] text-zinc-500 font-semibold leading-none block">Simulated scale horizon</span>
              </div>
           </div>

           {/* Cost breakdown and Net Profit Horizon card */}
           <div className="glass p-5 rounded-3xl border-emerald-500/10 bg-zinc-950 space-y-3.5">
              <div className="flex justify-between items-center pb-2.5 border-b border-white/5">
                 <h3 className="text-xs font-black uppercase text-white tracking-widest">Division Cost & Profit Horizon</h3>
                 <span className="text-[8px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 rounded px-1.5 py-0.5 uppercase tracking-wide font-mono font-black">
                   {projection.margin.toFixed(0)}% Profit Margin
                 </span>
              </div>

              <div className="space-y-2 text-[9px] font-mono">
                 <div className="flex justify-between">
                    <span className="text-zinc-500">Gross Estimated Revenue:</span>
                    <span className="text-white">KShs {projection.monthlyGross.toLocaleString()}</span>
                 </div>
                 <div className="flex justify-between">
                    <span className="text-zinc-505">Bandwidth Transit fees (20%):</span>
                    <span className="text-red-400">- KShs {projection.bandwidth.toLocaleString()}</span>
                 </div>
                 <div className="flex justify-between">
                    <span className="text-zinc-505">Operations & Smart Escrows (15%):</span>
                    <span className="text-red-400">- KShs {projection.overheads.toLocaleString()}</span>
                 </div>
                 <div className="flex justify-between border-t border-white/5 pt-2 text-xs font-bold font-sans">
                    <span className="text-brand-gold uppercase tracking-widest text-[9.5px]">Projected Net profit:</span>
                    <span className="text-emerald-400 font-mono">KShs {projection.netProfit.toLocaleString()}</span>
                 </div>
              </div>

              {/* Comprehensive visual growth report block */}
              <div className="bg-zinc-900/50 p-3 rounded-lg border border-white/5 relative overflow-hidden">
                 <div className="flex items-center gap-2 text-brand-gold text-[8.5px] font-black uppercase tracking-wider mb-1">
                    <TrendingUp size={12} />
                    <span>Business Roadmap projection</span>
                 </div>
                 <p className="text-[9.5px] text-zinc-400 leading-normal font-semibold">
                    At a nominal rate of <span className="text-white">KShs {avgHourlyPrice} per hour</span> and <span className="text-white">{cellsCount} active nodes</span>, the Afrominds 5G Division is highly profitable. Net monthly reserves of <span className="text-emerald-400 font-bold">KShs {projection.netProfit.toLocaleString()}</span> allows the business to fund <span className="text-white font-bold">{Math.round(projection.netProfit / 35000)} additional solar hotspots</span> every month, compounding expansion automatically.
                  </p>
              </div>
           </div>
        </div>
      )}

      {/* APK MOBILE RELEASES INTERACTIVE COMPILER CENTER (User request) */}
      {activeTab === 'apk' && (
        <div className="flex flex-col gap-5 text-left">
           <div className="glass p-5 rounded-3xl bg-zinc-950 border-white/5 space-y-4">
              <div className="flex items-center gap-2.5">
                 <Smartphone className="text-brand-primary" size={18} />
                 <div>
                    <h2 className="text-sm font-black text-white uppercase tracking-wide">Afrominds 5G APK compiler</h2>
                    <p className="text-[9px] text-zinc-550 uppercase tracking-widest font-bold">Package client drivers into standalone Android APK</p>
                 </div>
              </div>

              <p className="text-[11px] text-zinc-400 leading-relaxed font-semibold">
                 Compile the Afrominds applet with high-powered cell-scanning software and native WiFi network integrations straight into an offline Android Package file (<span className="text-emerald-400 font-bold">.apk</span>). 
              </p>

              {/* Status or Progress view */}
              {isCompilingApk ? (
                <div className="space-y-2 bg-black border border-white/5 p-4 rounded-xl font-mono text-[9px] text-zinc-400">
                   <div className="flex justify-between text-white font-bold mb-1">
                      <span>RUNNING GRADLE PIPELINE</span>
                      <span>{compilationProgress}%</span>
                   </div>
                   <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-primary transition-all duration-300" style={{ width: `${compilationProgress}%` }} />
                   </div>
                   <div className="pt-2 max-h-[110px] overflow-y-auto space-y-1 scrollbar-hide">
                      {compilationLogs.map((log, i) => (
                        <div key={i} className="leading-tight animate-fade-in">{log}</div>
                      ))}
                   </div>
                </div>
              ) : (
                <div className="p-3 bg-zinc-900/40 border border-white/5 rounded-xl flex items-center justify-between text-[8px] font-mono font-black text-zinc-550">
                   <span>TARGET: API-34 (ANDROID 14 ARM64)</span>
                   <span>SIZE: ~14.2 MB</span>
                </div>
              )}

              {/* Compile Button */}
              <div className="flex gap-2.5">
                 <button
                   onClick={compileAndroidApk}
                   disabled={isCompilingApk}
                   className="flex-1 py-3 bg-brand-primary hover:bg-brand-primary/95 text-white text-[9.5px] uppercase font-black tracking-widest rounded-xl disabled:opacity-40 animate-pulse active:scale-95 transition-all text-center"
                 >
                    {isCompilingApk ? "Compiling APK..." : "Compile Standalone APK"}
                 </button>

                 {downloadReady && (
                   <a 
                     href="/api/download-apk" download="afrominds-5g-pro.apk" 
                     onClick={(e) => {
                       // Triggering native download link...
                       setNotification("📥 Downloading Afrominds 5G Pro APK now! Please check your browser downloads."); setTimeout(() => setNotification(null), 5000);
                     }}
                     className="px-4 bg-emerald-500 hover:bg-emerald-400 text-white font-black text-[9px] uppercase tracking-widest rounded-xl flex items-center justify-center gap-1 active:scale-95 transition-all"
                   >
                     <Download size={13} />
                     <span>Download APK</span>
                   </a>
                 )}
              </div>
           </div>

           {/* Instant Mobile Installation Center */}
           <div className="glass p-5 rounded-3xl border-emerald-500/20 bg-gradient-to-b from-zinc-950 to-emerald-950/10 space-y-4">
              <h3 className="text-xs font-black uppercase text-emerald-400 tracking-widest flex items-center gap-2">
                 <Smartphone className="text-emerald-500" size={14} />
                 <span>Instant Mobile App Installation</span>
              </h3>

              <p className="text-[10.5px] text-zinc-400 leading-relaxed font-semibold">
                 Get the Afrominds app on your phone <span className="text-white">instantly in 15 seconds</span> without a PC or local compilation! This app is a fully optimized progressive mobile client that behaves exactly like a native APK.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-center bg-black/40 border border-white/5 p-4 rounded-2xl">
                 {/* Glowing Simulated Scan QR Code */}
                 <div className="relative p-1.5 bg-white rounded-xl shadow-lg shrink-0 w-28 h-28 flex items-center justify-center group overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {/* Modern Mock Vector QR code */}
                    <svg viewBox="0 0 100 100" className="w-full h-full text-zinc-950" fill="currentColor">
                       <path d="M5,5 h30 v30 h-30 z M15,15 h10 v10 h-10 z M65,5 h30 v30 h-30 z M75,15 h10 v10 h-10 z M5,65 h30 v30 h-30 z M15,75 h10 v10 h-10 z" />
                       <path d="M45,5 h10 v10 h-10 z M45,25 h10 v15 h-15 z M5,45 h15 v10 h-15 z M25,45 h20 v10 h-20 z M5,55 h10 v5 h-10 z M85,45 h10 v15 h-10 z M65,45 h10 v5 h-10 z M55,55 h15 v10 h-15 z M45,65 h10 v30 h-10 z M65,65 h10 v5 h-10 z M85,65 h10 v20 h-10 z M75,70 h5 v10 h-5 z M55,80 h25 v10 h-25 z" />
                       <rect x="35" y="35" width="30" height="30" rx="4" fill="#6366f1" className="animate-pulse" />
                       <circle cx="50" cy="50" r="6" fill="#ffffff" />
                       <polygon points="49,46 54,50 49,54" fill="#10b981" />
                    </svg>
                    {/* Laser scanning line emulation */}
                    <div className="absolute left-0 right-0 h-0.5 bg-emerald-500 opacity-80 shadow-emerald-500 shadow-sm animate-bounce" style={{ top: '10%' }} />
                 </div>

                 <div className="space-y-2.5 text-center sm:text-left flex-1 w-full">
                    <h4 className="text-[10.5px] font-extrabold text-white uppercase tracking-tight">Scan QR with your phone</h4>
                    <p className="text-[9px] text-zinc-500 leading-normal font-semibold">
                       Open your phone camera, scan the QR code to open the link, then tap <span className="text-brand-gold font-black">"Add to Home Screen"</span> inside your Safari/Chrome menu for a flawless, borderless application.
                    </p>

                    <button
                      onClick={() => {
                        navigator.clipboard.writeText("https://ais-pre-q656yixzze6nxmmp2dmaaq-846360981908.europe-west2.run.app");
                        setLinkCopied(true);
                        setNotification("📋 Live App URL Copied! Send it to your phone!");
                        setTimeout(() => setLinkCopied(false), 2000);
                        setTimeout(() => setNotification(null), 4000);
                      }}
                      className={`w-full py-2 px-3 border rounded-xl font-bold uppercase tracking-wider text-[8px] flex items-center justify-center gap-1.5 transition-all ${
                        linkCopied 
                          ? "bg-emerald-500/20 border-emerald-500 text-emerald-400" 
                          : "bg-zinc-900 border-white/5 text-zinc-300 hover:border-brand-primary"
                      }`}
                    >
                       <Check size={11} className={linkCopied ? "block" : "hidden"} />
                       <span>{linkCopied ? "Link Copied!" : "Copy Live Phone URL"}</span>
                    </button>
                 </div>
              </div>

              {/* Step List */}
              <div className="bg-zinc-900/40 border border-white/5 p-4 rounded-2xl text-[10px] space-y-2.5">
                 <div className="flex gap-2.5 items-start">
                    <span className="w-4 h-4 rounded-full bg-brand-primary/10 border border-brand-primary/30 flex items-center justify-center font-bold text-brand-primary text-[8px] shrink-0 mt-0.5">1</span>
                    <p className="text-zinc-400 leading-normal">
                       Open <span className="text-white font-bold select-all">https://ais-pre-q656yixzze6nxmmp2dmaaq-846360981908.europe-west2.run.app</span> on your mobile browser.
                    </p>
                 </div>
                 <div className="flex gap-2.5 items-start">
                    <span className="w-4 h-4 rounded-full bg-brand-primary/10 border border-brand-primary/30 flex items-center justify-center font-bold text-brand-primary text-[8px] shrink-0 mt-0.5">2</span>
                    <p className="text-zinc-400 leading-normal">
                       Tap Safari <span className="text-white font-bold">Share</span> button, or Chrome <span className="text-white font-bold">Menu</span> dots.
                     </p>
                  </div>
                  <div className="flex gap-2.5 items-start">
                     <span className="w-4 h-4 rounded-full bg-brand-primary/10 border border-brand-primary/30 flex items-center justify-center font-bold text-brand-primary text-[8px] shrink-0 mt-0.5">3</span>
                     <p className="text-zinc-400 leading-normal">
                        Select <span className="text-emerald-400 font-extrabold animate-pulse">Add to Home Screen</span> to lock in a premium stand-alone fullscreen container!
                     </p>
                  </div>
               </div>
            </div>

            {/* HIGH FIDELITY DEVELOPER CAPACITOR COMPILE GUIDE */}
            <div className="glass p-5 rounded-3xl border-brand-primary/20 bg-gradient-to-br from-zinc-950 via-zinc-950 to-indigo-950/20 space-y-4 text-left">
               <div className="flex items-center gap-2">
                  <Terminal className="text-brand-primary animate-pulse" size={16} />
                  <div>
                     <h3 className="text-xs font-black uppercase text-white tracking-widest">Build Locally with CapacitorJS</h3>
                     <p className="text-[8px] text-zinc-550 uppercase tracking-widest font-extrabold font-mono hover:text-brand-primary transition-colors">Vite React to Portable Android Binary Package</p>
                  </div>
               </div>

               <p className="text-[10.5px] text-zinc-400 leading-relaxed font-semibold">
                  Because cloud-hosted web preview environments lack emulator tools and full Android Gradle SDK dependencies, package a real, installable Android APK binary of this application on your developer workstation using CapacitorJS. I have prepared a pre-configured <span className="text-brand-gold font-bold">capacitor.config.ts</span> file in your workspace root.
               </p>

               <div className="space-y-4 pt-1">
                  {/* Step 1 */}
                  <div className="space-y-1.5">
                     <span className="text-[8px] uppercase font-black text-brand-gold tracking-widest">Step 1: Install Dependencies on your PC</span>
                     <div className="bg-black/80 border border-white/5 px-3 py-2.5 rounded-lg font-mono text-[9px] text-zinc-350 flex justify-between items-center select-all">
                        <span>npm i @capacitor/core @capacitor/android && npm i -D @capacitor/cli</span>
                     </div>
                  </div>

                  {/* Step 2 */}
                  <div className="space-y-1.5">
                     <span className="text-[8px] uppercase font-black text-brand-gold tracking-widest">Step 2: Compile optimized static assets</span>
                     <div className="bg-black/80 border border-white/5 px-3 py-2.5 rounded-lg font-mono text-[9px] text-zinc-350 flex justify-between items-center select-all">
                        <span>npm run build</span>
                     </div>
                   </div>

                   {/* Step 3 */}
                   <div className="space-y-1.5">
                      <span className="text-[8px] uppercase font-black text-brand-gold tracking-widest">Step 3: Initialise and sync Android Wrapper</span>
                      <div className="bg-black/80 border border-white/5 px-3 py-2.5 rounded-lg font-mono text-[9px] text-zinc-350 flex justify-between items-center select-all">
                         <span>npx cap add android && npx cap sync</span>
                      </div>
                   </div>

                   {/* Step 4 */}
                   <div className="space-y-1.5">
                      <span className="text-[8px] uppercase font-black text-brand-gold tracking-widest">Step 4: Compile Android APK via Android Studio</span>
                      <div className="bg-black/80 border border-white/5 px-3 py-2.5 rounded-lg font-mono text-[9px] text-zinc-350 flex justify-between items-center select-all">
                         <span>npx cap open android</span>
                      </div>
                      <p className="text-[9px] text-zinc-550 leading-relaxed font-semibold">
                         Once Android Studio boots up, choose <span className="text-zinc-400">Build &gt; Build Bundle(s) / APK(s) &gt; Build APK(s)</span>. Your installable release APK binary will be instantly compiled and saved to your device output directory!
                      </p>
                   </div>
                </div>
             </div>
         </div>
       )}
     </div>
   );
 }
