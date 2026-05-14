import React, { useState } from 'react';
import { 
  Zap, 
  TrendingUp, 
  ArrowRight, 
  Wallet, 
  Building2, 
  ShieldCheck, 
  ChevronRight, 
  CheckCircle2, 
  Bell, 
  Landmark,
  PlusCircle,
  ReceiptText,
  ArrowLeftRight,
  Headphones,
  Info,
  IndianRupee,
  AlertTriangle,
  UserPlus,
  Share2,
  RefreshCw,
  Flame,
  PartyPopper,
  Shield,
  Compass,
  LayoutDashboard,
  BarChartBig,
  Lock,
  User,
  X,
  HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Shared Components ---

const GlassCard = ({ children, className = "", glow = false, ...props }: { children: React.ReactNode, className?: string, glow?: boolean, [key: string]: any }) => (
  <div className={`glass-card rounded-xl p-6 ${glow ? 'growth-glow' : ''} ${className}`} {...props}>
    {children}
  </div>
);

const GrowthButton = ({ children, onClick, variant = 'primary', className = "" }: { children: React.ReactNode, onClick?: () => void, variant?: 'primary' | 'ghost', className?: string }) => {
  const baseStyles = "font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95";
  const variants = {
    primary: "bg-primary text-on-primary hover:bg-opacity-90 shadow-lg shadow-primary/20",
    ghost: "border border-white/10 text-on-surface hover:bg-white/5"
  };
  
  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

// --- Views ---

export const LandingView = ({ onCalculate }: { onCalculate: () => void }) => (
  <div className="space-y-12">
    {/* Hero Section */}
    <section className="text-center md:text-left md:flex md:items-center md:gap-12 py-8">
      <div className="md:w-1/2">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary mb-6 border border-primary/20"
        >
          <Zap size={16} fill="currentColor" />
          <span className="text-xs font-bold uppercase tracking-widest">Zero friction entry</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display text-4xl md:text-6xl font-bold text-on-surface mb-6 leading-tight"
        >
          Institutional Wealth, <br/>
          <span className="text-primary">Zero Effort.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-on-surface-variant mb-8 max-w-xl"
        >
          Experience high-performance wealth building with our curated fixed-income marketplace. No account needed to explore.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
        >
          <GrowthButton onClick={onCalculate}>
            Calculate my returns
            <TrendingUp size={20} />
          </GrowthButton>
          <GrowthButton variant="ghost">
            How it works
          </GrowthButton>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="hidden md:block md:w-1/2 relative"
      >
        <div className="absolute -inset-4 bg-primary/10 blur-[100px] rounded-full"></div>
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAM5UDDZPN-dj15jYDNzhEB40kBU3HqoROVe5D79ATyNjtbnCbjYdU6kBlmPPQGjSCXQ3HxNDxyVp4peDEaNQieQfbU5ZAi4CYMmzJqGbDN6_vDEXENKF2_mWviwgIepvc6B7FxblnMqDlcnG3SncQr_Z7K3d6dGmeWtOV-IhXvymNL7a6TEJmydltrDeVGr1K4t8VoMAkfRRFyhswpCZz6TvK56VmodEjaiHCcZSUzwlHmC6vXdSqm9Gw8cFl7H1yBqwfYZTFzHA" 
          alt="Financial Dashboard Visualization" 
          className="relative z-10 rounded-2xl border border-white/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" 
        />
      </motion.div>
    </section>

    {/* Rate Radar Section */}
    <section>
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="font-display text-2xl font-semibold text-on-surface">Rate Radar</h2>
          <p className="text-sm text-on-surface-variant">Live institutional-grade FD yields</p>
        </div>
        <button className="text-primary text-xs font-bold flex items-center gap-1 hover:underline uppercase tracking-wider">
          View All <ChevronRight size={14} />
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { name: "Bajaj Finance", rate: "7.85%", rating: "AAA Rated • Stable", icon: Wallet, color: "primary", top: true },
          { name: "HDFC Bank", rate: "7.40%", rating: "Tier 1 Capital • Trusted", icon: Building2 },
          { name: "SBI", rate: "7.10%", rating: "Govt Backed • Safe", icon: ShieldCheck },
        ].map((fd, i) => (
          <motion.div
            key={fd.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <GlassCard className="h-full flex flex-col justify-between" glow={fd.top}>
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-surface-container rounded-lg flex items-center justify-center border border-white/5">
                    <fd.icon className={fd.top ? "text-primary" : "text-on-surface-variant"} />
                  </div>
                  {fd.top && (
                    <span className="bg-primary/20 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">Top Pick</span>
                  )}
                </div>
                <h3 className="font-display text-lg font-semibold text-on-surface mb-1">{fd.name}</h3>
                <p className="text-sm text-on-surface-variant mb-4">{fd.rating}</p>
              </div>
              <div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className={`font-display text-3xl font-bold ${fd.top ? 'text-primary' : 'text-on-surface'}`}>{fd.rate}</span>
                  <span className="text-xs font-semibold text-on-surface-variant">p.a.</span>
                </div>
                <button className="w-full bg-surface-container-highest text-on-surface text-xs font-bold py-3 rounded-lg hover:bg-primary hover:text-on-primary transition-all uppercase tracking-widest">
                  Invest Now
                </button>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Zero Friction Callout */}
    <section>
      <GlassCard className="overflow-hidden relative p-8 md:p-12">
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-primary/5 to-transparent pointer-events-none"></div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold text-on-surface mb-4">Start Growing in <span className="text-primary">60 Seconds</span></h2>
            <p className="text-on-surface-variant mb-6">
              We've removed the hurdles. Digital KYC, instant allocation, and paperless redemption. Your wealth, unchained.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[ "No Paperwork", "Instant KYC", "SEC-Grade Security", "Direct Banking" ].map((text) => (
                <div key={text} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-primary-container" fill="currentColor" fillOpacity={0.2} />
                  <span className="text-xs font-bold uppercase tracking-wider">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="shrink-0 flex justify-center">
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle cx="80" cy="80" r="70" fill="transparent" stroke="var(--color-surface-container-highest)" strokeWidth="10" />
                <circle cx="80" cy="80" r="70" fill="transparent" stroke="var(--color-primary)" strokeWidth="10" strokeDasharray="440" strokeDashoffset="44" strokeLinecap="round" />
              </svg>
              <div className="text-center">
                <span className="block font-display text-4xl font-bold text-primary">92</span>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Wealth Score</span>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  </div>
);

export const DashboardView = () => (
  <div className="space-y-8 max-w-4xl mx-auto">
    <header>
      <h1 className="font-display text-2xl font-semibold text-on-surface">Good morning, Priya</h1>
      <p className="text-sm text-on-surface-variant">Your wealth is growing steadily today.</p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
      {/* FD Score Section */}
      <GlassCard className="md:col-span-5 flex flex-col items-center justify-center relative glow-soft" glow>
        <button className="absolute top-4 right-4 text-on-surface-variant/40"><Info size={20} /></button>
        <span className="absolute top-4 left-6 text-[10px] font-bold text-on-surface-variant tracking-[0.2em]">FD SCORE</span>
        
        <div className="relative w-44 h-44 flex items-center justify-center mt-4">
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle cx="88" cy="88" r="75" fill="transparent" stroke="var(--color-surface-container-highest)" strokeWidth="8" />
            <circle cx="88" cy="88" r="75" fill="transparent" stroke="var(--color-primary)" strokeWidth="8" strokeDasharray="471" strokeDashoffset="117" strokeLinecap="round" />
          </svg>
          <div className="text-center">
            <span className="block font-display text-4xl font-bold text-primary">742</span>
            <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full uppercase">Excellent</span>
          </div>
        </div>
        <p className="mt-6 text-xs text-on-surface-variant">Top 5% of investors this month</p>
      </GlassCard>

      {/* Stats Section */}
      <div className="md:col-span-7 space-y-4">
        <GlassCard className="flex justify-between items-center border-l-4 border-primary">
          <div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Total Corpus</p>
            <h2 className="font-display text-3xl font-bold mt-1">₹4,50,000</h2>
          </div>
          <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary">
            <Wallet size={24} />
          </div>
        </GlassCard>

        <GlassCard className="flex justify-between items-center">
          <div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Interest Earned</p>
            <div className="flex items-baseline gap-2 mt-1">
              <h2 className="font-display text-3xl font-bold text-primary">₹22,400</h2>
              <span className="text-xs font-bold text-primary flex items-center gap-0.5">
                <TrendingUp size={14} /> 8.4%
              </span>
            </div>
          </div>
          <div className="w-14 h-14 bg-surface-container-highest rounded-full flex items-center justify-center text-on-surface-variant">
            <IndianRupee size={24} />
          </div>
        </GlassCard>
      </div>

      {/* Alert Section */}
      <div className="md:col-span-12">
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-5 flex flex-col sm:flex-row items-center gap-4">
          <div className="bg-red-500/20 p-3 rounded-xl text-red-400 shrink-0">
            <AlertTriangle size={24} />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h4 className="font-semibold text-on-surface">SBI FD matures in 7 days</h4>
            <p className="text-sm text-on-surface-variant">Plan your reinvestment now to avoid losing interest. Rates are up by 0.5% this week.</p>
          </div>
          <button className="bg-primary text-on-primary px-6 py-2 rounded-lg font-bold text-xs uppercase tracking-wider active:scale-95 transition-all">
            REINVEST
          </button>
        </div>
      </div>

      {/* Growth Shortcuts */}
      <section className="md:col-span-12 mt-4">
        <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em] mb-4">Growth Shortcuts</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "New FD", icon: PlusCircle },
            { label: "Statements", icon: ReceiptText },
            { label: "Compare", icon: ArrowLeftRight },
            { label: "Advisory", icon: Headphones },
          ].map((item) => (
            <div key={item.label} className="glass-card p-4 rounded-xl flex flex-col items-center gap-2 hover:bg-surface-container-highest transition-all cursor-pointer border border-white/5">
              <item.icon className="text-primary" size={20} />
              <span className="text-xs font-bold">{item.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  </div>
);

export const VaultView = () => (
  <div className="space-y-8 max-w-2xl mx-auto">
    <header className="space-y-2">
      <h2 className="font-display text-2xl font-semibold text-on-surface">Family Vault</h2>
      <p className="text-on-surface-variant">Growing collective wealth through institutional-grade precision.</p>
    </header>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <GlassCard className="relative overflow-hidden flex flex-col justify-between glow-soft" glow>
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-primary/10 blur-[60px]"></div>
        <div>
          <p className="text-[10px] font-bold uppercase text-on-surface-variant tracking-widest mb-2">Total Family Value</p>
          <h3 className="font-display text-3xl font-bold text-primary">₹84,50,000</h3>
        </div>
        <div className="mt-6 flex items-center gap-2 text-primary font-bold">
          <TrendingUp size={16} />
          <span className="text-xs">+8.4% this year</span>
        </div>
      </GlassCard>

      <div className="glass-card rounded-xl p-6 flex flex-col justify-center items-center text-center border-dashed border-white/10 bg-surface-container-low/40">
        <button className="flex flex-col items-center gap-3 group">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-all duration-300">
            <UserPlus size={24} />
          </div>
          <span className="text-xs font-bold text-on-surface">Add family member</span>
        </button>
      </div>
    </div>

    <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex items-start gap-4">
      <div className="p-2 bg-primary/10 rounded-lg text-primary shrink-0">
        <AlertTriangle size={20} />
      </div>
      <div>
        <p className="font-semibold">Action Required: Rajesh (Dad)</p>
        <p className="text-sm text-on-surface-variant mt-1">
          One Fixed Deposit matures in <span className="text-primary font-bold">12 days</span>. Set instructions for reinvestment to maintain growth momentum.
        </p>
      </div>
    </div>

    <section className="space-y-4">
      <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant/60">Members & Portfolios</h4>
      <div className="space-y-3">
        {[
          { name: "Priya", role: "You", fds: 3, value: "₹32.5L", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCPCwpl-f3pUAiBXuIqLLmtJQ5oII3dJniWYio0N1xu4tS5fX5OBg4MSzRsgX44g5shFXxlk8XJ3L29IU3PoFUmrVqk96hl9MtLef5uP9v8w5fC-NVUb2K_ewCADMFH2tHpHmyAIXlx3IHO1PQEWTbIuqUxrcu0VVGatqaIXjSwBvYzUUv-X7qCr7Q-6PhtYDvR0z1VcGzhnSJba0y_Bs9eoM1pSPzcJGtYJn-mG5bm3DGqLcxw13qliGA6wTBG5NRNEnSI94LDPQ", badge: true },
          { name: "Rajesh (Dad)", fds: 2, value: "₹41.0L", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCBnywiL8voHTpWJQ1KWysMI_xLwGlZu5cGtdU6IwImBQGoANwBcj3QDWfAmhdYgm-5KhuFwgq-NdpERgd4JlzH3DJVzdCAY1MZyEbJ9SJVpZYF6KIx_oaLYvDOpVF-P6C6jadmHdwZGJ1_dVB2-274NXfWzE37nk2amoKQaZHZNzXqVyXbIHeLVuTNnpJ0u-eyH7Xch6p0UphPhMKJ7E4em_zLgp65ts_wNpQ17wYe7P4mUApp8eWQLAAnfatXIMSP3rvaS88Sw", active: true },
          { name: "Suma (Mom)", fds: 1, value: "₹11.0L", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeKDh7fV2EqQrk23GL16nTAThOEs31rqDfDYvhZY1oWJ7XfqWQAC__a9iTAMbgqwUuMMGghYDCvJbY4iisYZmwfK_zJuTVCmNWKfWmN1VrcxiXYBhAR9B-BXeUhnkcFKo5plXywDL1Ozdh8o4fEERCs9YlE9HjjkmjDjqm4146Kb3081Ml7iM5iA8X33rtrtGu_OYeFk3d7NKUhtvum1oG9wl0nPmbTuSh0alBx8aM0-gp98cdxbe-Q6RtkK9MBgNQIvT_soHa5g" }
        ].map((member) => (
          <GlassCard key={member.name} className={`p-4 flex items-center justify-between group hover:border-primary/40 transition-all cursor-pointer ${member.active ? 'border-l-4 border-l-primary/60' : ''}`}>
            <div className="flex items-center gap-4">
              <div className="relative">
                <img src={member.avatar} alt={member.name} className="w-14 h-14 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                {member.badge && <div className="absolute -bottom-1 -right-1 bg-primary w-4 h-4 rounded-full border-2 border-surface"></div>}
              </div>
              <div>
                <h5 className="font-semibold">{member.name} {member.role && <span className="text-on-surface-variant font-normal text-xs">({member.role})</span>}</h5>
                <p className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">{member.fds} Active Deposits</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-bold text-lg">{member.value}</span>
              <ChevronRight className="text-on-surface-variant group-hover:text-primary transition-colors" size={20} />
            </div>
          </GlassCard>
        ))}
      </div>
    </section>

    <GlassCard className="bg-primary/5 border-primary/20">
      <div className="flex items-center gap-3 mb-4">
        <ShieldCheck className="text-primary" fill="currentColor" fillOpacity={0.2} size={20} />
        <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Family Tier Benefits</h4>
      </div>
      <p className="text-sm">You are currently enjoying the <span className="font-bold text-primary">Luminous Elite</span> interest bracket (+0.5% p.a.) because your combined family vault exceeds ₹50L.</p>
      <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
        <span className="text-xs text-on-surface-variant">Combined Rate Multiplier</span>
        <span className="font-display text-xl font-bold text-primary">1.15x</span>
      </div>
    </GlassCard>
  </div>
);

export const InvestView = ({ onComplete }: { onComplete: () => void }) => {
  const [amount, setAmount] = useState<string>("1,00,000");
  
  return (
    <div className="max-w-xl mx-auto space-y-8 relative pb-24">
      {/* Progress Indicator */}
      <div className="space-y-3">
        <div className="flex justify-between items-end">
          <h1 className="font-display text-2xl font-semibold">How much to invest?</h1>
          <span className="text-xs font-bold text-primary uppercase tracking-widest">Step 1 of 4</span>
        </div>
        <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "25%" }}
            className="h-full bg-primary" 
          />
        </div>
      </div>

      <GlassCard className="p-8 space-y-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.3em]">Enter Principal Amount</label>
          <div className="flex items-center gap-2">
            <span className="font-display text-4xl font-bold text-primary">₹</span>
            <input 
              type="text" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-transparent border-none focus:ring-0 font-display text-5xl font-bold text-on-surface text-center w-full max-w-[300px]"
            />
          </div>
          <p className="text-xs text-on-surface-variant">Min: ₹5,000 | Max: ₹50,00,000</p>
        </div>

        <div className="pt-8 border-t border-white/5 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-on-surface-variant">At maturity (2 yr)</span>
            <span className="font-display text-xl font-bold text-primary">₹1,16,650</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-on-surface-variant">Interest Earned</span>
            <span className="text-sm font-bold text-primary">+ ₹16,650 (8.33% p.a)</span>
          </div>
        </div>
      </GlassCard>

      <section className="space-y-4">
        <h2 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-1">Popular Amounts</h2>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {["₹50,000", "₹1,00,000", "₹2,50,000", "₹5,00,000"].map((val) => (
            <button 
              key={val} 
              onClick={() => setAmount(val.replace("₹", ""))}
              className={`px-6 py-2 rounded-full border transition-all whitespace-nowrap text-sm font-bold ${amount === val.replace("₹", "") ? 'border-primary bg-primary/10 text-primary' : 'border-white/10 bg-surface-container-low text-on-surface hover:border-primary/50'}`}
            >
              {val}
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-surface-container-low p-5 rounded-2xl border border-white/5 flex flex-col gap-3">
          <Shield className="text-primary" size={24} />
          <span className="font-bold text-sm">DICGC Insured</span>
          <p className="text-[10px] text-on-surface-variant leading-relaxed">Upto ₹5L safe by RBI guidelines according to government standards.</p>
        </div>
        <div className="bg-surface-container-low p-5 rounded-2xl border border-white/5 flex flex-col gap-3">
          <TrendingUp className="text-primary" size={24} />
          <span className="font-bold text-sm">Beat Inflation</span>
          <p className="text-[10px] text-on-surface-variant leading-relaxed">Consistent high-yield growth across diverse marker conditions.</p>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 w-full p-5 bg-gradient-to-t from-surface via-surface to-transparent md:relative md:bg-none md:p-0">
        <GrowthButton onClick={onComplete} className="w-full">
          Next — choose tenure
          <ArrowRight size={20} />
        </GrowthButton>
      </div>
    </div>
  );
};

export const CelebrationView = () => (
  <div className="max-w-lg mx-auto flex flex-col items-center justify-center text-center space-y-12 py-8">
    <div className="space-y-4">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30"
      >
        <PartyPopper size={18} className="text-primary" fill="currentColor" fillOpacity={0.4} />
        <span className="text-[10px] font-bold text-primary tracking-widest uppercase">Celebration moment</span>
      </motion.div>
      <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
        You earned money while sleeping
      </h1>
    </div>

    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="w-full"
    >
      <GlassCard className="p-10 space-y-6 relative overflow-hidden" glow>
        <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 blur-[80px] -translate-y-1/2 translate-x-1/2" />
        <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.3em]">Total Interest Credited</p>
        <h2 className="font-display text-6xl font-bold text-primary drop-shadow-[0_0_15px_rgba(66,229,177,0.3)]">
          + ₹1,240
        </h2>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-container-highest border border-white/5 mx-auto">
          <Flame size={18} className="text-primary" fill="currentColor" />
          <span className="text-sm font-semibold">5-renewal streak</span>
        </div>
      </GlassCard>
    </motion.div>

    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="relative w-64 h-64 mx-auto"
    >
      <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqEAMvs-oDvu71_-EdceLAH0yU_mrDDVnT62GKQbwnZFsdcrdn3-FelGJffhEKcxGf2Pgtg6UvQScvdGRwT_jWvktpusIUWi8h1Acjv7jd-BWV62jk6dYqwmD6QLvYdRFCdJ4VBmEc3BqKUfIdcrOcC0k8zIQtY-CnJRtQTIZ8-R7vLSTBjJTNAgVN2y7lL-X_6lXrDkHSqWN8p_Hy6BLVF659lV2Vq816V2DPNhi7Y1saNFZ-hSPZh3jrT1uyoEyyYrYbiVJCjQ" alt="Wealth Illustration" className="w-full h-full object-contain filter drop-shadow-2xl" />
      <div className="absolute top-0 right-0 w-12 h-12 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex items-center justify-center text-primary">
        <TrendingUp size={24} />
      </div>
      <div className="absolute bottom-4 left-0 w-12 h-12 bg-primary/20 backdrop-blur-md rounded-full border border-primary/20 flex items-center justify-center text-primary">
        <Landmark size={24} fill="currentColor" fillOpacity={0.2} />
      </div>
    </motion.div>

    <div className="w-full max-w-xs space-y-4">
      <GrowthButton className="w-full justify-center">
        Share my wins
        <Share2 size={20} />
      </GrowthButton>
      <button className="w-full h-14 bg-transparent border border-white/10 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/5 transition-all">
        Reinvest interest
        <RefreshCw size={20} />
      </button>
    </div>
  </div>
);
