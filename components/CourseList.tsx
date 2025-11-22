import React, { useState } from 'react';
import { Course, Difficulty, Category } from '../types';
import { BookOpen, Code, Terminal, Trophy, Coffee, Cpu, FileJson, Hash, CheckCircle } from 'lucide-react';

interface CourseListProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
  completedCourseIds: string[];
}

const CourseList: React.FC<CourseListProps> = ({ courses, onSelectCourse, completedCourseIds }) => {
  const [selectedCategory, setSelectedCategory] = useState<Category>(Category.TYPESCRIPT);

  const filteredCourses = courses.filter(c => c.category === selectedCategory);

  const getDifficultyIcon = (difficulty: Difficulty) => {
    switch (difficulty) {
      case Difficulty.BEGINNER: return <BookOpen className="w-6 h-6 text-green-500 dark:text-green-400" />;
      case Difficulty.INTERMEDIATE: return <Code className="w-6 h-6 text-blue-500 dark:text-blue-400" />;
      case Difficulty.PRO: return <Terminal className="w-6 h-6 text-purple-500 dark:text-purple-400" />;
      default: return <Trophy className="w-6 h-6 text-yellow-500 dark:text-yellow-400" />;
    }
  };

  const getCategoryIcon = (category: Category) => {
      switch (category) {
          case Category.TYPESCRIPT: return <FileJson className="w-5 h-5" />;
          case Category.PYTHON: return <Hash className="w-5 h-5" />; // Hash works as Python distinct enough
          case Category.JAVA: return <Coffee className="w-5 h-5" />;
          case Category.CPP: return <Cpu className="w-5 h-5" />;
      }
  };

  const getThemeColor = (category: Category) => {
      switch (category) {
          case Category.TYPESCRIPT: return 'text-ts-600 border-ts-600 bg-ts-50 dark:bg-ts-600/20 dark:text-ts-500';
          case Category.PYTHON: return 'text-python-600 border-python-600 bg-python-50 dark:bg-python-600/20 dark:text-python-500';
          case Category.JAVA: return 'text-java-600 border-java-600 bg-java-50 dark:bg-java-600/20 dark:text-java-500';
          case Category.CPP: return 'text-cpp-600 border-cpp-600 bg-cpp-50 dark:bg-cpp-600/20 dark:text-cpp-500';
      }
  };

  const getBadgeColor = (difficulty: Difficulty) => {
    switch (difficulty) {
      case Difficulty.BEGINNER: return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800';
      case Difficulty.INTERMEDIATE: return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800';
      case Difficulty.PRO: return 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-800';
      default: return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-800';
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
                Wähle deine <span className="text-brand-600 dark:text-brand-400">Sprache</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                Vom Anfänger zum Experten. Wähle eine Technologie und starte deine Reise.
            </p>
        </div>

        {/* Language Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
            {Object.values(Category).map((cat) => (
                <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all transform hover:-translate-y-0.5 border-2 
                        ${selectedCategory === cat 
                            ? getThemeColor(cat) + ' shadow-lg' 
                            : 'bg-white dark:bg-dark-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
                >
                    {getCategoryIcon(cat)}
                    {cat}
                </button>
            ))}
        </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCourses.map((course) => {
            const isCompleted = completedCourseIds.includes(course.id);
            return (
              <div
                key={course.id}
                onClick={() => onSelectCourse(course)}
                className={`group bg-white dark:bg-dark-800 rounded-2xl shadow-sm hover:shadow-xl border cursor-pointer transition-all duration-300 transform hover:-translate-y-1 overflow-hidden flex flex-col
                    ${isCompleted 
                        ? 'border-green-200 dark:border-green-900/50' 
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
              >
                <div className="p-6 flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-2">
                        <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl group-hover:bg-slate-100 dark:group-hover:bg-slate-800 transition-colors">
                            {getDifficultyIcon(course.difficulty)}
                        </div>
                        {isCompleted && (
                            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-xl flex items-center justify-center border border-green-200 dark:border-green-800/50" title="Kurs erfolgreich abgeschlossen">
                                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                            </div>
                        )}
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getBadgeColor(course.difficulty)}`}>
                      {course.difficulty}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    {course.description}
                  </p>
                </div>
                <div className={`px-6 py-4 flex justify-between items-center border-t
                     ${isCompleted 
                        ? 'bg-green-50 dark:bg-green-900/10 border-green-100 dark:border-green-900/30' 
                        : 'bg-slate-50 dark:bg-slate-900/50 border-slate-100 dark:border-slate-700'
                     }`}>
                    <span className={`text-xs font-medium ${isCompleted ? 'text-green-700 dark:text-green-400' : 'text-slate-500 dark:text-slate-400'}`}>
                        {course.lessons.length} Lektionen
                    </span>
                    <span className={`text-sm font-bold group-hover:translate-x-1 transition-transform
                        ${isCompleted ? 'text-green-600 dark:text-green-400' : 'text-brand-600 dark:text-brand-400'}`}>
                        {isCompleted ? 'Wiederholen' : 'Starten'} →
                    </span>
                </div>
              </div>
            );
        })}
      </div>
    </div>
  );
};

export default CourseList;