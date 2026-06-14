import React, { useState, useMemo } from 'react';
import { BookOpen, Search, Bookmark, ChevronLeft, Calendar, User, Eye, CheckCircle2, ChevronRight, BookmarkCheck, LayoutGrid, Type, Copy, Check } from 'lucide-react';
import NotebookIcon from './NotebookIcon';
import { MOCK_NOTES, SUBJECTS } from '../data';
import { NoteItem, User as UserType } from '../types';

interface NotesSectionProps {
  user: UserType;
  onUpdateUser: (updatedUser: UserType) => void;
  initialNote?: NoteItem | null;
  key?: string;
}

// Simple custom renderer to make the markdown text look gorgeous in Tailwind
function RenderFormattedContent({ content }: { content: string }) {
  const [copiedIndex, setCopiedIndex] = useState<Record<number, boolean>>({});

  const handleCopyCode = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex((prev) => ({ ...prev, [idx]: true }));
    setTimeout(() => {
      setCopiedIndex((prev) => ({ ...prev, [idx]: false }));
    }, 2000);
  };

  const parsedBlocks = useMemo(() => {
    const lines = content.split('\n');
    const blocks: { type: 'header' | 'subheader' | 'list' | 'text' | 'code' | 'table' | 'quote' | 'divider'; value: string; codeLang?: string }[] = [];
    let currentCode: string[] = [];
    let isCode = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (line.slice(0, 3) === '```') {
        if (isCode) {
          blocks.push({ type: 'code', value: currentCode.join('\n'), codeLang: 'typescript' });
          currentCode = [];
          isCode = false;
        } else {
          isCode = true;
        }
        continue;
      }

      if (isCode) {
        currentCode.push(line);
        continue;
      }

      // Check format lines
      if (line.slice(0, 3) === '###') {
        blocks.push({ type: 'subheader', value: line.slice(3).trim() });
      } else if (line.slice(0, 2) === '##') {
        blocks.push({ type: 'header', value: line.slice(2).trim() });
      } else if (line.slice(0, 3) === '---') {
        blocks.push({ type: 'divider', value: '' });
      } else if (line.trim().slice(0, 1) === '*' || line.trim().slice(0, 1) === '-') {
        blocks.push({ type: 'list', value: line.trim().slice(1).trim() });
      } else if (line.trim().slice(0, 1) === '|' && line.includes('---')) {
        // Table lines divider - ignore
        continue;
      } else if (line.trim().slice(0, 1) === '|') {
        blocks.push({ type: 'table', value: line });
      } else if (line.slice(0, 1) === '>') {
        blocks.push({ type: 'quote', value: line.slice(1).trim() });
      } else if (line.trim() !== '') {
        blocks.push({ type: 'text', value: line });
      }
    }

    return blocks;
  }, [content]);

  let codeBlockCounter = 0;

  return (
    <div className="space-y-4 text-slate-300 leading-relaxed text-base antialiased">
      {parsedBlocks.map((block, idx) => {
        switch (block.type) {
          case 'header':
            return (
              <h2 key={idx} className="text-xl sm:text-2xl font-bold text-white pt-6 pb-2 border-b border-violet-950/40 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-violet-500 to-fuchsia-500 rounded-sm"></span>
                {block.value}
              </h2>
            );
          case 'subheader':
            return (
              <h3 key={idx} className="text-lg font-semibold text-violet-200 pt-4 pb-1">
                {block.value}
              </h3>
            );
          case 'quote':
            return (
              <blockquote key={idx} className="p-4 my-2 border-l-4 border-violet-500 bg-[#161026] text-violet-200/90 rounded-r-xl italic">
                {block.value}
              </blockquote>
            );
          case 'divider':
            return <hr key={idx} className="my-6 border-violet-950/50" />;
          case 'list': {
            // Replace simple markdown ticks inside listing items
            const cleanVal = block.value.replace(/`([^`]+)`/g, '<code class="bg-violet-950/60 px-1.5 py-0.5 rounded text-fuchsia-300 text-sm font-mono">$1</code>');
            return (
              <ul key={idx} className="list-disc pl-6 space-y-1 my-1">
                <li dangerouslySetInnerHTML={{ __html: cleanVal }}></li>
              </ul>
            );
          }
          case 'code': {
            const currentCounter = codeBlockCounter++;
            return (
              <div key={idx} className="relative rounded-xl border border-violet-900/30 overflow-hidden my-4 bg-[#0a0515] font-mono shadow-inner group">
                <div className="flex items-center justify-between px-4 py-2 bg-[#120a22] border-b border-violet-950/50 text-xs text-violet-300/60">
                  <span>code-snippet.ts</span>
                  <button
                    onClick={() => handleCopyCode(block.value, currentCounter)}
                    className="flex items-center gap-1 hover:text-violet-200 bg-violet-950/30 hover:bg-violet-950/70 py-1 px-2 rounded-lg transition-all cursor-pointer"
                  >
                    {copiedIndex[currentCounter] ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 text-xs sm:text-sm text-indigo-200 overflow-x-auto whitespace-pre leading-relaxed">
                  <code>{block.value}</code>
                </pre>
              </div>
            );
          }
          case 'table': {
            const cols = block.value.split('|').filter(c => c.trim() !== '');
            return (
              <div key={idx} className="overflow-x-auto my-2">
                <table className="min-w-full divide-y divide-violet-950/40 border border-violet-950/40 rounded-xl overflow-hidden bg-[#120a22]/30 text-sm">
                  <tbody>
                    <tr className="divide-x divide-violet-950/40">
                      {cols.map((col, cIdx) => (
                        <td key={cIdx} className="px-4 py-3 text-slate-300 font-medium">
                          {col.trim()}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            );
          }
          default: {
            // Replace bold syntax **...** and backtick tags inside text
            const boldVal = block.value
              .replace(/\*\*([^*]+)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
              .replace(/`([^`]+)`/g, '<code class="bg-violet-950/60 px-1.5 py-0.5 rounded text-fuchsia-300 text-xs sm:text-sm font-mono">$1</code>');
            return <p key={idx} className="my-3 text-slate-300" dangerouslySetInnerHTML={{ __html: boldVal }}></p>;
          }
        }
      })}
    </div>
  );
}

export default function NotesSection({ user, onUpdateUser, initialNote }: NotesSectionProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedNote, setSelectedNote] = useState<NoteItem | null>(initialNote || null);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');

  // Filter notes
  const filteredNotes = useMemo(() => {
    return MOCK_NOTES.filter((note) => {
      const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            note.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            note.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSubject = selectedSubject === 'all' || note.subject === selectedSubject;
      return matchesSearch && matchesSubject;
    });
  }, [searchQuery, selectedSubject]);

  const handleToggleBookmark = (noteId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const bookmarkedNotes = [...user.bookmarkedNotes];
    const isBookmarked = bookmarkedNotes.includes(noteId);
    
    let updatedBookmarks;
    if (isBookmarked) {
      updatedBookmarks = bookmarkedNotes.filter(id => id !== noteId);
    } else {
      updatedBookmarks = [...bookmarkedNotes, noteId];
    }

    onUpdateUser({
      ...user,
      bookmarkedNotes: updatedBookmarks
    });
  };

  const handleMarkAsRead = (noteId: string) => {
    if (user.completedNotes.includes(noteId)) return;

    onUpdateUser({
      ...user,
      completedNotes: [...user.completedNotes, noteId],
      xp: user.xp + 15 // Reward XP on completion
    });
  };

  const isCompleted = (noteId: string) => user.completedNotes.includes(noteId);
  const isBookmarked = (noteId: string) => user.bookmarkedNotes.includes(noteId);

  return (
    <div className="space-y-6">
      
      {selectedNote ? (
        /* Reading View */
        <div className="bg-[#120a22]/60 border border-violet-950/55 rounded-2xl p-4 sm:p-8 animate-[fadeIn_0.2s_ease-out] relative">
          
          {/* Header Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-violet-950/40">
            <button
              onClick={() => setSelectedNote(null)}
              className="flex items-center gap-2 text-violet-300 hover:text-violet-100 bg-[#1e133a] hover:bg-[#281b4e] py-2 px-4 rounded-xl text-sm transition-all cursor-pointer border border-violet-900/30"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to Library</span>
            </button>

            <div className="flex items-center gap-2">
              {/* Size Buttons */}
              <button
                onClick={() => setFontSize(prev => prev === 'normal' ? 'large' : prev === 'large' ? 'xlarge' : 'normal')}
                title="Change Text Size"
                className="p-2 rounded-xl bg-violet-950/30 hover:bg-violet-950 border border-violet-900/40 text-violet-300 hover:text-violet-100 transition-all cursor-pointer flex items-center gap-1 text-xs"
              >
                <Type className="w-4 h-4" />
                <span className="uppercase font-semibold">{fontSize}</span>
              </button>

              <button
                onClick={(e) => handleToggleBookmark(selectedNote.id, e)}
                className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
                  isBookmarked(selectedNote.id)
                    ? 'bg-violet-600/20 border-violet-500/40 text-violet-400'
                    : 'bg-violet-950/30 border-violet-900/40 text-violet-300 hover:text-violet-100 hover:bg-violet-950'
                }`}
              >
                {isBookmarked(selectedNote.id) ? (
                  <BookmarkCheck className="w-5 h-5" />
                ) : (
                  <Bookmark className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Meta Content */}
          <div className="mb-6 space-y-4">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-violet-600/10 text-violet-400 border border-violet-500/20 shadow-inner">
                {selectedNote.subject}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-fuchsia-600/10 text-fuchsia-400 border border-fuchsia-500/20 shadow-inner">
                {selectedNote.category}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-medium border shadow-inner ${
                selectedNote.difficulty === 'Beginner' ? 'bg-emerald-600/10 text-emerald-400 border-emerald-500/20' :
                selectedNote.difficulty === 'Intermediate' ? 'bg-amber-600/10 text-amber-400 border-amber-500/20' :
                'bg-red-600/10 text-red-100 border-red-500/20'
              }`}>
                {selectedNote.difficulty}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3.5xl font-bold tracking-tight text-white leading-tight">
              {selectedNote.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-violet-300/60 pb-2">
              <div className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-violet-400" />
                <span>Published by <strong className="text-violet-300">{selectedNote.author}</strong></span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-violet-400" />
                <span>{selectedNote.readTime}</span>
              </div>
            </div>

            {/* Note Read-status state */}
            <div className="p-4 bg-violet-950/20 border border-violet-900/30 rounded-xl flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-sm font-semibold text-violet-200">
                  {isCompleted(selectedNote.id) ? 'Note Finished! 👍' : 'Earn study rewards!'}
                </div>
                <p className="text-xs text-violet-400/80">
                  {isCompleted(selectedNote.id) 
                    ? 'You have fully read this concept and received +15 XP.' 
                    : 'Analyze the material, solve the core snippets and complete the note for active XP points.'}
                </p>
              </div>

              {!isCompleted(selectedNote.id) ? (
                <button
                  onClick={() => handleMarkAsRead(selectedNote.id)}
                  className="py-2 px-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-xs font-semibold rounded-xl text-white shadow-lg shadow-violet-950 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mark as Completed (+15 XP)</span>
                </button>
              ) : (
                <div className="flex items-center gap-1 text-emerald-400 text-sm font-semibold">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Done</span>
                </div>
              )}
            </div>
          </div>

          {/* Actual Reader block */}
          <div className={`mt-6 ${
            fontSize === 'large' ? 'text-lg [&_p]:text-lg [&_li]:text-lg' : 
            fontSize === 'xlarge' ? 'text-xl [&_p]:text-xl [&_li]:text-xl' : 
            'text-base'
          }`}>
            <RenderFormattedContent content={selectedNote.content} />
          </div>

          {/* Footer Navigation */}
          <div className="mt-12 pt-6 border-t border-violet-950/50 flex justify-between items-center">
            <button
              onClick={() => setSelectedNote(null)}
              className="text-sm text-violet-400 hover:text-violet-200 flex items-center gap-1 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to Library</span>
            </button>
            
            <div className="text-xs text-slate-500">
              Read ID: {selectedNote.id}
            </div>
          </div>

        </div>
      ) : (
        /* Grid Index View */
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#120a22]/40 border border-violet-950/30 p-4 rounded-2xl">
            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedSubject('all')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                  selectedSubject === 'all'
                    ? 'bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-500/20'
                    : 'bg-violet-950/30 border-violet-950 text-violet-300 hover:border-violet-800 hover:text-white'
                }`}
              >
                All Subjects
              </button>
              {SUBJECTS.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setSelectedSubject(sub.name)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                    selectedSubject === sub.name
                      ? 'bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-500/20'
                      : 'bg-violet-950/30 border-violet-950 text-violet-300 hover:border-violet-800 hover:text-white'
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>

            {/* Simple Search bar */}
            <div className="relative w-full md:w-80">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-violet-400">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes..."
                className="w-full pl-9 pr-4 py-2 bg-[#170e2b]/60 border border-violet-950 rounded-xl focus:outline-none focus:ring-1 focus:ring-violet-500 text-xs sm:text-sm placeholder-violet-400/40 text-slate-100 transition-all"
              />
            </div>
          </div>

          {/* List/Grid of notes */}
          {filteredNotes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredNotes.map((note) => {
                const noteIsCompleted = isCompleted(note.id);
                const noteIsBookmarked = isBookmarked(note.id);
                
                return (
                  <div
                    key={note.id}
                    onClick={() => setSelectedNote(note)}
                    className="p-5 sm:p-6 bg-[#160f28]/70 hover:bg-[#1f1638] border border-violet-950 hover:border-violet-500/30 rounded-2xl transition-all shadow-md hover:shadow-[0_0_20px_rgba(139,92,246,0.1)] group flex flex-col justify-between cursor-pointer relative overflow-hidden"
                  >
                    {/* Glowing highlight corner */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-violet-500/5 to-transparent rounded-tr-2xl pointer-events-none"></div>

                    <div className="space-y-4">
                      {/* Meta Tags line */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-600/10 text-violet-400 border border-violet-500/10">
                          {note.subject}
                        </span>
                        
                        <div className="flex items-center gap-1.5">
                          {noteIsCompleted && (
                            <span className="p-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" title="Completed">
                              <CheckCircle2 className="w-4 h-4" />
                            </span>
                          )}

                          <button
                            onClick={(e) => handleToggleBookmark(note.id, e)}
                            className={`p-1.5 rounded-lg border transition-all ${
                              noteIsBookmarked 
                                ? 'bg-violet-600/10 border-violet-500/30 text-violet-400' 
                                : 'bg-violet-950/30 border-violet-950 text-violet-400/40 hover:text-violet-300'
                            }`}
                          >
                            <Bookmark className="w-4 h-4 fill-current opacity-80" />
                          </button>
                        </div>
                      </div>

                      {/* Header Title & Summary */}
                      <div className="space-y-2">
                        <h3 className="text-lg font-bold text-white group-hover:text-violet-300 duration-150 leading-snug">
                          {note.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-violet-200/50 line-clamp-3">
                          {note.summary}
                        </p>
                      </div>
                    </div>

                    {/* Bottom strip details */}
                    <div className="mt-5 pt-4 border-t border-violet-950/40 flex items-center justify-between text-xs text-violet-400/60">
                      <div className="flex items-center gap-2">
                        <span className="text-violet-300 font-medium">{note.category}</span>
                        <span>•</span>
                        <span>{note.readTime}</span>
                      </div>

                      <div className="flex items-center gap-1 font-semibold text-violet-400 group-hover:translate-x-1 duration-150">
                        <span>Read Note</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-12 bg-[#120a22]/30 border border-violet-950/20 rounded-2xl flex flex-col items-center justify-center text-center p-6 text-slate-400">
              <NotebookIcon className="w-12 h-12 shadow-sm shadow-amber-500/10 mb-3" />
              <h3 className="text-lg font-semibold text-white mb-1">No study files found</h3>
              <p className="text-xs text-slate-500 max-w-sm">
                Try loosening your filters or typing a different keyword into the search bar.
              </p>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
