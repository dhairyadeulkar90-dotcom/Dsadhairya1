import React, { useMemo } from 'react';
import { BookOpen, Flame, Trophy, Award, Landmark, Play, Star, ChevronRight, CheckCircle2, Bookmark, GraduationCap, ArrowUpRight, Clock } from 'lucide-react';
import CodeEditorIcon from './CodeEditorIcon';
import NotebookIcon from './NotebookIcon';
import { User, NoteItem, VideoItem } from '../types';
import { MOCK_NOTES, MOCK_VIDEOS } from '../data';

interface DashboardOverviewProps {
  user: User;
  onNavigateToTab: (tab: 'notes' | 'videos' | 'practice') => void;
  onLaunchNote: (note: NoteItem) => void;
  onLaunchVideo: (video: VideoItem) => void;
}

export default function DashboardOverview({ user, onNavigateToTab, onLaunchNote, onLaunchVideo }: DashboardOverviewProps) {
  // Compute levels based on XP
  const levelDetails = useMemo(() => {
    const xp = user.xp;
    let lv = 1;
    let rank = 'Novice Scholar';
    let nextThreshold = 200;
    let prevThreshold = 0;

    if (xp >= 1000) {
      lv = 5;
      rank = 'Sovereign Scholar';
      nextThreshold = 5000;
      prevThreshold = 10000;
    } else if (xp >= 500) {
      lv = 4;
      rank = 'Elite Polymath';
      nextThreshold = 1000;
      prevThreshold = 500;
    } else if (xp >= 250) {
      lv = 3;
      rank = 'Sage Master';
      nextThreshold = 500;
      prevThreshold = 250;
    } else if (xp >= 100) {
      lv = 2;
      rank = 'Adept Innovator';
      nextThreshold = 250;
      prevThreshold = 100;
    }

    const currentProgressPercentage = Math.min(
      100,
      Math.max(0, ((xp - prevThreshold) / (nextThreshold - prevThreshold)) * 100)
    );

    return { lv, rank, nextThreshold, currentProgressPercentage };
  }, [user.xp]);

  // Find bookmarked structures
  const bookmarkedNotesList = useMemo(() => {
    return MOCK_NOTES.filter(n => user.bookmarkedNotes.includes(n.id));
  }, [user.bookmarkedNotes]);

  const bookmarkedVideosList = useMemo(() => {
    return MOCK_VIDEOS.filter(v => user.bookmarkedVideos.includes(v.id));
  }, [user.bookmarkedVideos]);

  // Overall metric counters
  const totalNotesCount = MOCK_NOTES.length;
  const totalVideosCount = MOCK_VIDEOS.length;

  const notesProgressPct = Math.round((user.completedNotes.length / totalNotesCount) * 100) || 0;
  const videosProgressPct = Math.round((user.watchedVideos.length / totalVideosCount) * 100) || 0;

  // Streak comment
  const streakMessage = useMemo(() => {
    if (user.streak === 0) return 'Begin your routine today!';
    if (user.streak <= 2) return 'A strong start! Maintain the momentum.';
    if (user.streak <= 5) return 'Superb daily routine! You are locked in.';
    return 'Unstoppable scholar! Your discipline is remarkable.';
  }, [user.streak]);

  return (
    <div className="space-y-6 animate-[fadeIn_0.15s_ease-out]">
      
      {/* Dynamic Welcome Hero Strip */}
      <div className="bg-gradient-to-r from-violet-950 via-[#190f33] to-[#070110] border border-violet-950/80 p-6 sm:p-8 rounded-2xl relative overflow-hidden shadow-[0_0_40px_rgba(139,92,246,0.1)] flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        {/* Glowing floating decorative light inside card */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none translate-x-20 -translate-y-20"></div>

        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-1.5 text-xs text-violet-400 font-bold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-current animate-pulse text-violet-400" />
            <span>Scholar Workspace Active</span>
          </div>
          <h1 className="text-2.5xl sm:text-3.5xl font-extrabold tracking-tight text-white leading-tight">
            Greetings, {user.username}!
          </h1>
          <p className="text-xs sm:text-sm text-violet-300/60 max-w-xl leading-relaxed">
            Your custom educational dynamic suite is prepared. Explore research briefs, watch core lecture tracks, and complete evaluative diagnostics to build up active metrics.
          </p>
        </div>

        {/* Gamified Streak Badge */}
        <div className="flex items-center gap-4 bg-[#140b2a]/95 border border-violet-900/40 p-4 rounded-xl relative z-10 shadow-lg min-w-[200px] flex-shrink-0">
          <div className="p-3 bg-amber-500/10 rounded-lg text-amber-500 border border-amber-500/25 animate-bounce">
            <Flame className="w-6 h-6 fill-current" />
          </div>
          <div>
            <div className="text-xl font-black text-amber-400 font-mono flex items-baseline gap-1">
              <span>{user.streak}</span>
              <span className="text-xs text-slate-400 font-medium">Days</span>
            </div>
            <div className="text-[10px] sm:text-xs text-violet-300/70 whitespace-nowrap">
              {streakMessage}
            </div>
          </div>
        </div>

      </div>

      {/* Grid of Progression Stats & Levels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Progression and Level Gauge */}
        <div className="lg:col-span-4 bg-[#120a22]/60 border border-violet-950 p-6 rounded-2xl flex flex-col justify-between space-y-4 shadow-md">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white tracking-wide">Scholar Grade Level</h3>
              <span className="px-2.5 py-0.5 rounded bg-violet-600/20 text-violet-300 text-xs font-mono font-bold uppercase tracking-wider">
                Lv. {levelDetails.lv}
              </span>
            </div>

            <div className="text-center py-4 bg-violet-950/20 border border-violet-950/50 rounded-xl">
              <span className="block text-xs uppercase tracking-widest text-violet-300/40 font-bold">Current Rank</span>
              <span className="block text-lg font-black text-white mt-1 uppercase tracking-wide">
                {levelDetails.rank}
              </span>
              <span className="inline-block text-[11px] sm:text-xs text-indigo-400 font-mono mt-1">
                {user.xp} XP total points
              </span>
            </div>

            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs text-violet-300/60">
                <span>Next level milestone</span>
                <span>{user.xp} / {levelDetails.nextThreshold} XP</span>
              </div>
              
              <div className="w-full h-2 bg-violet-950 rounded-full overflow-hidden border border-violet-950/60">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full transition-all duration-700"
                  style={{ width: `${levelDetails.currentProgressPercentage}%` }}
                ></div>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-violet-300/40 leading-relaxed text-center">
            Complete study notes (+15 XP), watch video sessions (+20 XP), and get correct practice questions (+15 XP) to upgrade.
          </p>
        </div>

        {/* Dynamic Study Checklist */}
        <div className="lg:col-span-8 bg-[#120a22]/60 border border-violet-950 p-6 rounded-2xl space-y-4 shadow-md">
          <h3 className="text-sm font-bold text-white tracking-wide">Active Learning Tracker</h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* Notes Checklist */}
            <div className="p-4 bg-[#140b28]/60 border border-violet-950 rounded-xl flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-2 rounded bg-violet-500/10 text-violet-400">
                  <NotebookIcon className="w-5 h-5 shadow-sm shadow-amber-500/10" />
                </div>
                <span className="text-xs font-mono font-bold text-violet-300 bg-violet-950/50 px-1.5 py-0.5 rounded">
                  {user.completedNotes.length} / {totalNotesCount}
                </span>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-0.5">Notes Mastered</h4>
                <div className="flex items-center justify-between text-xs text-violet-300/50 mt-1">
                  <span>Reading completion</span>
                  <span className="font-semibold">{notesProgressPct}%</span>
                </div>
                <div className="w-full h-1 bg-violet-950 rounded-full mt-1.5 overflow-hidden">
                  <div className="h-full bg-violet-500 transition-all duration-300" style={{ width: `${notesProgressPct}%` }}></div>
                </div>
              </div>
            </div>

            {/* Videos Checklist */}
            <div className="p-4 bg-[#140b28]/60 border border-violet-950 rounded-xl flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-2 rounded bg-fuchsia-500/10 text-fuchsia-400">
                  <CodeEditorIcon className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-bold text-fuchsia-300 bg-violet-950/50 px-1.5 py-0.5 rounded">
                  {user.watchedVideos.length} / {totalVideosCount}
                </span>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-0.5">Lectures Watched</h4>
                <div className="flex items-center justify-between text-xs text-fuchsia-300/50 mt-1">
                  <span>Watch completion</span>
                  <span className="font-semibold">{videosProgressPct}%</span>
                </div>
                <div className="w-full h-1 bg-violet-950 rounded-full mt-1.5 overflow-hidden">
                  <div className="h-full bg-fuchsia-500 transition-all duration-300" style={{ width: `${videosProgressPct}%` }}></div>
                </div>
              </div>
            </div>

            {/* Questions Checklist */}
            <div className="p-4 bg-[#140b28]/60 border border-violet-950 rounded-xl flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-2 rounded bg-indigo-500/10 text-indigo-400">
                  <Award className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-bold text-indigo-300 bg-violet-950/50 px-1.5 py-0.5 rounded">
                  {Object.keys(user.solvedQuestions).length} Solved
                </span>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-0.5">Practice Tests</h4>
                <div className="flex items-center justify-between text-xs text-indigo-300/50 mt-1">
                  <span>Correct Answer hits</span>
                  <span className="font-semibold">
                    {Object.values(user.solvedQuestions).filter(s => s === 'correct').length}
                  </span>
                </div>
                <button
                  onClick={() => onNavigateToTab('practice')}
                  className="w-full text-center text-[10px] text-indigo-400 font-bold uppercase tracking-wider hover:text-indigo-300 block pt-2 duration-150 cursor-pointer"
                >
                  Start practice round →
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Bookmarks Section */}
      <div className="p-5 sm:p-6 bg-[#120a22]/60 border border-violet-950 rounded-2xl space-y-4 shadow-md">
        <h3 className="text-sm font-bold text-white tracking-wide flex items-center gap-2">
          <Bookmark className="w-4 h-4 text-violet-400 fill-current opacity-80" />
          <span>Active Bookmarks ({bookmarkedNotesList.length + bookmarkedVideosList.length})</span>
        </h3>

        {bookmarkedNotesList.length === 0 && bookmarkedVideosList.length === 0 ? (
          <div className="py-8 bg-violet-950/10 border border-violet-950/20 text-center rounded-xl p-4 text-slate-500">
            <Bookmark className="w-10 h-10 text-violet-950 mx-auto mb-2" />
            <div className="text-xs font-medium text-violet-300/60">No items are bookmarked yet.</div>
            <p className="text-[10px] sm:text-xs text-slate-500 max-w-sm mx-auto mt-1">
              Mark custom notes or lectures using the bookmark icon to list them here for rapid navigation.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Bookmarked Notes list */}
            {bookmarkedNotesList.map((note) => (
              <div
                key={note.id}
                onClick={() => onLaunchNote(note)}
                className="p-4 bg-[#140b28]/80 hover:bg-[#1c1236]/90 border border-violet-950 hover:border-violet-500/20 rounded-xl transition-all cursor-pointer flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-violet-600/10 text-violet-400 border border-violet-500/10">
                    <NotebookIcon className="w-4 h-4 shadow-sm shadow-amber-500/10" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-violet-300 duration-150 line-clamp-1">
                      {note.title}
                    </h4>
                    <span className="text-[10px] text-violet-300/40 font-mono uppercase tracking-wider">
                      Brief • {note.difficulty}
                    </span>
                  </div>
                </div>

                <div className="p-1 rounded-lg bg-violet-950/50 text-violet-405 group-hover:translate-x-1 duration-150">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            ))}

            {/* Bookmarked Videos list */}
            {bookmarkedVideosList.map((video) => (
              <div
                key={video.id}
                onClick={() => onLaunchVideo(video)}
                className="p-4 bg-[#140b28]/80 hover:bg-[#1c1236]/90 border border-violet-950 hover:border-violet-500/20 rounded-xl transition-all cursor-pointer flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-fuchsia-600/10 text-fuchsia-400 border border-fuchsia-500/10">
                    <CodeEditorIcon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-violet-300 duration-150 line-clamp-1">
                      {video.title}
                    </h4>
                    <span className="text-[10px] text-fuchsia-300/50 font-mono uppercase tracking-wider">
                      Lecture Video • {video.duration}
                    </span>
                  </div>
                </div>

                <div className="p-1 rounded-lg bg-violet-950/50 text-violet-400 group-hover:translate-x-1 duration-150">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            ))}

          </div>
        )}
      </div>

    </div>
  );
}
