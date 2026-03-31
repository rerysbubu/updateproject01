/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ICONS, Screen, NAV_ITEMS } from './constants';

// --- Components ---

const BottomNav = ({ activeScreen, onNavigate }: { activeScreen: Screen, onNavigate: (s: Screen) => void }) => {
  if (activeScreen === 'verify') return null;

  return (
    <nav className="fixed bottom-0 w-full rounded-t-[2rem] z-50 bg-surface-container-low/80 backdrop-blur-2xl flex justify-around items-center px-4 py-3 pb-8 shadow-[0_-4px_40px_rgba(0,0,0,0.5)]">
      <button 
        onClick={() => onNavigate('match')}
        className={`flex flex-col items-center justify-center transition-all duration-300 ${activeScreen === 'match' ? 'text-primary' : 'text-on-surface-variant'}`}
      >
        <ICONS.LayoutGrid className="w-6 h-6 mb-1" />
        <span className="text-[10px] font-bold uppercase tracking-widest">Feed</span>
      </button>
      <button 
        onClick={() => onNavigate('fandom')}
        className={`flex flex-col items-center justify-center transition-all duration-300 ${activeScreen === 'fandom' ? 'text-primary' : 'text-on-surface-variant'}`}
      >
        <ICONS.Ticket className="w-6 h-6 mb-1" />
        <span className="text-[10px] font-bold uppercase tracking-widest">Events</span>
      </button>
      <button 
        onClick={() => onNavigate('match')}
        className="flex flex-col items-center justify-center asymmetric-gradient text-surface rounded-full px-5 py-2 active:scale-90 transition-transform duration-300 shadow-[0_0_20px_rgba(191,255,0,0.4)]"
      >
        <ICONS.Users className="w-6 h-6 mb-0.5" />
        <span className="text-[9px] font-black uppercase tracking-widest">Match</span>
      </button>
      <button 
        onClick={() => onNavigate('chat')}
        className={`flex flex-col items-center justify-center transition-all duration-300 ${activeScreen === 'chat' ? 'text-primary' : 'text-on-surface-variant'}`}
      >
        <ICONS.MessageSquare className="w-6 h-6 mb-1" />
        <span className="text-[10px] font-bold uppercase tracking-widest">Chat</span>
      </button>
      <button 
        onClick={() => onNavigate('guide')}
        className={`flex flex-col items-center justify-center transition-all duration-300 ${activeScreen === 'guide' ? 'text-primary' : 'text-on-surface-variant'}`}
      >
        <ICONS.BookOpen className="w-6 h-6 mb-1" />
        <span className="text-[10px] font-bold uppercase tracking-widest">Guide</span>
      </button>
    </nav>
  );
};

const Header = ({ title, subtitle, showProfile = true, onBack }: { title: string, subtitle?: string, showProfile?: boolean, onBack?: () => void }) => {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface/60 backdrop-blur-xl flex items-center justify-between px-6 h-16 shadow-[0_0_20px_rgba(191,255,0,0.08)]">
      <div className="flex items-center gap-3">
        {showProfile && (
          <div className="w-10 h-10 rounded-full border-2 border-primary-container overflow-hidden">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrfrcQlOk_-brtdAplKui-cpLyErfTnOxBo5KUBKwSo-kHOR6TQlsjuAyP3z_zJ9dG6haCYz6FhUN3zENmsnX9QgEmLS8_MMb_FUdrb6AscBsI6zhoeIc2W4AK6q0GWxZJBzUkb0GcV0bIbUo2JVmwhRUSwZTJT15OxUiEys7BPZh15y77VvZbXpL5g8VwzmFVuxXQgNg2vAkdh7it1vX5BhHNNTiUwfPNOBp2td22oEMVn2qpxTxahoE2BrwfYUqI2w_VjNz9p_O2" 
              className="w-full h-full object-cover"
              alt="User"
            />
          </div>
        )}
        {onBack && (
          <button onClick={onBack} className="text-primary mr-2">
            <ICONS.ChevronLeft className="w-6 h-6" />
          </button>
        )}
        <div className="flex flex-col">
          <h1 className="text-xl font-black text-primary tracking-tighter font-headline uppercase neon-glow-text">{title}</h1>
          {subtitle && <span className="text-[10px] font-label font-bold text-on-surface-variant tracking-widest uppercase">{subtitle}</span>}
        </div>
      </div>
      <button className="text-primary active:scale-95 duration-200">
        <ICONS.Bell className="w-6 h-6" />
      </button>
    </header>
  );
};

// --- Screens ---

const VerificationScreen = ({ onComplete }: { onComplete: () => void }) => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-between overflow-hidden px-6 pt-12 pb-12">
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-1/2 -right-32 w-80 h-80 bg-tertiary-container/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <header className="w-full flex justify-between items-start z-10">
        <div className="flex flex-col">
          <span className="font-headline font-black text-3xl tracking-tighter text-primary neon-glow-text">NEO CONNECT</span>
          <span className="font-label text-[10px] tracking-[0.3em] text-on-surface-variant uppercase mt-1">Verification Portal</span>
        </div>
        <button className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container-highest border border-outline-variant/15 active:scale-90 transition-transform">
          <ICONS.X className="text-on-surface w-6 h-6" />
        </button>
      </header>

      <section className="w-full max-w-md flex flex-col z-10 mt-8 mb-auto">
        <div className="mb-12">
          <h1 className="font-headline font-bold text-5xl leading-[1.1] tracking-tight mb-4">
            Verify Your <br/>
            <span className="text-primary-dim italic">Neo Identity</span>
          </h1>
          <p className="font-body text-on-surface-variant text-lg leading-relaxed max-w-[85%]">
            Access the Kwangya university network by connecting your student credentials.
          </p>
        </div>

        <div className="space-y-6">
          <div className="relative group">
            <label className="block font-label text-[10px] font-bold tracking-widest text-primary mb-3 uppercase ml-1">University Email</label>
            <div className="relative flex items-center bg-surface-container-low rounded-lg overflow-hidden transition-all duration-300 focus-within:ring-1 focus-within:ring-primary/30">
              <ICONS.School className="absolute left-4 text-on-surface-variant group-focus-within:text-primary transition-colors w-5 h-5" />
              <input 
                className="w-full bg-transparent border-none py-5 pl-12 pr-4 text-on-surface placeholder:text-outline font-body text-lg focus:ring-0 outline-none" 
                placeholder="citizen@university.edu" 
                type="email"
              />
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary transition-all duration-500 group-focus-within:w-full"></div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-lg border border-outline-variant/10">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-tertiary-container/20 flex items-center justify-center text-tertiary-container">
                <ICONS.ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-headline font-bold text-base text-on-surface">Verified Access Only</h3>
                <p className="font-body text-sm text-on-surface-variant mt-1 leading-snug">
                  Connecting your EDU email unlocks university-exclusive concert chats and buddy matching.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full max-w-md z-10 flex flex-col gap-4">
        <button 
          onClick={onComplete}
          className="asymmetric-gradient w-full py-5 rounded-full flex items-center justify-center gap-3 active:scale-95 transition-all duration-300 shadow-[0_0_30px_rgba(191,255,0,0.2)]"
        >
          <span className="font-headline font-black text-surface tracking-tighter text-xl uppercase">Verify My Identity</span>
          <ICONS.ArrowRight className="text-surface w-6 h-6" />
        </button>
        <div className="flex items-center justify-center py-2">
          <p className="font-label text-[10px] text-outline tracking-widest uppercase">
            By proceeding, you enter the <span className="text-on-surface-variant font-bold">Kwangya Ecosystem</span>
          </p>
        </div>
      </footer>
      
      <div className="fixed top-24 right-8 flex items-center gap-2 bg-surface-container-highest px-3 py-1.5 rounded-full border border-outline-variant/10 z-20">
        <span className="w-2 h-2 rounded-full bg-error shadow-[0_0_8px_#ff7351]"></span>
        <span className="font-label text-[10px] font-bold text-on-surface tracking-widest uppercase">System Online</span>
      </div>
    </div>
  );
};

const MatchScreen = () => {
  return (
    <div className="pt-20 pb-32 px-4 space-y-8">
      <Header title="NEO CONNECT" />
      
      <section className="mt-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-error animate-pulse shadow-[0_0_8px_#ff7351]"></span>
          <span className="font-label text-xs tracking-widest text-on-surface-variant uppercase">LIVE MATCHING</span>
        </div>
        <h2 className="font-headline text-4xl font-bold tracking-tight text-on-surface leading-none">
          THE LINK : <br/><span className="text-primary-container">SEOUL BAGGAGE</span>
        </h2>
        <p className="mt-2 text-on-surface-variant font-body text-sm max-w-[80%]">
          Find your squad for the Neo Culture Technology stadium world tour.
        </p>
      </section>

      <section className="space-y-10">
        {/* Profile Card 1 */}
        <div className="relative group">
          <div className="absolute -top-4 -right-2 z-10 bg-tertiary-container text-on-tertiary-container font-label text-[10px] font-black px-3 py-1 rounded-full tracking-widest uppercase shadow-lg">
            VIP 127 STANDING
          </div>
          <div className="bg-surface-container-low rounded-lg overflow-hidden flex flex-col shadow-2xl">
            <div className="h-[420px] relative">
              <img 
                src="https://i.pinimg.com/736x/3c/3e/93/3c3e9335de3c387c9773f333680cdb01.jpg" 
                className="w-full h-full object-cover"
                alt="Mina"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="font-headline text-3xl font-extrabold text-on-surface tracking-tight">
                  MINA <span className="text-primary font-light text-xl">/ 21</span>
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <ICONS.School className="text-primary-dim w-4 h-4" />
                  <p className="text-on-surface-variant font-body text-sm">Kwangya Institute of Arts</p>
                </div>
              </div>
            </div>
            <div className="p-6 pt-2 space-y-6">
              <div className="flex flex-wrap gap-2">
                <div className="bg-surface-container-highest px-4 py-2 rounded-full flex items-center gap-2">
                  <ICONS.Zap className="text-primary w-3 h-3" />
                  <span className="font-label text-[10px] font-bold text-on-surface uppercase tracking-wider">ULTIMATE BIAS: TAEYONG</span>
                </div>
                <div className="bg-surface-container-highest px-4 py-2 rounded-full flex items-center gap-2 border border-primary/10">
                  <ICONS.Car className="text-primary w-3 h-3" />
                  <span className="font-label text-[10px] font-bold text-on-surface uppercase tracking-wider">DRIVING FROM CAMPUS</span>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 bg-gradient-to-tr from-primary to-primary-container text-surface font-label font-black py-4 rounded-full text-xs tracking-widest uppercase active:scale-95 transition-transform">SAY HI</button>
                <button className="w-14 h-14 bg-surface-container-highest rounded-full flex items-center justify-center border border-primary/20 text-primary active:scale-95 transition-transform">
                  <ICONS.MessageSquare className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Card 2 */}
        <div className="relative group pl-6">
          <div className="absolute -left-2 top-10 z-10 rotate-[-90deg] origin-top-left">
            <span className="bg-primary text-surface font-label text-[10px] font-black px-4 py-1 rounded-t-lg tracking-widest uppercase">CONCERT HISTORY: 12+</span>
          </div>
          <div className="bg-surface-container-low rounded-lg overflow-hidden flex flex-col shadow-2xl border-l border-primary/20">
            <div className="h-[380px] relative">
              <img 
                src="https://i.pinimg.com/736x/59/1a/0e/591a0e4e02f348c844396a0c8bfa65f5.jpg" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                alt="Kai"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="font-headline text-3xl font-extrabold text-on-surface tracking-tight">
                  KAI <span className="text-tertiary-container font-light text-xl">/ 23</span>
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <ICONS.School className="text-tertiary-container w-4 h-4" />
                  <p className="text-on-surface-variant font-body text-sm">Seoul Tech University</p>
                </div>
              </div>
            </div>
            <div className="p-6 pt-2 space-y-6">
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-surface-container-highest p-3 rounded-xl border border-outline-variant/10">
                  <p className="font-label text-[8px] text-on-surface-variant uppercase tracking-tighter mb-1">INTENSITY</p>
                  <div className="flex gap-1">
                    <div className="h-1.5 flex-1 bg-primary-container rounded-full"></div>
                    <div className="h-1.5 flex-1 bg-primary-container rounded-full"></div>
                    <div className="h-1.5 flex-1 bg-primary-container rounded-full"></div>
                    <div className="h-1.5 flex-1 bg-primary-container rounded-full"></div>
                    <div className="h-1.5 flex-1 bg-outline-variant rounded-full"></div>
                  </div>
                </div>
                <div className="bg-surface-container-highest p-3 rounded-xl border border-outline-variant/10">
                  <p className="font-label text-[8px] text-on-surface-variant uppercase tracking-tighter mb-1">TRAVEL</p>
                  <p className="font-label text-[10px] font-bold text-on-surface uppercase truncate">SUBWAY LINE 2</p>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 bg-surface-container-highest text-primary font-label font-black py-4 rounded-full text-xs tracking-widest uppercase border border-primary/20 active:scale-95 transition-transform">SAY HI</button>
                <button className="w-14 h-14 bg-primary text-surface rounded-full flex items-center justify-center active:scale-95 transition-transform">
                  <ICONS.MessageSquare className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bento Status Section */}
        <section className="grid grid-cols-2 gap-4">
          <div className="bg-surface-container-high p-6 rounded-lg col-span-2 flex items-center justify-between">
            <div>
              <h4 className="font-headline text-lg font-bold">LIGHTSTICK SYNC</h4>
              <p className="text-xs text-on-surface-variant font-label uppercase tracking-widest">CONNECT TO BLUETOOTH</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center border border-primary/30">
              <ICONS.Smartphone className="text-primary-container w-6 h-6" />
            </div>
          </div>
          <div className="bg-surface-container-low p-6 rounded-lg border-t-2 border-primary">
            <p className="text-4xl font-headline font-black text-on-surface">842</p>
            <p className="text-[10px] font-label text-on-surface-variant uppercase tracking-widest mt-1">BUDDIES ONLINE</p>
          </div>
          <div className="bg-surface-container-low p-6 rounded-lg overflow-hidden relative">
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <ICONS.MapPin className="w-24 h-24" />
            </div>
            <p className="text-lg font-headline font-bold text-on-surface">DOME</p>
            <p className="text-[10px] font-label text-on-surface-variant uppercase tracking-widest mt-1">MAP RADIUS: 5KM</p>
          </div>
        </section>
      </section>
    </div>
  );
};

const FandomSelectScreen = () => {
  return (
    <div className="pt-24 pb-32 px-6 min-h-screen">
      <Header title="NEO CONNECT" />
      
      <section className="relative mb-12">
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary/10 blur-[100px] rounded-full"></div>
        <div className="relative z-10">
          <h1 className="font-headline text-5xl font-extrabold tracking-tighter leading-none mb-4 uppercase">
            Sync Your <br/>
            <span className="text-primary italic neon-glow-text">NEO ENERGY</span>
          </h1>
          <p className="text-on-surface-variant font-body text-lg max-w-[280px]">
            Select your fandom and choose your concert stop to connect with fellow Citizens.
          </p>
        </div>
      </section>

      <section className="mb-12">
        <div className="flex justify-between items-end mb-6">
          <h2 className="font-headline text-xl font-bold uppercase tracking-widest text-on-surface-variant">Fandom Select</h2>
          <span className="text-xs font-label font-bold text-primary uppercase tracking-[0.2em]">View All</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 relative h-48 rounded-lg overflow-hidden group">
            <img 
              src="https://i.pinimg.com/1200x/3f/6e/17/3f6e1765fb6d15e7b9b2e5325455ae73.jpg" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt="NCT 127"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-80"></div>
            <div className="absolute inset-0 border-2 border-primary/40 rounded-lg pointer-events-none"></div>
            <div className="absolute bottom-4 left-4">
              <span className="bg-primary text-surface font-label text-[10px] font-black px-2 py-0.5 rounded-full uppercase mb-2 inline-block">Current Focus</span>
              <h3 className="font-headline text-3xl font-black text-white uppercase tracking-tighter">NCT 127</h3>
            </div>
            <div className="absolute top-4 right-4 bg-tertiary-container text-surface p-2 rounded-full">
              <ICONS.CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="relative h-40 rounded-lg overflow-hidden glass-panel border border-white/5">
            <img 
              src="https://i.pinimg.com/1200x/0b/09/39/0b09396e3004124496cd7c0233a77d6f.jpg" 
              className="w-full h-full object-cover opacity-40"
              alt="WayV"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-4">
              <h3 className="font-headline text-xl font-bold text-white uppercase">WayV</h3>
            </div>
          </div>
          <div className="relative h-40 rounded-lg overflow-hidden glass-panel border border-white/5">
            <img 
              src="https://i.pinimg.com/1200x/1c/f6/f8/1cf6f8e3316ee3d292c8b878c1b96c04.jpg" 
              className="w-full h-full object-cover opacity-40"
              alt="Dream"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-4">
              <h3 className="font-headline text-xl font-bold text-white uppercase">Dream</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-headline text-xl font-bold uppercase tracking-widest text-on-surface-variant mb-6">Select Your Stop</h2>
        <div className="bg-surface-container-low rounded-lg p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
          <div className="flex items-center justify-between mb-8">
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-primary">
              <ICONS.ChevronLeft className="w-5 h-5" />
            </button>
            <div className="text-center">
              <h4 className="font-headline text-lg font-bold uppercase tracking-widest">October 2024</h4>
              <p className="text-[10px] font-label text-on-surface-variant uppercase tracking-widest">Neo City : The Unity</p>
            </div>
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-highest text-primary">
              <ICONS.ChevronRight className="w-5 h-5" />
            </button>
          </div>
          
          <div className="grid grid-cols-7 gap-y-4 mb-8">
            {['S','M','T','W','T','F','S'].map(d => (
              <div key={d} className="text-center text-[10px] font-label text-on-surface-variant font-bold">{d}</div>
            ))}
            {[29, 30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(d => (
              <div key={d} className={`text-center py-2 font-bold ${d > 20 ? 'text-on-surface-variant opacity-30' : ''}`}>{d}</div>
            ))}
            <div className="relative flex items-center justify-center group">
              <div className="absolute inset-0 bg-primary/20 rounded-full scale-125 blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="w-10 h-10 bg-gradient-to-tr from-primary to-primary-container rounded-full flex items-center justify-center text-surface font-black z-10 shadow-lg shadow-primary/20">11</div>
              <div className="absolute -bottom-1 w-1 h-1 bg-error rounded-full animate-pulse"></div>
            </div>
            <div className="relative flex items-center justify-center group">
              <div className="w-10 h-10 border border-primary/40 rounded-full flex items-center justify-center font-bold">12</div>
              <div className="absolute -bottom-1 w-1 h-1 bg-error rounded-full"></div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-lg bg-surface-container-highest border-l-4 border-primary">
              <div className="pt-1">
                <ICONS.MapPin className="text-primary w-5 h-5" />
              </div>
              <div>
                <h5 className="font-headline font-bold text-sm uppercase">Kyocera Dome, Osaka</h5>
                <p className="text-xs text-on-surface-variant">Selected Date: Oct 11, 2024</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="px-2">
        <button className="w-full bg-gradient-to-r from-primary to-primary-container text-surface h-16 rounded-full font-headline font-black text-lg uppercase tracking-widest shadow-[0_10px_30px_rgba(191,255,0,0.2)] active:scale-95 transition-transform flex items-center justify-center gap-3">
          Connect With Citizens
          <ICONS.ArrowRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

const ChatScreen = () => {
  return (
    <div className="pt-16 pb-28 min-h-screen flex flex-col">
      <Header title="NEO CONNECT" subtitle="CONCERT BUDDY" />
      
      <section className="px-4 mt-6">
        <div className="relative w-full h-48 rounded-lg overflow-hidden shadow-2xl group">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWetzNC-Y4RpSXB5JceZmI0RjM6wXPKp3Znbmu-GtYNM2lFJR5c8LVYkye30uB7y5AppLhvw89dnt79V7UKCcMOmi-nPnIKoSTWKoupjzXx1sSZLiwjpUEapa22Qok0RwMaYj4zNdvuXeHjNVnYoxoUySvHE241DjQVhBd3Ua2itaXVCbCo8QpqgHAn8sdaxGaRgi9_ZbnkbJ_Nteg-dK6auvyBtppqU1SO19cTgA8PLu4JXNDEaPPxcekhdfXKTzeNG5Dvll2N3Xd" 
            className="w-full h-full object-cover brightness-50"
            alt="Map"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
          <div className="absolute top-4 left-4 flex items-center gap-2 glass-panel py-2 px-4 rounded-full border border-primary/20">
            <ICONS.MapPin className="text-primary w-4 h-4" />
            <span className="font-headline font-bold text-xs text-primary uppercase tracking-widest">Meeting Point</span>
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
            <div className="flex flex-col">
              <h2 className="font-headline font-black text-xl text-on-surface tracking-tighter">OLYMPIC STADIUM</h2>
              <p className="font-label text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Gate 5 • 6:30 PM</p>
            </div>
            <button className="bg-primary-container text-surface font-headline font-bold text-xs py-2 px-5 rounded-full active:scale-90 transition-transform flex items-center gap-2">
              OPEN MAP
              <ICONS.ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <div className="px-6 py-4 flex items-center gap-2">
        <div className="w-2 h-2 bg-error rounded-full animate-pulse shadow-[0_0_10px_#ff7351]"></div>
        <span className="font-label text-[10px] font-bold text-on-surface uppercase tracking-[0.2em]">Artist soundcheck started</span>
      </div>

      <div className="flex-1 px-6 space-y-8 flex flex-col justify-end">
        <div className="flex items-center justify-center gap-4">
          <div className="h-[1px] flex-1 bg-outline-variant/15"></div>
          <span className="font-label text-[10px] font-bold text-outline uppercase tracking-widest whitespace-nowrap">Today</span>
          <div className="h-[1px] flex-1 bg-outline-variant/15"></div>
        </div>

        <div className="flex items-start gap-4 max-w-[85%]">
          <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpxrtAClZPg7tSMtNcc4uGGb4jQL0LGjfT6j9JB0M00aBppXLZVxryeNxJuQa8dcATTxdwYElMRejJxcXNrb3TmuOrVoW6WH-Stq3w3QOefvoo_-A3q8rdAPwjXzUWvZWkThfcT4oNZXRTIgAlljgGd0J7PIR5zVGLxCtrxxjHxtvD8i4dQqBXEDMeUSH6EX1MvTDHYvR_Wqrw2R6rW8EpqV-nA6qlAKpV1uYusf5NS9NZIoHGqgfTiGT3a4N2uyWn5JhLUoLYD16A" className="w-full h-full object-cover" alt="Jiho" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="bg-surface-container-highest px-5 py-4 rounded-tr-lg rounded-br-lg rounded-bl-lg">
              <p className="font-body text-sm leading-relaxed text-on-surface">Yo! I just arrived at the venue. The line for the lightstick merch is insane already. 😭</p>
            </div>
            <span className="text-[9px] font-label font-bold text-on-surface-variant uppercase tracking-widest">16:42 • JIHO</span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2 self-end max-w-[85%]">
          <div className="bg-gradient-to-tr from-primary to-primary-container px-5 py-4 rounded-tl-lg rounded-br-lg rounded-bl-lg shadow-[0_4px_20px_rgba(191,255,0,0.15)]">
            <p className="font-body text-sm leading-relaxed text-surface font-medium">Wait, really? I'm still 10 mins away. Should I head straight to Gate 5 or join you in line?</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-label font-bold text-on-surface-variant uppercase tracking-widest">16:45 • READ</span>
            <ICONS.CheckCircle2 className="text-primary w-3 h-3" />
          </div>
        </div>

        <div className="flex items-start gap-4 max-w-[85%]">
          <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpxrtAClZPg7tSMtNcc4uGGb4jQL0LGjfT6j9JB0M00aBppXLZVxryeNxJuQa8dcATTxdwYElMRejJxcXNrb3TmuOrVoW6WH-Stq3w3QOefvoo_-A3q8rdAPwjXzUWvZWkThfcT4oNZXRTIgAlljgGd0J7PIR5zVGLxCtrxxjHxtvD8i4dQqBXEDMeUSH6EX1MvTDHYvR_Wqrw2R6rW8EpqV-nA6qlAKpV1uYusf5NS9NZIoHGqgfTiGT3a4N2uyWn5JhLUoLYD16A" className="w-full h-full object-cover" alt="Jiho" />
          </div>
          <div className="flex flex-col gap-3">
            <div className="bg-surface-container-highest p-1 rounded-tr-lg rounded-br-lg rounded-bl-lg overflow-hidden">
              <img src="https://i.pinimg.com/736x/65/61/74/656174b39440d6c3268fb8104f236140.jpg" className="w-full h-48 object-cover rounded-md mb-2" alt="Venue" />
              <div className="px-4 pb-3">
                <p className="font-body text-sm leading-relaxed text-on-surface">Meet at Gate 5. It's way easier to find each other there. Look at the vibe here!</p>
              </div>
            </div>
            <span className="text-[9px] font-label font-bold text-on-surface-variant uppercase tracking-widest">16:48 • JIHO</span>
          </div>
        </div>
      </div>

      <div className="fixed bottom-24 left-0 w-full px-6 flex gap-3 items-center z-40">
        <div className="flex-1 flex items-center bg-surface-container-low rounded-full px-5 py-3 border-b-2 border-primary/20 focus-within:border-primary transition-all duration-300 group">
          <input className="bg-transparent border-none focus:ring-0 text-xs font-label font-bold tracking-widest text-on-surface w-full placeholder:text-outline/50 uppercase outline-none" placeholder="SEND A NEO MESSAGE..." type="text" />
          <button className="text-on-surface-variant hover:text-primary transition-colors">
            <ICONS.PlusCircle className="w-6 h-6" />
          </button>
        </div>
        <button className="w-12 h-12 flex items-center justify-center bg-gradient-to-tr from-primary to-primary-container text-surface rounded-full shadow-[0_4px_20px_rgba(191,255,0,0.3)] active:scale-90 transition-transform">
          <ICONS.Send className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

const GuideScreen = () => {
  return (
    <div className="pt-24 pb-32 px-6 max-w-2xl mx-auto space-y-10">
      <Header title="NEO CONNECT" />
      
      <section>
        <div className="relative rounded-lg overflow-hidden h-48 mb-6 group">
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent z-10"></div>
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWWvIbWwVqzoZUBt04RY-F8veEXqoDvPsRrd5ds5jQe8X3tErEghV7aIzQSi0WFYZXI5jwWmV79aoJ3UADvDCSbYHxYy7UUUk0vHMKx1WoEQzvRiYEIqstT9zpSxmJof8lSL3E0Hi5rqy2VM1yc34WLxXcgxicMdPY8H-54H4NoG8xmSDl14f7arbm5FrS2Kb_0Kbf4DEF23e-EoLL9FiXT8uCMke67PaDlzv42v5_xhep88a2Yad5JdeEkHNKPDDH-t6dVA-2H2v3" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt="Concert Guide"
          />
          <div className="absolute bottom-4 left-4 z-20">
            <span className="bg-primary text-surface px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-2 inline-block">Essential Resource</span>
            <h1 className="text-3xl font-bold font-headline leading-none text-white tracking-tight uppercase">Concert Guide & Essentials</h1>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <h2 className="text-2xl font-bold font-headline text-primary tracking-tight uppercase">Essentials Checklist</h2>
          <span className="text-[10px] font-bold font-label uppercase text-on-surface-variant tracking-[0.2em]">0/6 Packed</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 bg-surface-container-low rounded-lg p-5 flex items-center justify-between group transition-all hover:bg-surface-container-high border border-outline-variant/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-surface transition-colors">
                <ICONS.Zap className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold font-headline text-lg leading-tight uppercase">Official Lightstick</p>
                <p className="text-xs text-on-surface-variant">Check battery & sync status</p>
              </div>
            </div>
            <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center group-hover:bg-primary/20">
              <ICONS.Check className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100" />
            </div>
          </div>
          <div className="bg-surface-container-low rounded-lg p-4 space-y-3 border border-outline-variant/10">
            <ICONS.BatteryCharging className="text-primary w-8 h-8" />
            <p className="font-bold font-headline text-sm uppercase">Power Bank</p>
          </div>
          <div className="bg-surface-container-low rounded-lg p-4 space-y-3 border border-outline-variant/10">
            <ICONS.IdCard className="text-tertiary-container w-8 h-8" />
            <p className="font-bold font-headline text-sm uppercase">Student ID</p>
          </div>
          <div className="bg-surface-container-low rounded-lg p-4 space-y-3 border border-outline-variant/10">
            <ICONS.QrCode className="text-primary w-8 h-8" />
            <p className="font-bold font-headline text-sm uppercase">E-Tickets</p>
          </div>
          <div className="bg-surface-container-low rounded-lg p-4 space-y-3 border border-outline-variant/10">
            <ICONS.Stethoscope className="text-error w-8 h-8" />
            <p className="font-bold font-headline text-sm uppercase">Water & Meds</p>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold font-headline text-primary tracking-tight uppercase">Venue Travel Tips</h2>
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-tertiary-container/20 rounded-lg blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative bg-surface-container-high rounded-lg p-6 space-y-6 overflow-hidden">
            <div className="flex gap-4 items-start">
              <div className="bg-surface-container-low p-3 rounded-full">
                <ICONS.TrainFront className="text-primary w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold font-headline text-white uppercase tracking-wide">Public Transit First</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">Take Line 5 to Olympic Park. Shuttle buses run every 10 mins from Exit 3 starting at 2 PM.</p>
              </div>
            </div>
            <div className="h-px bg-outline-variant/20"></div>
            <div className="flex gap-4 items-start">
              <div className="bg-surface-container-low p-3 rounded-full">
                <ICONS.Clock className="text-primary w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold font-headline text-white uppercase tracking-wide">Early Arrival</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">Merch lines open at 10 AM. Fansite kits are usually distributed at the North Gate around noon.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold font-headline text-primary tracking-tight uppercase">First-Timer Guide</h2>
          <ICONS.BookOpen className="text-on-surface-variant w-6 h-6" />
        </div>
        <div className="space-y-4">
          <div className="flex items-stretch gap-4">
            <div className="w-24 shrink-0 rounded-lg overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe7R0nRteBql1ZnalXucao87B8ozV0kPBfkEh2Z5TwDzFASBaD4UQb9XziK1VAMtoKaLKB-5Jnr4Uw7PmasJTJcs-N-KKqQ4MzZhDL7cUMUYW6vrdg3QNHOv92W7SKBmijfhl5slKfGcfygx8-Q6MwJEKpwiG7lUano-DUZ_9Y2HJhfEYFsA6cHJ7Ja7YiPSE1PAfQ9JO8ij0hyIlUJ0H764He0vU3iD3_BqH2VKkrYFKx4BQtZu8SFWRgKtMLkEIObRhyK0aJLWym" className="h-full w-full object-cover" alt="Fanchants" />
            </div>
            <div className="flex-1 bg-surface-container-low p-4 rounded-lg flex flex-col justify-center">
              <h4 className="font-bold font-headline text-primary text-sm uppercase mb-1">Fanchants 101</h4>
              <p className="text-xs text-on-surface-variant italic">"Louder than the music, synchronized like the idols."</p>
            </div>
          </div>
          <div className="relative flex items-stretch gap-4 translate-x-4">
            <div className="flex-1 bg-surface-container-highest p-4 rounded-lg flex flex-col justify-center border-l-4 border-tertiary-container">
              <h4 className="font-bold font-headline text-white text-sm uppercase mb-1">Security Check</h4>
              <p className="text-xs text-on-surface-variant">Clear bags only! Professional cameras are strictly prohibited inside the main arena.</p>
            </div>
            <div className="w-16 shrink-0 bg-tertiary-container/10 rounded-lg flex items-center justify-center">
              <ICONS.ShieldCheck className="text-tertiary-container w-10 h-10" />
            </div>
          </div>
          <div className="flex items-stretch gap-4">
            <div className="flex-1 bg-surface-container-low p-5 rounded-lg border border-primary/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-error animate-pulse"></div>
                <span className="text-[10px] font-bold font-label text-error uppercase">Live Tip</span>
              </div>
              <p className="text-sm font-medium leading-relaxed">Save your voice for the encore! The 'Energy Management' is key for a 3-hour stadium show.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>('verify');

  const renderScreen = () => {
    switch (screen) {
      case 'verify': return <VerificationScreen onComplete={() => setScreen('match')} />;
      case 'match': return <MatchScreen />;
      case 'fandom': return <FandomSelectScreen />;
      case 'chat': return <ChatScreen />;
      case 'guide': return <GuideScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body selection:bg-primary selection:text-surface overflow-x-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
      
      <BottomNav activeScreen={screen} onNavigate={setScreen} />
    </div>
  );
}
