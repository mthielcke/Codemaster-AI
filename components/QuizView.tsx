import React, { useState, useEffect } from 'react';
import { Quiz, QuizQuestion } from '../types';
import { CheckCircle, XCircle, Award, ArrowRight, RotateCcw, AlertTriangle } from 'lucide-react';

interface QuizViewProps {
  quiz: Quiz;
  onComplete: (passed: boolean) => void;
  onExit: () => void;
  onQuestionChange?: (question: QuizQuestion | null) => void;
}

const QuizView: React.FC<QuizViewProps> = ({ quiz, onComplete, onExit, onQuestionChange }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showResults, setShowResults] = useState(false);
  
  // State for custom modal
  const [showRestartConfirm, setShowRestartConfirm] = useState(false);

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / quiz.questions.length) * 100;

  // Inform parent (and AI) about the current question
  useEffect(() => {
    if (onQuestionChange) {
      if (showResults) {
        onQuestionChange(null);
      } else {
        onQuestionChange(currentQuestion);
      }
    }
  }, [currentQuestionIndex, showResults, currentQuestion, onQuestionChange]);

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;

    const isCorrect = selectedOption === currentQuestion.correctAnswerIndex;
    const newAnswers = [...answers, isCorrect];
    setAnswers(newAnswers);
    setIsSubmitted(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setSelectedOption(null);
    setIsSubmitted(false);
    setShowResults(false);
    setShowRestartConfirm(false);
  };

  const handleRestartClick = () => {
    setShowRestartConfirm(true);
  };

  const calculateScore = () => {
    const correctCount = answers.filter(a => a).length;
    const percentage = Math.round((correctCount / answers.length) * 100);
    return { correctCount, percentage };
  };

  if (showResults) {
    const { correctCount, percentage } = calculateScore();
    const passed = percentage >= quiz.passingScorePercent;

    return (
      <div className="max-w-3xl mx-auto bg-white dark:bg-dark-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden text-center p-8 mt-8">
        <div className="mb-6 flex justify-center">
          {passed ? (
            <div className="p-4 bg-green-100 dark:bg-green-900/30 rounded-full">
              <Award className="w-16 h-16 text-green-600 dark:text-green-400" />
            </div>
          ) : (
            <div className="p-4 bg-red-100 dark:bg-red-900/30 rounded-full">
              <XCircle className="w-16 h-16 text-red-600 dark:text-red-400" />
            </div>
          )}
        </div>
        
        <h2 className="text-3xl font-bold mb-2 text-slate-900 dark:text-white">
          {passed ? 'Herzlichen Glückwunsch!' : 'Leider nicht bestanden'}
        </h2>
        
        <p className="text-slate-600 dark:text-slate-300 mb-6 text-lg">
          Du hast {correctCount} von {quiz.questions.length} Fragen richtig beantwortet ({percentage}%).
          <br />
          Benötigt werden {quiz.passingScorePercent}%.
        </p>

        {passed && (
          <div className="bg-brand-50 dark:bg-brand-900/20 p-4 rounded-xl border border-brand-100 dark:border-brand-800 mb-8 inline-block">
             <span className="text-brand-700 dark:text-brand-300 font-bold text-xl">
               +{quiz.rewardPoints} Punkte
             </span>
          </div>
        )}

        <div className="flex justify-center gap-4">
          {!passed && (
            <button
              onClick={resetQuiz}
              className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-dark-800 border border-slate-300 dark:border-slate-600 rounded-lg font-bold text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              <RotateCcw className="w-5 h-5" /> Wiederholen
            </button>
          )}
          <button
            onClick={() => onComplete(passed)}
            className="flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-bold shadow-md transition-all hover:scale-105"
          >
            {passed ? 'Punkte einsammeln & Weiter' : 'Zurück zur Übersicht'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-3xl mx-auto bg-white dark:bg-dark-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col min-h-[500px] relative">
        {/* Header with Progress */}
        <div className="bg-slate-50 dark:bg-slate-900 p-6 border-b border-slate-200 dark:border-slate-700">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">
              Frage {currentQuestionIndex + 1} von {quiz.questions.length}
            </h2>
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
              {quiz.rewardPoints} Punkte möglich
            </span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
            <div 
              className="bg-brand-600 h-2.5 rounded-full transition-all duration-300" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 flex-1">
          <h3 className="text-2xl font-semibold mb-8 text-slate-900 dark:text-white">
            {currentQuestion.question}
          </h3>

          <div className="space-y-4">
            {currentQuestion.options.map((option, index) => {
              let buttonClass = "w-full text-left p-4 rounded-xl border-2 transition-all flex justify-between items-center ";
              
              if (isSubmitted) {
                if (index === currentQuestion.correctAnswerIndex) {
                  buttonClass += "bg-green-50 border-green-500 text-green-800 dark:bg-green-900/20 dark:border-green-500 dark:text-green-300";
                } else if (index === selectedOption) {
                  buttonClass += "bg-red-50 border-red-500 text-red-800 dark:bg-red-900/20 dark:border-red-500 dark:text-red-300";
                } else {
                  buttonClass += "border-slate-200 dark:border-slate-700 opacity-50 dark:text-slate-400";
                }
              } else {
                if (index === selectedOption) {
                  buttonClass += "border-brand-500 bg-brand-50 text-brand-900 dark:bg-brand-900/20 dark:border-brand-500 dark:text-white";
                } else {
                  buttonClass += "border-slate-200 hover:border-brand-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:border-brand-500/50 dark:hover:bg-slate-800 dark:text-slate-300";
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => !isSubmitted && setSelectedOption(index)}
                  disabled={isSubmitted}
                  className={buttonClass}
                >
                  <span className="font-medium">{option}</span>
                  {isSubmitted && index === currentQuestion.correctAnswerIndex && (
                    <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                  )}
                  {isSubmitted && index === selectedOption && index !== currentQuestion.correctAnswerIndex && (
                    <XCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
                  )}
                </button>
              );
            })}
          </div>

          {isSubmitted && currentQuestion.explanation && (
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-800 dark:text-blue-200 text-sm border border-blue-100 dark:border-blue-800">
              <strong>Erklärung:</strong> {currentQuestion.explanation}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 flex justify-between items-center">
          <button
              onClick={handleRestartClick}
              className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 text-sm font-medium flex items-center gap-1 transition-colors"
          >
              <RotateCcw className="w-4 h-4" /> Neu starten
          </button>

          {!isSubmitted ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={selectedOption === null}
              className="px-6 py-3 bg-brand-600 hover:bg-brand-500 disabled:bg-slate-300 disabled:dark:bg-slate-700 text-white rounded-lg font-bold transition-colors"
            >
              Antwort prüfen
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-bold transition-colors shadow-lg"
            >
              {currentQuestionIndex < quiz.questions.length - 1 ? 'Nächste Frage' : 'Ergebnis anzeigen'} <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Custom Restart Confirmation Modal */}
      {showRestartConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-6 max-w-sm w-full mx-4 border border-slate-200 dark:border-slate-700 transform transition-all scale-100">
            <div className="flex items-center gap-3 mb-4 text-amber-600 dark:text-amber-500">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Quiz neu starten?</h3>
            </div>
            
            <p className="text-slate-600 dark:text-slate-300 mb-6 text-sm leading-relaxed">
              Bist du sicher, dass du von vorne beginnen möchtest? Dein aktueller Fortschritt in diesem Quiz geht verloren.
            </p>
            
            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setShowRestartConfirm(false)}
                className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                Abbrechen
              </button>
              <button 
                onClick={resetQuiz}
                className="px-4 py-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors shadow-sm"
              >
                Neu starten
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default QuizView;