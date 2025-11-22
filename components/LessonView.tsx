import React from 'react';
import { Lesson, Quiz } from '../types';
import ReactMarkdown from 'react-markdown';
import { ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';

interface LessonViewProps {
  lesson: Lesson;
  quiz?: Quiz;
  onNext: () => void;
  onPrev: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  onBackToCourse: () => void;
  onStartQuiz: () => void;
}

const LessonView: React.FC<LessonViewProps> = ({
  lesson,
  quiz,
  onNext,
  onPrev,
  hasPrev,
  hasNext,
  onBackToCourse,
  onStartQuiz
}) => {
  return (
    <div className="h-full flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto">
      {/* Content Column */}
      <div className="flex-1 bg-white dark:bg-dark-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-dark-900">
            <button onClick={onBackToCourse} className="text-sm text-slate-500 hover:text-brand-600 dark:hover:text-brand-400 font-medium flex items-center gap-1">
                ← Kursübersicht
            </button>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">{lesson.title}</h2>
            <div className="w-24"></div> {/* Spacer for centering */}
        </div>

        <div className="flex-1 overflow-y-auto p-8 prose prose-slate dark:prose-invert max-w-none 
            dark:text-white 
            dark:prose-headings:text-white 
            dark:prose-p:text-white 
            dark:prose-li:text-white 
            dark:prose-strong:text-white
            dark:prose-code:text-white
            dark:prose-ul:text-white
            dark:prose-ol:text-white
            dark:prose-blockquote:text-white
            dark:prose-th:text-white
            dark:prose-td:text-white">
          <ReactMarkdown>{lesson.content}</ReactMarkdown>
        </div>

        {/* Footer Navigation */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-dark-900 flex justify-between">
          <button
            onClick={onPrev}
            disabled={!hasPrev}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              hasPrev
                ? 'bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 dark:bg-slate-800 dark:border-slate-600 dark:text-white dark:hover:bg-slate-700'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed dark:bg-slate-800/50 dark:text-slate-600'
            }`}
          >
            <ChevronLeft className="w-4 h-4" /> Zurück
          </button>

          {hasNext ? (
            <button
              onClick={onNext}
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors bg-brand-600 hover:bg-brand-700 text-white shadow-md"
            >
              Weiter <ChevronRight className="w-4 h-4" />
            </button>
          ) : quiz ? (
            <button
              onClick={onStartQuiz}
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-bold transition-colors bg-purple-600 hover:bg-purple-700 text-white shadow-md animate-pulse"
            >
              Zum Quiz <GraduationCap className="w-4 h-4" />
            </button>
          ) : (
            <button
              disabled
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-slate-100 text-slate-400 cursor-not-allowed dark:bg-slate-800/50 dark:text-slate-600"
            >
              Weiter <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Code Panel (Right Side on Desktop) */}
      <div className="lg:w-1/3 bg-slate-900 rounded-2xl shadow-lg overflow-hidden flex flex-col">
         <div className="bg-slate-950 p-3 flex items-center justify-between border-b border-slate-800">
             <span className="text-slate-400 text-xs font-mono uppercase tracking-wider">Code Beispiel</span>
             <div className="flex gap-1.5">
                 <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                 <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                 <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
             </div>
         </div>
         <div className="flex-1 p-4 overflow-auto font-mono text-sm text-slate-200">
             <pre className="whitespace-pre-wrap">
                <code>{lesson.codeExample || '// Kein Code-Beispiel für diese Lektion verfügbar.'}</code>
             </pre>
         </div>
      </div>
    </div>
  );
};

export default LessonView;