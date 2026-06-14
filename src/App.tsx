import React, { useState, useEffect } from 'react';
import { GraduationCap, Trophy, Flame, LogOut, BookOpen, Play, Award, Layout, Menu, X, Star } from 'lucide-react';
import { User, NoteItem, VideoItem } from './types';

// Components
import AuthPage from './components/AuthPage';
import DashboardOverview from './components/DashboardOverview';
import NotesSection from './components/NotesSection';
import VideosSection from './components/VideosSection';
import PracticeSection from './components/PracticeSection';
import DDLogo from './components/DDLogo';
import CircuitBackground from './components/CircuitBackground';
import CodeEditorIcon from './components/CodeEditorIcon';
import NotebookIcon from './components/NotebookIcon';

// Mock values for deep navigation triggering
import { MOCK_NOTES, MOCK_VIDEOS } from './data';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'notes' | 'videos' | 'practice'>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Deep nav selectors to launch directly from bookmark widgets
  const [initialNoteToLaunch, setInitialNoteToLaunch] = useState<NoteItem | null>(null);
  const [initialVideoToLaunch, setInitialVideoToLaunch] = useState<VideoItem | null>(null);

  // Parse login state on boot
  useEffect(() => {
    try {
      const active = localStorage.getItem('dd_active_user');
      if (active) {
        setUser(JSON.parse(active));
      }
    } catch (err) {
      console.error('LocalStorage load crash:', err);
    }
  }, []);

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('dd_active_user', JSON.stringify(updatedUser));
    
    // Update matching record in total users database
    try {
      const storedUsers = localStorage.getItem('dd_study_users');
      if (storedUsers) {
        const users = JSON.parse(storedUsers);
        const emailKey = updatedUser.email.toLowerCase().trim();
        if (users[emailKey]) {
          users[emailKey].userObj = updatedUser;
          localStorage.setItem('dd_study_users', JSON.stringify(users));
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogOut = () => {
    localStorage.removeItem('dd_active_user');
    setUser(null);
    setActiveTab('dashboard');
  };

  const handleLaunchNoteFromDashboard = (note: NoteItem) => {
    setInitialNoteToLaunch(note);
    setActiveTab('notes');
  };

  const handleLaunchVideoFromDashboard = (video: VideoItem) => {
    setInitialVideoToLaunch(video);
    setActiveTab('videos');
  };

  if (!user) {
    return <AuthPage onLoginSuccess={(u) => setUser(u)} />;
  }

  return (
    <div className="min-h-screen bg-[#07020d] text-slate-100 flex flex-col font-sans selection:bg-violet-600/30 selection:text-violet-200 relative">
      
      {/* Immersive Motherboard Circuit Board Glowing Background */}
      <CircuitBackground />
      
      {/* Decorative premium star map glow background elements */}
      <div className="absolute top-0 right-0 w-full max-w-7xl h-[500px] bg-gradient-to-b from-violet-600/5 via-[#0e0324]/5 to-transparent rounded-full blur-3xl pointer-events-none mx-auto inset-x-0"></div>

      {/* Sticky Main Header bar */}
      <header className="sticky top-0 z-40 w-full bg-[#0a0516]/90 backdrop-blur-md border-b border-[#1b0d2d] shadow-lg shadow-[#000000]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Branding */}
          <div className="flex items-center gap-2.5">
            <DDLogo className="w-10 h-10 shadow-lg shadow-red-500/10" />
            <div>
              <span className="text-lg font-black tracking-wider text-white">
                DDStudyHub
              </span>
              <span className="hidden sm:block text-[9px] font-bold tracking-widest text-violet-400 uppercase">
                Educate · Evaluate · Elevate
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#120722] p-1.5 rounded-2xl border border-violet-950/40">
            <button
              onClick={() => {
                setActiveTab('dashboard');
                setInitialNoteToLaunch(null);
                setInitialVideoToLaunch(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-violet-600/15 text-violet-300 border-b border-violet-500/20 shadow-inner'
                  : 'text-violet-300/60 hover:text-white'
              }`}
            >
              <Layout className="w-4 h-4" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('notes');
                setInitialNoteToLaunch(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'notes'
                  ? 'bg-violet-600/15 text-violet-300 border-b border-violet-500/20 shadow-inner'
                  : 'text-violet-300/60 hover:text-white'
              }`}
            >
              <NotebookIcon className="w-4 h-4 shadow-sm shadow-amber-500/10" />
              <span>Notes</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('videos');
                setInitialVideoToLaunch(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'videos'
                  ? 'bg-violet-600/15 text-violet-300 border-b border-violet-500/20 shadow-inner'
                  : 'text-violet-300/60 hover:text-white'
              }`}
            >
              <CodeEditorIcon className="w-4 h-4 shadow-sm shadow-cyan-500/10" />
              <span>Lectures</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('practice');
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'practice'
                  ? 'bg-violet-600/15 text-violet-300 border-b border-violet-500/20 shadow-inner'
                  : 'text-violet-300/60 hover:text-white'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Practice Tests</span>
            </button>
          </nav>

          {/* User Widget Panel - Desktop */}
          <div className="hidden md:flex items-center gap-4">
            
            {/* XP and Streak badges */}
            <div className="flex items-center gap-2">
              <div className="bg-[#120722] border border-violet-950/60 rounded-xl px-3 py-1.5 flex items-center gap-1.5 text-xs">
                <Flame className="w-4 h-4 text-amber-500 fill-current" />
                <span className="font-bold text-slate-300">{user.streak}🔥</span>
              </div>

              <div className="bg-gradient-to-r from-violet-950 to-[#270c49] border border-violet-900/30 rounded-xl px-3 py-1.5 flex items-center gap-1.5 text-xs">
                <Trophy className="w-4 h-4 text-violet-400" />
                <span className="font-bold text-violet-200">{user.xp} XP</span>
              </div>
            </div>

            {/* Logout trigger */}
            <button
              onClick={handleLogOut}
              title="Log Out Profile"
              className="p-2.5 rounded-xl bg-violet-950/20 hover:bg-red-950/20 text-violet-400 hover:text-red-400 border border-violet-950 hover:border-red-500/20 transition-all cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile responsive toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-violet-950/30 border border-violet-900/40 text-violet-300 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>
      </header>

      {/* Mobile responsive overlay dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden sticky top-18 z-30 w-full bg-[#0a0516] border-b border-violet-950 p-4 space-y-4 animate-[fadeIn_0.15s_ease-out]">
          <div className="flex flex-col gap-2">
            <button
              onClick={() => {
                setActiveTab('dashboard');
                setMobileMenuOpen(false);
              }}
              className={`p-3 rounded-xl text-left text-sm font-semibold flex items-center gap-2 ${
                activeTab === 'dashboard' ? 'bg-violet-900/20 text-violet-400' : 'text-violet-300/70'
              }`}
            >
              <Layout className="w-4 h-4" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('notes');
                setMobileMenuOpen(false);
              }}
              className={`p-3 rounded-xl text-left text-sm font-semibold flex items-center gap-2 ${
                activeTab === 'notes' ? 'bg-violet-900/20 text-violet-400' : 'text-violet-300/70'
              }`}
            >
              <NotebookIcon className="w-4 h-4 shadow-sm shadow-amber-500/10" />
              <span>Notes</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('videos');
                setMobileMenuOpen(false);
              }}
              className={`p-3 rounded-xl text-left text-sm font-semibold flex items-center gap-2 ${
                activeTab === 'videos' ? 'bg-violet-900/20 text-violet-400' : 'text-violet-300/70'
              }`}
            >
              <CodeEditorIcon className="w-4.5 h-4.5" />
              <span>Lectures</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('practice');
                setMobileMenuOpen(false);
              }}
              className={`p-3 rounded-xl text-left text-sm font-semibold flex items-center gap-2 ${
                activeTab === 'practice' ? 'bg-violet-900/20 text-violet-400' : 'text-violet-300/70'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Practice Tests</span>
            </button>
          </div>

          <div className="pt-4 border-t border-violet-950 flex items-center justify-between">
            <div className="flex gap-2">
              <span className="px-2.5 py-1 rounded bg-[#170e2f] border border-violet-950 text-xs font-bold text-amber-500">
                {user.streak}🔥
              </span>
              <span className="px-2.5 py-1 rounded bg-[#170e2f] border border-violet-950 text-xs font-bold text-violet-300">
                {user.xp} XP
              </span>
            </div>

            <button
              onClick={handleLogOut}
              className="text-xs text-red-400 font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Viewport Container */}
      <main id="main-content" className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        
        {activeTab === 'dashboard' && (
          <DashboardOverview
            user={user}
            onNavigateToTab={(tab) => {
              setActiveTab(tab);
              // Clear on redirect
              setInitialNoteToLaunch(null);
              setInitialVideoToLaunch(null);
            }}
            onLaunchNote={handleLaunchNoteFromDashboard}
            onLaunchVideo={handleLaunchVideoFromDashboard}
          />
        )}

        {activeTab === 'notes' && (
          <NotesSection
            key={initialNoteToLaunch?.id || 'notes'}
            user={user}
            onUpdateUser={handleUpdateUser}
            initialNote={initialNoteToLaunch}
          />
        )}

        {activeTab === 'videos' && (
          <VideosSection
            key={initialVideoToLaunch?.id || 'videos'}
            user={user}
            onUpdateUser={handleUpdateUser}
            initialVideo={initialVideoToLaunch}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeSection
            user={user}
            onUpdateUser={handleUpdateUser}
          />
        )}

      </main>

      {/* Footer footer element */}
      <footer className="w-full bg-[#05010b] border-t border-violet-950/50 py-6 text-center text-xs text-violet-400/40 mt-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-white text-sm tracking-wide">DDStudyHub</span>
            <span>·</span>
            <span>Comprehensive offline learning environment</span>
          </div>

          <div className="flex gap-4">
            <a href="#auth-container" className="hover:text-violet-300">Terms of education</a>
            <span>•</span>
            <a href="#auth-container" className="hover:text-violet-300">Privacy policy</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
