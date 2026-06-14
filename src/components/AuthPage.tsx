import React, { useState } from 'react';
import { Mail, Lock, User, Sparkles, GraduationCap, Flame, BookOpen, Award } from 'lucide-react';
import { User as UserType } from '../types';
import DDLogo from './DDLogo';

interface AuthPageProps {
  onLoginSuccess: (user: UserType) => void;
}

export default function AuthPage({ onLoginSuccess }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [email, setEmail] = useState<string>('');
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password || (!isLogin && !username)) {
      setError('Please fill in all layout fields.');
      return;
    }

    setLoading(true);

    // Simulate short loader for polished feel
    setTimeout(() => {
      try {
        const storedUsers = localStorage.getItem('dd_study_users');
        const users: Record<string, { password?: string; userObj: UserType }> = storedUsers 
          ? JSON.parse(storedUsers) 
          : {};

        if (isLogin) {
          // Sign In
          const userKey = email.toLowerCase().trim();
          const record = users[userKey];

          if (!record || record.password !== password) {
            setError('Invalid email or password. Feel free to sign up!');
            setLoading(false);
            return;
          }

          // Update lastActiveDate and streak calculation
          const todayStr = new Date().toISOString().split('T')[0];
          const userObj = record.userObj;
          let newStreak = userObj.streak || 0;

          if (userObj.lastActiveDate) {
            const lastActive = new Date(userObj.lastActiveDate);
            const today = new Date(todayStr);
            const diffTime = Math.abs(today.getTime() - lastActive.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays === 1) {
              newStreak += 1;
            } else if (diffDays > 1) {
              newStreak = 1; // Reset streak if missed a day
            }
          } else {
            newStreak = 1; // First day
          }

          userObj.streak = newStreak;
          userObj.lastActiveDate = todayStr;

          // Save update
          users[userKey].userObj = userObj;
          localStorage.setItem('dd_study_users', JSON.stringify(users));
          localStorage.setItem('dd_active_user', JSON.stringify(userObj));
          
          onLoginSuccess(userObj);
        } else {
          // Sign Up
          const userKey = email.toLowerCase().trim();
          if (users[userKey]) {
            setError('An account with this email already exists.');
            setLoading(false);
            return;
          }

          const newUser: UserType = {
            id: 'u_' + Math.random().toString(36).substring(2, 11),
            email: email.toLowerCase().trim(),
            username: username.trim(),
            xp: 50, // Starter bonus!
            streak: 1,
            completedNotes: [],
            watchedVideos: [],
            solvedQuestions: {},
            bookmarkedNotes: [],
            bookmarkedVideos: [],
            lastActiveDate: new Date().toISOString().split('T')[0]
          };

          users[userKey] = {
            password,
            userObj: newUser
          };

          localStorage.setItem('dd_study_users', JSON.stringify(users));
          localStorage.setItem('dd_active_user', JSON.stringify(newUser));

          onLoginSuccess(newUser);
        }
      } catch (err) {
        setError('An unexpected error occurred. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 800);
  };

  const handleGuestEntry = () => {
    const guestUser: UserType = {
      id: 'guest_' + Math.random().toString(36).substring(2, 9),
      email: 'guest@ddstudyhub.com',
      username: 'Guest Scholar',
      xp: 0,
      streak: 0,
      completedNotes: [],
      watchedVideos: [],
      solvedQuestions: {},
      bookmarkedNotes: [],
      bookmarkedVideos: []
    };
    localStorage.setItem('dd_active_user', JSON.stringify(guestUser));
    onLoginSuccess(guestUser);
  };

  return (
    <div id="auth-container" className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center bg-[#07020d] text-slate-100 relative overflow-hidden font-sans">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-fuchsia-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div id="auth-card" className="w-full max-w-4xl bg-[#140e24] border border-violet-950 rounded-2xl shadow-[0_0_50px_rgba(139,92,246,0.15)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        
        {/* Marketing Info Panel on left */}
        <div className="md:col-span-5 bg-gradient-to-br from-violet-950 via-[#100921] to-[#07020d] p-8 flex flex-col justify-between border-r border-violet-950/50">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <DDLogo className="w-10 h-10 shadow-lg shadow-red-500/20" />
              <span className="text-xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-violet-200 to-fuchsia-300">
                DDStudyHub
              </span>
            </div>

            <div className="space-y-4 pt-4">
              <h2 className="text-2xl font-bold tracking-tight text-white leading-normal">
                Scale Your Academic Potential
              </h2>
              <p className="text-sm text-violet-300/80 leading-relaxed">
                Unlock expert concepts, curated lectures, and real-time self-assessments inside a distraction-free environment.
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3 text-sm text-violet-200/90">
                <div className="p-1 rounded bg-violet-500/10 border border-violet-500/20 text-violet-400">
                  <BookOpen className="w-4 h-4" />
                </div>
                <span>Curated concept summaries</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-violet-200/90">
                <div className="p-1 rounded bg-violet-500/10 border border-violet-500/20 text-violet-400">
                  <Flame className="w-4 h-4" />
                </div>
                <span>Gamified study streaks & points</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-violet-200/90">
                <div className="p-1 rounded bg-violet-500/10 border border-violet-500/20 text-violet-400">
                  <Award className="w-4 h-4" />
                </div>
                <span>Interactive practice questions</span>
              </div>
            </div>
          </div>

          <div className="pt-8 text-xs text-violet-400/50">
            © {new Date().getFullYear()} DDStudyHub. Optimized for modern engineers.
          </div>
        </div>

        {/* Form Panel on right */}
        <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-white mb-2">
              {isLogin ? 'Welcome Back!' : 'Create Your Account'}
            </h3>
            <p className="text-sm text-violet-300/60">
              {isLogin 
                ? 'Sign in to access your saved notes, questions, and daily streaks.' 
                : 'Sign up to register your profile and track active metrics.'}
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-950/50 border border-red-500/30 text-red-200 text-sm rounded-lg flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0 animate-ping"></span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-violet-300/75 mb-1.5">
                  Full Username
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-violet-400">
                    <User className="h-5 w-5" />
                  </span>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. JohnDev"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#1a142e] border border-violet-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 text-sm placeholder-violet-400/40 text-slate-100 transition-all [&:-webkit-autofill]:shadow-[0_0_0_1000px_#1a142e_inset]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-violet-300/75 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-violet-400">
                  <Mail className="h-5 w-5" />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#1a142e] border border-violet-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 text-sm placeholder-violet-400/40 text-slate-100 transition-all [&:-webkit-autofill]:shadow-[0_0_0_1000px_#1a142e_inset]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-violet-300/75 mb-1.5">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-violet-400">
                  <Lock className="h-5 w-5" />
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#1a142e] border border-violet-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 text-sm placeholder-violet-400/40 text-slate-100 transition-all [&:-webkit-autofill]:shadow-[0_0_0_1000px_#1a142e_inset]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 mt-6 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-sm font-semibold rounded-xl text-white shadow-lg shadow-violet-950/80 hover:shadow-violet-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  {isLogin ? 'Sign In Securely' : 'Complete Registration'}
                </>
              )}
            </button>
          </form>

          <div className="mt-6 flex flex-col gap-3">
            <div className="text-center text-xs text-violet-300/40">
              Or connect through an immediate pathway
            </div>
            
            <button
              onClick={handleGuestEntry}
              className="w-full py-2.5 px-4 bg-[#1a1130] border border-violet-900/40 hover:bg-[#231842] text-violet-200 text-xs font-medium rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Continue as Guest (No account needed)
            </button>
          </div>

          <div className="mt-6 pt-4 border-t border-violet-950/40 text-center text-sm text-violet-300/60">
            {isLogin ? "Don't have an account?" : 'Already registered?'}
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              className="ml-1.5 font-semibold text-violet-400 hover:text-violet-300 cursor-pointer outline-none focus:underline"
            >
              {isLogin ? 'Create one now' : 'Sign in instead'}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
