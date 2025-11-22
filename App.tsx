import React, { useState, useMemo, useEffect } from 'react';
import { COURSES } from './data/courses';
import { Course, Lesson, UserProfile, QuizQuestion } from './types';
import CourseList from './components/CourseList';
import LessonView from './components/LessonView';
import VirtualTrainer from './components/VirtualTrainer';
import QuizView from './components/QuizView';
import { GraduationCap, Star, Trophy, Code2 } from 'lucide-react';
import { getUserProfile, addPoints, calculateRank } from './services/userService';

const App: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [currentLessonIndex, setCurrentLessonIndex] = useState<number>(0);
  const [isTrainerOpen, setIsTrainerOpen] = useState<boolean>(false);
  const [showQuiz, setShowQuiz] = useState<boolean>(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [currentQuizQuestion, setCurrentQuizQuestion] = useState<QuizQuestion | null>(null);

  // Load User Profile on Mount
  useEffect(() => {
    setUserProfile(getUserProfile());
  }, []);

  const handleSelectCourse = (course: Course) => {
    setSelectedCourse(course);
    setCurrentLessonIndex(0);
    setShowQuiz(false);
    setCurrentQuizQuestion(null);
  };

  const handleNextLesson = () => {
    if (selectedCourse && currentLessonIndex < selectedCourse.lessons.length - 1) {
      setCurrentLessonIndex((prev) => prev + 1);
    }
  };

  const handlePrevLesson = () => {
    if (selectedCourse && currentLessonIndex > 0) {
      setCurrentLessonIndex((prev) => prev - 1);
    }
  };

  const handleBackToCourses = () => {
    setSelectedCourse(null);
    setCurrentLessonIndex(0);
    setShowQuiz(false);
    setCurrentQuizQuestion(null);
  };

  const handleStartQuiz = () => {
    setShowQuiz(true);
  };

  const handleQuizComplete = (passed: boolean) => {
    if (passed && selectedCourse && selectedCourse.quiz) {
        // Add points and save
        const updatedProfile = addPoints(selectedCourse.quiz.rewardPoints, selectedCourse.id);
        setUserProfile(updatedProfile);
        handleBackToCourses();
    } else {
        handleBackToCourses();
    }
  };

  const currentLesson: Lesson | null = selectedCourse
    ? selectedCourse.lessons[currentLessonIndex]
    : null;

  // Create context string for the AI
  const aiContext = useMemo(() => {
    if (showQuiz && selectedCourse) {
        if (currentQuizQuestion) {
            return `
            MODUS: QUIZ
            SPRACHE: ${selectedCourse.category}
            KURS: ${selectedCourse.title}
            
            AKTUELLE FRAGE:
            "${currentQuizQuestion.question}"
            
            ANTWORTMÖGLICHKEITEN:
            ${currentQuizQuestion.options.map((opt, i) => `${i + 1}. ${opt}`).join('\n')}
            
            WICHTIGE ANWEISUNG:
            Der Benutzer fragt vermutlich nach Hilfe zu dieser Frage.
            Verrate NICHT die direkte Lösung.
            Gib stattdessen Hinweise.
            `;
        } else {
            return `Der Benutzer befindet sich in der Ergebnisanzeige des Quizes zum Kurs '${selectedCourse.title}' (${selectedCourse.category}).`;
        }
    }
    
    if (!selectedCourse) return "Der Benutzer befindet sich auf der Kursübersicht.";
    if (!currentLesson) return `Der Benutzer lernt gerade '${selectedCourse.category}'. Kurs: '${selectedCourse.title}'.`;

    return `
    SPRACHE: ${selectedCourse.category}
    KURS: ${selectedCourse.title} (${selectedCourse.difficulty})
    LEKTION: ${currentLesson.title}
    INHALT:
    ${currentLesson.content}
    CODE BEISPIEL:
    ${currentLesson.codeExample || 'Kein Code Beispiel'}
    `;
  }, [selectedCourse, currentLesson, showQuiz, currentQuizQuestion]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col font-sans">
      {/* Navigation Bar */}
      <nav className="bg-white dark:bg-dark-800 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleBackToCourses}>
            <div className="bg-brand-600 p-1.5 rounded-lg">
                <Code2 className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
              CodeMaster <span className="text-brand-600 dark:text-brand-400">AI</span>
            </span>
          </div>
          
          <div className="flex items-center gap-6">
              {/* User Stats */}
              {userProfile && (
                <div className="hidden sm:flex items-center gap-4 bg-slate-50 dark:bg-slate-900 py-1.5 px-4 rounded-full border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-1.5" title="Dein Rang">
                        <Trophy className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{userProfile.rank}</span>
                    </div>
                    <div className="w-px h-4 bg-slate-300 dark:bg-slate-600"></div>
                    <div className="flex items-center gap-1.5" title="Deine Punkte">
                        <Star className="w-4 h-4 text-brand-500" />
                        <span className="text-sm font-bold text-brand-600 dark:text-brand-400">{userProfile.totalPoints} XP</span>
                    </div>
                </div>
              )}

              {selectedCourse && (
                  <span className="text-sm font-medium text-slate-500 hidden md:block">
                      {showQuiz ? 'Quiz Modus' : `${selectedCourse.title} • ${currentLessonIndex + 1} / ${selectedCourse.lessons.length}`}
                  </span>
              )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-hidden">
        {selectedCourse ? (
            showQuiz && selectedCourse.quiz ? (
                <QuizView 
                    quiz={selectedCourse.quiz} 
                    onComplete={handleQuizComplete}
                    onExit={handleBackToCourses} 
                    onQuestionChange={setCurrentQuizQuestion}
                />
            ) : currentLesson ? (
                <LessonView
                    lesson={currentLesson}
                    quiz={selectedCourse.quiz}
                    onNext={handleNextLesson}
                    onPrev={handlePrevLesson}
                    hasNext={currentLessonIndex < selectedCourse.lessons.length - 1}
                    hasPrev={currentLessonIndex > 0}
                    onBackToCourse={handleBackToCourses}
                    onStartQuiz={handleStartQuiz}
                />
            ) : (
                <div />
            )
        ) : (
          <CourseList 
            courses={COURSES} 
            onSelectCourse={handleSelectCourse} 
            completedCourseIds={userProfile?.completedCourseIds || []}
          />
        )}
      </main>

      {/* Virtual Trainer Overlay */}
      <VirtualTrainer
        context={aiContext}
        isOpen={isTrainerOpen}
        onToggle={() => setIsTrainerOpen(!isTrainerOpen)}
      />
    </div>
  );
};

export default App;