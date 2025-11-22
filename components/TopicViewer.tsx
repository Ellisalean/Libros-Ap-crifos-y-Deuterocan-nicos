import React, { useState, useEffect } from 'react';
import { SectionData, QuizQuestion } from '../types';
import { ChevronLeft, ChevronRight, CheckCircle, AlertCircle, XCircle, RotateCcw } from 'lucide-react';

interface TopicViewerProps {
  data: SectionData;
  onComplete?: () => void;
}

export const TopicViewer: React.FC<TopicViewerProps> = ({ data, onComplete }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  
  // Quiz State
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Reset state when section changes
  useEffect(() => {
    setCurrentSlide(0);
    setShowQuiz(false);
    resetQuiz();
  }, [data.id]);

  const resetQuiz = () => {
    setSelectedOption(null);
    setQuizSubmitted(false);
  };

  const totalSlides = data.slides.length;
  const isLastSlide = currentSlide === totalSlides - 1;

  const handleNext = () => {
    if (isLastSlide) {
      if (data.quiz) {
        setShowQuiz(true);
      } else {
        // If no quiz, just finish
        if (onComplete) onComplete();
      }
    } else {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (showQuiz) {
      setShowQuiz(false);
    } else {
      setCurrentSlide(prev => Math.max(0, prev - 1));
    }
  };

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
  };

  // --- RENDER QUIZ VIEW ---
  if (showQuiz && data.quiz && data.quiz.length > 0) {
    const q = data.quiz[0]; // Currently handling one question per section for simplicity
    const isCorrect = selectedOption === q.correctIndex;

    return (
      <div className="max-w-3xl mx-auto pt-8 animate-[fadeIn_0.3s_ease-out]">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
          <div className="bg-scholar-900 p-6 flex justify-between items-center">
            <h3 className="text-white font-serif text-xl">Comprobación de Lectura</h3>
            <span className="bg-royal-500 text-xs font-bold px-2 py-1 rounded text-white">TRIVIA</span>
          </div>
          
          <div className="p-8">
            <h4 className="text-lg font-medium text-scholar-900 mb-6">{q.question}</h4>
            
            <div className="space-y-3 mb-8">
              {q.options.map((opt, idx) => (
                <button
                  key={idx}
                  disabled={quizSubmitted}
                  onClick={() => setSelectedOption(idx)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    quizSubmitted
                      ? idx === q.correctIndex
                        ? 'bg-green-50 border-green-500 text-green-800'
                        : idx === selectedOption
                        ? 'bg-red-50 border-red-500 text-red-800'
                        : 'bg-slate-50 border-slate-100 opacity-50'
                      : idx === selectedOption
                      ? 'bg-royal-50 border-royal-500 shadow-sm'
                      : 'bg-white border-slate-100 hover:border-royal-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{opt}</span>
                    {quizSubmitted && idx === q.correctIndex && <CheckCircle size={20} className="text-green-600"/>}
                    {quizSubmitted && idx === selectedOption && idx !== q.correctIndex && <XCircle size={20} className="text-red-600"/>}
                  </div>
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-slate-100">
              <button 
                onClick={handlePrev}
                className="text-slate-400 hover:text-scholar-900 text-sm font-medium"
              >
                Volver a repasar
              </button>

              {!quizSubmitted ? (
                <button 
                  onClick={handleQuizSubmit}
                  disabled={selectedOption === null}
                  className="px-6 py-2 bg-scholar-900 text-white rounded-lg hover:bg-scholar-800 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Verificar
                </button>
              ) : (
                <div className="flex items-center gap-4">
                  {isCorrect ? (
                    <p className="text-green-600 font-bold animate-pulse">¡Correcto! Muy bien.</p>
                  ) : (
                     <button onClick={resetQuiz} className="flex items-center text-royal-600 text-sm font-bold hover:underline">
                       <RotateCcw size={14} className="mr-1"/> Intentar de nuevo
                     </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- RENDER SLIDE VIEW ---
  const slide = data.slides[currentSlide];

  return (
    <div className="max-w-4xl mx-auto pt-4 sm:pt-8">
      {/* Progress Bar */}
      <div className="mb-6 flex gap-2">
        {data.slides.map((_, idx) => (
          <div 
            key={idx}
            className={`h-1.5 rounded-full flex-1 transition-all duration-300 ${
              idx <= currentSlide ? 'bg-royal-500' : 'bg-slate-200'
            }`}
          />
        ))}
        {data.quiz && (
           <div className={`h-1.5 w-8 rounded-full transition-all duration-300 ${'bg-slate-200'}`} title="Trivia" />
        )}
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl shadow-xl min-h-[400px] flex flex-col border border-slate-100 overflow-hidden animate-[fadeIn_0.4s_ease-out]">
        {/* Card Header */}
        <div className="p-8 pb-4 border-b border-slate-50 flex justify-between items-end">
          <div>
            <p className="text-xs font-bold text-royal-500 tracking-widest uppercase mb-2">{data.title}</p>
            <h2 className="text-3xl font-serif font-bold text-scholar-900">{slide.title}</h2>
          </div>
          <span className="text-slate-300 text-4xl font-serif font-black opacity-20">
            0{currentSlide + 1}
          </span>
        </div>

        {/* Card Content */}
        <div className="p-8 flex-grow text-slate-700 text-lg leading-relaxed">
          {slide.content}
        </div>

        {/* Card Footer / Nav */}
        <div className="bg-slate-50 p-4 flex justify-between items-center border-t border-slate-200">
          <button
            onClick={handlePrev}
            disabled={currentSlide === 0}
            className="flex items-center px-4 py-2 text-slate-500 hover:text-scholar-900 disabled:opacity-30 transition-colors"
          >
            <ChevronLeft size={20} className="mr-2" /> Anterior
          </button>

          <button
            onClick={handleNext}
            className="flex items-center px-6 py-3 bg-scholar-900 text-white rounded-lg shadow-md hover:bg-scholar-800 hover:shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            {isLastSlide ? (data.quiz ? 'Ir a Trivia' : 'Finalizar') : 'Siguiente'} 
            <ChevronRight size={20} className="ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
};