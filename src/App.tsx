import React, { useState } from 'react';
import { 
  Bell, 
  Landmark,
  LayoutDashboard,
  Compass,
  BarChartBig,
  Lock,
  User,
  X,
  HelpCircle
} from 'lucide-react';
import { LandingView, DashboardView, VaultView, InvestView, CelebrationView } from './components/Views';
import { motion, AnimatePresence } from 'motion/react';

type Screen = 'home' | 'explore' | 'invest' | 'vault' | 'profile' | 'transaction' | 'celebration';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <LandingView onCalculate={() => setCurrentScreen('transaction')} />;
      case 'explore':
        return <LandingView onCalculate={() => setCurrentScreen('transaction')} />; 
      case 'invest': 
        return <DashboardView />; 
      case 'vault':
        return <VaultView />;
      case 'profile':
        return <CelebrationView />;
      case 'transaction':
        return <InvestView onComplete={() => setCurrentScreen('celebration')} />;
      case 'celebration':
        return <CelebrationView />;
      default:
        return <LandingView onCalculate={() => setCurrentScreen('transaction')} />;
    }
  };

  const isTransactional = ['transaction', 'celebration'].includes(currentScreen);

  return (
    <div className="min-h-screen pb-24 md:pb-8 flex flex-col">
      {/* Top App Bar */}
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex justify-between items-center px-5 h-16 w-full max-w-7xl mx-auto">
          <div 
            onClick={() => setCurrentScreen('home')}
            className="flex items-center gap-2 cursor-pointer active:opacity-80 transition-all"
          >
            {currentScreen === 'transaction' ? (
              <X className="text-primary mr-2" onClick={() => setCurrentScreen('home')} />
            ) : (
              <Landmark className="text-primary" size={24} />
            )}
            <span className="text-xl font-display font-bold text-primary">Luminous Wealth</span>
          </div>

          <div className="flex items-center gap-4">
            {currentScreen === 'transaction' ? (
              <HelpCircle size={20} className="text-on-surface-variant cursor-pointer" />
            ) : (
              <>
                <div className="hidden md:flex items-center gap-8 mr-8">
                  {['Markets', 'Rate Radar', 'Resources'].map((item) => (
                    <button key={item} className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors">
                      {item}
                    </button>
                  ))}
                </div>
                <button className="text-on-surface-variant hover:text-primary transition-colors relative">
                  <Bell size={24} />
                  <div className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></div>
                </button>
                <div 
                  onClick={() => setCurrentScreen('profile')}
                  className="w-8 h-8 rounded-full border border-primary/20 overflow-hidden cursor-pointer"
                >
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDr0Cnbcl0Bom6LApL4WheZZjvpcCZwO1rD0bN7BzZQ7k2CVScA4G5K4kodFJxyhPW6osuSIlFQSj81WFZDZ56KaUuJw_wxLmTSMn2Yrp487wIb-GbNlmnNoSrzm1OOvUY5sccU1XLuOAngpS4KihAVDRgGtBQOthFEiiQw39enrnwwEYbfTVDmXPLdGmG7ukS17R90JFT0Rs3l3eAv9iHUUDj4YgOSj-GcwG5k0-1AffSqR2LZxYLyZTaZM_G0K9V0qeZRgQ7JuQ" alt="User" />
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-24 px-5 md:px-10 max-w-7xl mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      {!isTransactional && (
        <nav className="fixed bottom-0 left-0 w-full z-40 md:hidden bg-surface-container-low/90 backdrop-blur-2xl border-t border-white/5 pb-safe">
          <div className="flex justify-around items-center px-4 py-2">
            {[
              { id: 'home', icon: LayoutDashboard, label: 'Home' },
              { id: 'explore', icon: Compass, label: 'Explore' },
              { id: 'invest', icon: BarChartBig, label: 'Invest' },
              { id: 'vault', icon: Lock, label: 'Vault' },
              { id: 'profile', icon: User, label: 'Profile' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentScreen(item.id as Screen)}
                className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all active:scale-90 ${
                  currentScreen === item.id 
                    ? 'text-primary bg-primary/10 font-bold' 
                    : 'text-on-surface-variant'
                }`}
              >
                <item.icon size={20} className={currentScreen === item.id ? 'fill-primary' : ''} />
                <span className="text-[10px] font-bold uppercase tracking-tighter mt-1">{item.label}</span>
              </button>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}
