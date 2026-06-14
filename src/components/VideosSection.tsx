import React, { useState, useMemo } from 'react';
import { Play, Search, Bookmark, CheckCircle2, ChevronLeft, User, Clock, Info, ShieldAlert, Youtube, BookmarkCheck } from 'lucide-react';
import { MOCK_VIDEOS, SUBJECTS } from '../data';
import { VideoItem, User as UserType } from '../types';

interface VideosSectionProps {
  user: UserType;
  onUpdateUser: (updatedUser: UserType) => void;
  initialVideo?: VideoItem | null;
  key?: string;
}

export default function VideosSection({ user, onUpdateUser, initialVideo }: VideosSectionProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(initialVideo || null);

  const filteredVideos = useMemo(() => {
    return MOCK_VIDEOS.filter((video) => {
      const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            video.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            video.instructor.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSubject = selectedSubject === 'all' || video.subject === selectedSubject;
      return matchesSearch && matchesSubject;
    });
  }, [searchQuery, selectedSubject]);

  const handleToggleBookmark = (videoId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const bookmarkedVideos = [...user.bookmarkedVideos];
    const isBookmarked = bookmarkedVideos.includes(videoId);

    let updatedBookmarks;
    if (isBookmarked) {
      updatedBookmarks = bookmarkedVideos.filter(id => id !== videoId);
    } else {
      updatedBookmarks = [...bookmarkedVideos, videoId];
    }

    onUpdateUser({
      ...user,
      bookmarkedVideos: updatedBookmarks
    });
  };

  const handleMarkAsWatched = (videoId: string) => {
    if (user.watchedVideos.includes(videoId)) return;

    onUpdateUser({
      ...user,
      watchedVideos: [...user.watchedVideos, videoId],
      xp: user.xp + 20 // Award +20 XP on watched
    });
  };

  const isWatched = (videoId: string) => user.watchedVideos.includes(videoId);
  const isBookmarked = (videoId: string) => user.bookmarkedVideos.includes(videoId);

  return (
    <div className="space-y-6">
      
      {activeVideo ? (
        /* Video Player Screen */
        <div className="bg-[#120a22]/60 border border-violet-950/55 rounded-2xl p-4 sm:p-6 md:p-8 animate-[fadeIn_0.2s_ease-out] space-y-6">
          
          {/* Back Menu */}
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-violet-950/40">
            <button
              onClick={() => setActiveVideo(null)}
              className="flex items-center gap-2 text-violet-300 hover:text-violet-100 bg-[#1e133a] hover:bg-[#281b4e] py-2 px-4 rounded-xl text-sm transition-all cursor-pointer border border-violet-900/30"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to Lectures</span>
            </button>

            <button
              onClick={(e) => handleToggleBookmark(activeVideo.id, e)}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                isBookmarked(activeVideo.id)
                  ? 'bg-violet-600/20 border-violet-500/40 text-violet-400'
                  : 'bg-violet-950/30 border-violet-900/40 text-violet-300 hover:text-violet-100'
              }`}
              title="Bookmark Lecture"
            >
              {isBookmarked(activeVideo.id) ? (
                <BookmarkCheck className="w-5 h-5" />
              ) : (
                <Bookmark className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* YouTube Embed Player Wrapper */}
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-violet-950 shadow-2xl">
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
              title={activeVideo.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              referrerPolicy="no-referrer"
              className="absolute top-0 left-0 w-full h-full"
            ></iframe>
          </div>

          {/* Video Metadata block */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-violet-600/10 text-violet-400 border border-violet-500/20 shadow-inner">
                  {activeVideo.subject}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-600/10 text-rose-400 border border-red-500/20 flex items-center gap-1">
                  <Youtube className="w-3.5 h-3.5" />
                  <span>YouTube Video</span>
                </span>
              </div>

              <h1 className="text-xl sm:text-2.5xl font-bold tracking-tight text-white leading-tight">
                {activeVideo.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-violet-300/50">
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4 text-violet-400" />
                  <span>Instructor: <strong className="text-violet-200">{activeVideo.instructor}</strong></span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-violet-400" />
                  <span>Duration: {activeVideo.duration}</span>
                </div>
              </div>

              <div className="p-4 bg-violet-950/10 border border-violet-950/50 rounded-xl">
                <h4 className="text-xs font-bold uppercase tracking-wider text-violet-300/80 mb-1.5 flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-violet-400" />
                  <span>Lecture Summary</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeVideo.description}
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#140b28]/60 border border-violet-950/45 p-6 rounded-2xl flex flex-col justify-between space-y-4 h-fit">
              <div>
                <h4 className="text-sm font-bold text-white mb-2">Lecture Goals</h4>
                <ul className="text-xs text-violet-200/70 space-y-2">
                  <li className="flex items-start gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-violet-400 mt-1.5 flex-shrink-0"></span>
                    <span>Complete the full video presentation.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-violet-400 mt-1.5 flex-shrink-0"></span>
                    <span>Practice snippets in local runtime.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-violet-400 mt-1.5 flex-shrink-0"></span>
                    <span>Unlock practice questions on this subject.</span>
                  </li>
                </ul>
              </div>

              {/* Watched Action button */}
              <div className="pt-4 border-t border-violet-950/40">
                {!isWatched(activeVideo.id) ? (
                  <button
                    onClick={() => handleMarkAsWatched(activeVideo.id)}
                    className="w-full py-2.5 px-4 bg-gradient-to-r from-violet-600 to-[#9d0ff5] hover:from-violet-500 hover:to-[#ae1fff] text-xs font-bold rounded-xl text-white shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Mark as Complete (+20 XP)</span>
                  </button>
                ) : (
                  <div className="p-3 bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Done! Lecture Completed (+20 XP)</span>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>
      ) : (
        /* Video Grid List view */
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#120a22]/40 border border-violet-950/30 p-4 rounded-2xl">
            {/* Filter subject triggers */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedSubject('all')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all border cursor-pointer ${
                  selectedSubject === 'all'
                    ? 'bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-500/25'
                    : 'bg-violet-950/30 border-violet-950 text-violet-300 hover:border-violet-800'
                }`}
              >
                All Subjects
              </button>
              {SUBJECTS.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setSelectedSubject(sub.name)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all border cursor-pointer ${
                    selectedSubject === sub.name
                      ? 'bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-500/25'
                      : 'bg-violet-950/30 border-violet-950 text-violet-300 hover:border-violet-800'
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>

            {/* Navigation query */}
            <div className="relative w-full md:w-80">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-violet-400">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search lectures..."
                className="w-full pl-9 pr-4 py-2 bg-[#170e2b]/60 border border-violet-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-violet-500 text-xs sm:text-sm placeholder-violet-400/40 text-slate-100"
              />
            </div>
          </div>

          {/* Videos Grid */}
          {filteredVideos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVideos.map((video) => {
                const videoIsWatched = isWatched(video.id);
                const videoIsBookmarked = isBookmarked(video.id);
                
                return (
                  <div
                    key={video.id}
                    onClick={() => setActiveVideo(video)}
                    className="p-5 bg-[#160f28]/70 hover:bg-[#1e153a] border border-violet-950 hover:border-violet-500/30 rounded-2xl transition-all shadow-md hover:shadow-[0_0_20px_rgba(139,92,246,0.1)] group flex flex-col justify-between cursor-pointer relative overflow-hidden"
                  >
                    
                    {/* Fake Video Thumbnail preview with nice gradients & overlay play icon */}
                    <div className="relative w-full aspect-video rounded-xl bg-violet-950/30 mb-4 overflow-hidden border border-violet-950/60 flex items-center justify-center">
                      {/* Gradient Backdrop */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-[#160938] via-indigo-950/80 to-[#270b43] group-hover:scale-105 duration-300"></div>
                      
                      {/* High-quality YouTube Thumbnail reference background */}
                      <img
                        src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                        alt={video.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 duration-300"
                        referrerPolicy="no-referrer"
                      />

                      {/* Overlays */}
                      <div className="absolute top-2 right-2 flex gap-1.5 items-center">
                        {videoIsWatched && (
                          <span className="p-1 rounded-lg bg-emerald-500/90 text-white shadow-md text-xs font-bold flex items-center justify-center">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded-lg bg-black/80 border border-violet-900/30 text-[10px] sm:text-xs font-mono text-white select-none">
                          {video.duration}
                        </span>
                      </div>

                      {/* Absolute play glyph */}
                      <div className="z-10 w-12 h-12 rounded-full bg-violet-600 group-hover:bg-violet-500 text-white flex items-center justify-center shadow-lg shadow-violet-950/80 group-hover:scale-110 active:scale-95 duration-200">
                        <Play className="w-6 h-6 fill-current pl-0.5" />
                      </div>
                    </div>

                    <div className="space-y-3 flex-grow flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-[11px] font-semibold text-violet-400 capitalize">
                            {video.subject}
                          </span>

                          <button
                            onClick={(e) => handleToggleBookmark(video.id, e)}
                            className={`p-1 rounded-md border transition-all ${
                              videoIsBookmarked 
                                ? 'bg-violet-600/10 border-violet-500/30 text-violet-400' 
                                : 'bg-transparent border-transparent text-violet-400/40 hover:text-violet-300'
                            }`}
                          >
                            <Bookmark className="w-4 h-4 fill-current opacity-70" />
                          </button>
                        </div>

                        <h3 className="text-base font-bold text-white group-hover:text-violet-300 leading-snug duration-150 line-clamp-2">
                          {video.title}
                        </h3>
                        <p className="text-xs text-violet-200/50 line-clamp-2 leading-relaxed">
                          {video.description}
                        </p>
                      </div>

                      {/* Instructor sub-label */}
                      <div className="pt-3 mt-2 border-t border-violet-950/40 text-[11px] text-violet-400/50 flex justify-between items-center">
                        <span>By {video.instructor}</span>
                        <span className="font-semibold text-violet-500 group-hover:text-violet-400 flex items-center gap-0.5">
                          Watch Lecture
                        </span>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-12 bg-[#120a22]/30 border border-violet-950/20 rounded-2xl flex flex-col items-center justify-center text-center p-6 text-slate-400">
              <Youtube className="w-12 h-12 text-violet-600/40 mb-3" />
              <h3 className="text-lg font-semibold text-white mb-1">No video lectures found</h3>
              <p className="text-xs text-slate-500 max-w-sm">
                Try typing a different keyword or matching a different subject banner.
              </p>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
