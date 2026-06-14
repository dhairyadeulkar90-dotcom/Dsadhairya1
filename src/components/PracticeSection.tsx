import React, { useState, useMemo } from 'react';
import { Award, CheckCircle2, ChevronRight, HelpCircle, RefreshCw, XCircle, Play, Info, Flame, Trophy } from 'lucide-react';
import { MOCK_QUESTIONS, SUBJECTS } from '../data';
import { QuestionItem, User as UserType } from '../types';

interface PracticeSectionProps {
  user: UserType;
  onUpdateUser: (updatedUser: UserType) => void;
}

export default function PracticeSection({ user, onUpdateUser }: PracticeSectionProps) {
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [quizState, setQuizState] = useState<'idle' | 'active' | 'summary'>('idle');
  
  // Quiz Session State variables
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [answeredNum, setAnsweredNum] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [xpEarnedThisRound, setXpEarnedThisRound] = useState<number>(0);

  // Initialize Quiz Session
  const startQuiz = (subj: string) => {
    // Collect questions matching query
    let list = MOCK_QUESTIONS;
    if (subj !== 'all') {
      list = MOCK_QUESTIONS.filter(q => q.subject === subj);
    }
    
    // Shuffle lists for dynamic variance
    const shuffled = [...list].sort(() => Math.random() - 0.5);
    
    // Choose up to 5 questions or list size
    const finalSelection = shuffled.slice(0, 5);

    if (finalSelection.length === 0) {
      alert('No database equations available on this topic yet!');
      return;
    }

    setQuestions(finalSelection);
    setCurrentIndex(0);
    setSelectedOptionIndex(null);
    setAnsweredNum(0);
    setCorrectCount(0);
    setXpEarnedThisRound(0);
    setQuizState('active');
  };

  const handleSelectOption = (index: number) => {
    if (selectedOptionIndex !== null) return; // Answered already

    setSelectedOptionIndex(index);
    const activeQ = questions[currentIndex];
    const isCorrect = index === activeQ.correctOptionIndex;

    // Build copy of user solved record
    const updatedSolved = { ...user.solvedQuestions };
    updatedSolved[activeQ.id] = isCorrect ? 'correct' : 'incorrect';

    let earnedXP = 0;
    if (isCorrect) {
      earnedXP = 15; // +15 XP for correct
      setCorrectCount(prev => prev + 1);
    } else {
      earnedXP = 2; // +2 consolation XP for attempting!
    }

    setXpEarnedThisRound(prev => prev + earnedXP);
    
    // Update user profile parameters
    onUpdateUser({
      ...user,
      solvedQuestions: updatedSolved,
      xp: user.xp + earnedXP
    });
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOptionIndex(null);
    } else {
      setQuizState('summary');
    }
  };

  // Helper stats
  const activeQ = questions[currentIndex];
  
  // Total solved metrics overall
  const overallMetrics = useMemo(() => {
    const solvedKeys = Object.keys(user.solvedQuestions);
    const correct = solvedKeys.filter(k => user.solvedQuestions[k] === 'correct').length;
    return {
      totalSolved: solvedKeys.length,
      correctSolved: correct,
      accuracyRate: solvedKeys.length > 0 ? Math.round((correct / solvedKeys.length) * 100) : 0
    };
  }, [user.solvedQuestions]);

  return (
    <div className="space-y-6">
      
      {quizState === 'idle' && (
        /* Introductory Overview Panel */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch animate-[fadeIn_0.15s_ease-out]">
          
          {/* Main Select Area */}
          <div className="lg:col-span-8 bg-[#120a22]/60 border border-violet-950/55 p-6 sm:p-8 rounded-2xl space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-violet-600/10 border border-violet-500/30 flex items-center justify-center text-violet-400">
                <HelpCircle className="w-6 h-6" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                DDStudyHub Performance Evaluations
              </h2>
              <p className="text-sm text-violet-200/60 leading-relaxed">
                Test your mastery of foundational Web Development standards, Computer Science paradigms, and Python Pandas formulations. Question sets are randomized dynamically every round.
              </p>
            </div>

            {/* Subject Selector Buttons */}
            <div className="space-y-4 pt-4 border-t border-violet-950/40">
              <h3 className="text-xs font-bold uppercase tracking-wider text-violet-300">
                Choose Subject & Begin Quiz:
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => startQuiz('all')}
                  className="p-4 bg-gradient-to-r from-violet-950 to-[#270d47] hover:from-violet-900 hover:to-[#381663] border border-violet-850 hover:border-violet-500/40 text-left rounded-xl transition-all group cursor-pointer"
                >
                  <h4 className="text-sm font-bold text-white group-hover:text-violet-300 transition-colors">
                    General Evaluator
                  </h4>
                  <p className="text-[11px] sm:text-xs text-violet-300/50 mt-1">
                    Random set of 5 questions spanning all database modules.
                  </p>
                </button>

                {SUBJECTS.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => startQuiz(sub.name)}
                    className="p-4 bg-[#140b2a] hover:bg-[#20113f] border border-violet-950 hover:border-violet-500/30 text-left rounded-xl transition-all group cursor-pointer"
                  >
                    <h4 className="text-sm font-bold text-white group-hover:text-violet-300 transition-colors">
                      {sub.name}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-violet-300/50 mt-1">
                      Targeted assessments based strictly on {sub.name.toLowerCase()} topics.
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Metrics Statistics Side Panel */}
          <div className="lg:col-span-4 bg-gradient-to-b from-[#140b2a] to-[#070110] border border-violet-950 p-6 rounded-2xl flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold tracking-wide text-white pb-3 border-b border-violet-950/50 flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-violet-400" />
                <span>Overall Practice Stats</span>
              </h3>

              <div className="space-y-4">
                <div className="flex justify-between items-center bg-[#170e2f]/50 p-3 rounded-xl border border-violet-950/50">
                  <span className="text-xs text-violet-200/60">XP Level</span>
                  <span className="text-sm font-bold text-violet-300 font-mono">
                    {user.xp} XP
                  </span>
                </div>

                <div className="flex justify-between items-center bg-[#170e2f]/50 p-3 rounded-xl border border-violet-950/50">
                  <span className="text-xs text-violet-200/60">Solved Questions</span>
                  <span className="text-sm font-bold text-indigo-300 font-mono">
                    {overallMetrics.totalSolved}
                  </span>
                </div>

                <div className="flex justify-between items-center bg-[#170e2f]/50 p-3 rounded-xl border border-violet-950/50">
                  <span className="text-xs text-violet-200/60 font-medium">Correct Hits</span>
                  <span className="text-sm font-bold text-emerald-400 font-mono">
                    {overallMetrics.correctSolved}
                  </span>
                </div>

                <div className="space-y-1 bg-[#170e2f]/20 p-3 rounded-xl border border-violet-950/20">
                  <div className="flex justify-between text-xs">
                    <span className="text-violet-200/60">Average Accuracy</span>
                    <span className="text-violet-300 font-bold font-mono">{overallMetrics.accuracyRate}%</span>
                  </div>
                  {/* Progress bar accuracy indicator */}
                  <div className="w-full h-1.5 bg-violet-950 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-500"
                      style={{ width: `${overallMetrics.accuracyRate}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3.5 bg-violet-600/10 border border-violet-500/20 rounded-xl text-[11px] sm:text-xs text-violet-300/80 leading-relaxed">
              <strong>💡 Gamification Tip:</strong> Solving a question awards <strong className="text-emerald-400 font-bold">+15 XP</strong> for correctness, plus you get <strong className="text-indigo-400">+2 XP</strong> participation points anyway! Complete lectures and notes to expand your total scores.
            </div>
          </div>

        </div>
      )}

      {quizState === 'active' && activeQ && (
        /* Actual Quiz Session Frame */
        <div className="bg-[#120a22]/60 border border-violet-950/55 rounded-2xl p-4 sm:p-8 animate-[fadeIn_0.15s_ease-out] space-y-6">
          
          {/* Session Header Status */}
          <div className="flex justify-between items-center gap-4 text-xs sm:text-sm text-violet-300/60 border-b border-violet-950/40 pb-4">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-violet-950/80 text-violet-400 text-xs border border-violet-900/30 font-semibold font-mono">
                {activeQ.subject}
              </span>
              <span className={`px-2.5 py-0.5 rounded text-xs border ${
                activeQ.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                activeQ.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                'bg-red-500/10 text-red-400 border-red-500/20'
              }`}>
                {activeQ.difficulty}
              </span>
            </div>

            <span className="font-semibold font-mono">
              Question {currentIndex + 1} of {questions.length}
            </span>
          </div>

          {/* Progress bar indicator */}
          <div className="w-full h-1 bg-violet-950 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            ></div>
          </div>

          {/* Question Statement */}
          <div className="space-y-4 py-2">
            <label className="block text-xs uppercase tracking-wider font-bold text-violet-400/50">
              Evaluator Scenario:
            </label>
            <h3 className="text-base sm:text-lg font-bold text-white leading-relaxed">
              {activeQ.question}
            </h3>
          </div>

          {/* Multiple choice Options list */}
          <div className="space-y-3 pt-2">
            {activeQ.options.map((option, idx) => {
              const isSelected = selectedOptionIndex === idx;
              const isCorrectTarget = idx === activeQ.correctOptionIndex;
              const wasAnswered = selectedOptionIndex !== null;

              // Compute custom button styles for checked question
              let optStyle = 'bg-[#18112d]/70 border-violet-950 text-slate-200 hover:bg-[#20173a] hover:border-violet-500/30';
              
              if (wasAnswered) {
                if (isCorrectTarget) {
                  optStyle = 'bg-emerald-950/40 border-emerald-500/60 text-emerald-300';
                } else if (isSelected && !isCorrectTarget) {
                  optStyle = 'bg-red-950/45 border-red-500/50 text-red-300';
                } else {
                  optStyle = 'bg-[#120a22]/30 border-violet-950/40 text-slate-500';
                }
              } else {
                if (isSelected) {
                  optStyle = 'bg-[#1e133a] border-violet-500 text-white';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={wasAnswered}
                  className={`w-full p-4 text-left text-xs sm:text-sm rounded-xl border transition-all flex items-start gap-3 justify-between ${optStyle} ${!wasAnswered ? 'cursor-pointer active:scale-[0.99]' : 'cursor-default'}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-lg bg-violet-950 text-violet-300 text-xs font-bold flex-shrink-0 flex items-center justify-center border border-violet-900/30">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="leading-relaxed mt-0.5">{option}</span>
                  </div>

                  {wasAnswered && isCorrectTarget && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  )}
                  {wasAnswered && isSelected && !isCorrectTarget && (
                    <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation panel appears after selecting option */}
          {selectedOptionIndex !== null && (
            <div className="p-4 sm:p-5 bg-indigo-950/20 border border-indigo-900/30 rounded-2xl space-y-2 animate-[fadeIn_0.2s_ease-out]">
              <div className="flex items-center gap-1.5 text-indigo-300 text-sm font-bold">
                <Info className="w-4 h-4" />
                <span>Concept Explanation</span>
              </div>
              <p className="text-xs sm:text-sm text-indigo-200/80 leading-relaxed font-sans">
                {activeQ.explanation}
              </p>
            </div>
          )}

          {/* Footer Action buttons */}
          <div className="flex justify-between items-center pt-4 border-t border-violet-950/40">
            <button
              onClick={() => {
                if (confirm('Cancel current test round? Points collected so far will be preserved.')) {
                  setQuizState('idle');
                }
              }}
              className="text-xs text-violet-300/40 hover:text-red-400 transition-colors cursor-pointer"
            >
              Cancel Quiz
            </button>

            {selectedOptionIndex !== null && (
              <button
                onClick={handleNext}
                className="py-2.5 px-5 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-xs font-bold rounded-xl text-white shadow-lg shadow-violet-950 flex items-center gap-1 cursor-pointer transition-all active:scale-95"
              >
                <span>{currentIndex + 1 === questions.length ? 'Show Results' : 'Next Question'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>
      )}

      {quizState === 'summary' && (
        /* Final score breakdown view */
        <div className="bg-[#120a22]/60 border border-violet-950/55 rounded-2xl p-6 sm:p-8 text-center animate-[fadeIn_0.2s_ease-out] max-w-2xl mx-auto space-y-6">
          
          <div className="inline-flex p-4 rounded-full bg-violet-600/10 border border-violet-500/20 text-violet-400 shadow-inner">
            <Award className="w-12 h-12" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">Quiz Completed!</h2>
            <p className="text-xs sm:text-sm text-violet-300/60">
              Outstanding work on completing this evaluation round. Here is your scorecard breakdown.
            </p>
          </div>

          {/* Scores box */}
          <div className="grid grid-cols-2 gap-4 py-4 max-w-md mx-auto">
            <div className="bg-[#18112d]/80 border border-violet-950 p-4 rounded-xl">
              <span className="block text-xs text-violet-300/40 uppercase tracking-widest font-bold">Accuracy</span>
              <span className="block text-xl sm:text-2xl font-black text-white font-mono mt-1">
                {correctCount} / {questions.length}
              </span>
            </div>

            <div className="bg-[#18112d]/80 border border-violet-950 p-4 rounded-xl">
              <span className="block text-xs text-violet-300/40 uppercase tracking-widest font-bold">XP Gained</span>
              <span className="block text-xl sm:text-2xl font-black text-emerald-400 font-mono mt-1">
                +{xpEarnedThisRound} XP
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-indigo-200/80 font-sans italic max-w-md mx-auto">
            {correctCount === questions.length 
              ? '"Perfection! You solved every single paradigm with flawless precision. Absolute genius!"'
              : correctCount >= questions.length / 2 
              ? '"Superb progress! You understand the key foundational core parameters. Review the explanations to seal remaining cracks."'
              : '"A commendable step forward! Go through the Notes again and consult the lectures to boost confidence."'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-violet-950/40">
            <button
              onClick={() => setQuizState('idle')}
              className="w-full sm:w-auto py-2.5 px-6 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-xs font-semibold rounded-xl text-white shadow-md transition-all cursor-pointer active:scale-95"
            >
              Return to Practice Dashboard
            </button>

            <button
              onClick={() => startQuiz(selectedSubject === 'all' ? 'all' : selectedSubject)}
              className="w-full sm:w-auto py-2.5 px-6 bg-[#1f163b] hover:bg-[#2c2053] border border-violet-900/40 text-violet-200 hover:text-white text-xs font-semibold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retake Test</span>
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
