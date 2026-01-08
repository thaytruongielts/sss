
import React, { useState, useMemo } from 'react';
import { QUESTIONS, THEORY_DATA } from './data';
import { Option, Question } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'theory' | 'exercise'>('theory');
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const correctCount = useMemo(() => {
    let count = 0;
    QUESTIONS.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) {
        count++;
      }
    });
    return count;
  }, [userAnswers]);

  const score = useMemo(() => {
    return (10 * correctCount) / QUESTIONS.length;
  }, [correctCount]);

  const handleOptionSelect = (questionId: number, optionId: string) => {
    if (isSubmitted) return;
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  const handleSubmit = () => {
    if (Object.keys(userAnswers).length < QUESTIONS.length) {
      if (!confirm(`Bạn chưa hoàn thành ${QUESTIONS.length - Object.keys(userAnswers).length} câu hỏi. Bạn vẫn muốn nộp bài?`)) {
        return;
      }
    }
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setUserAnswers({});
    setIsSubmitted(false);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-indigo-600 text-white py-8 px-4 shadow-lg sticky top-0 z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">TỔNG ÔN NGỮ PHÁP TIẾNG ANH</h1>
          <p className="mt-2 text-indigo-100 font-medium">Chuyên đề 19: Các Cấp So Sánh (Degrees of Comparison)</p>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-4xl mx-auto mt-6 px-4">
        <div className="flex bg-white rounded-xl shadow-sm p-1">
          <button
            onClick={() => setActiveTab('theory')}
            className={`flex-1 py-3 text-sm font-semibold rounded-lg transition-all ${
              activeTab === 'theory' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Sơ Đồ Lý Thuyết
          </button>
          <button
            onClick={() => setActiveTab('exercise')}
            className={`flex-1 py-3 text-sm font-semibold rounded-lg transition-all ${
              activeTab === 'exercise' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Bài Tập Thực Hành
          </button>
        </div>
      </div>

      <main className="max-w-4xl mx-auto mt-8 px-4">
        {activeTab === 'theory' ? (
          <section className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
                <span className="w-2 h-8 bg-indigo-500 rounded mr-3"></span>
                Tóm tắt sơ đồ tư duy
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {THEORY_DATA.map((item, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-indigo-200 transition-colors">
                    <h3 className="font-bold text-indigo-700 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 mb-3">{item.content}</p>
                    <div className="bg-indigo-50 p-2 rounded text-xs font-mono text-indigo-800 break-words">
                      {item.formula}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center pb-10">
                <button 
                  onClick={() => setActiveTab('exercise')}
                  className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-indigo-700 transition-all transform hover:scale-105"
                >
                    Bắt đầu làm bài tập →
                </button>
            </div>
          </section>
        ) : (
          <section className="space-y-6 pb-24">
            {isSubmitted && (
              <div className="bg-white rounded-2xl p-8 shadow-xl border-4 border-indigo-100 text-center mb-8">
                <h2 className="text-3xl font-black text-slate-800 mb-2">KẾT QUẢ BÀI LÀM</h2>
                <div className="flex items-center justify-center gap-8 my-6">
                  <div className="text-center">
                    <p className="text-slate-500 uppercase text-xs font-bold tracking-widest">Điểm số</p>
                    <p className="text-5xl font-black text-indigo-600">{score.toFixed(1)}</p>
                  </div>
                  <div className="w-px h-12 bg-slate-200"></div>
                  <div className="text-center">
                    <p className="text-slate-500 uppercase text-xs font-bold tracking-widest">Đúng/Tổng</p>
                    <p className="text-5xl font-black text-slate-700">{correctCount}/{QUESTIONS.length}</p>
                  </div>
                </div>
                <button 
                    onClick={handleReset}
                    className="mt-4 px-6 py-2 border-2 border-indigo-600 text-indigo-600 font-bold rounded-lg hover:bg-indigo-50 transition-colors"
                >
                    Làm lại từ đầu
                </button>
              </div>
            )}

            {QUESTIONS.map((q, index) => (
              <QuestionCard
                key={q.id}
                question={q}
                index={index}
                selectedOptionId={userAnswers[q.id]}
                onSelect={(optId) => handleOptionSelect(q.id, optId)}
                showResult={isSubmitted}
              />
            ))}

            {!isSubmitted && (
              <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-20">
                <div className="max-w-4xl mx-auto flex items-center justify-between">
                  <div className="text-slate-500 text-sm font-medium">
                    Đã chọn: <span className="text-indigo-600 font-bold">{Object.keys(userAnswers).length}</span> / {QUESTIONS.length}
                  </div>
                  <button
                    onClick={handleSubmit}
                    className="bg-indigo-600 text-white px-10 py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-700 active:transform active:scale-95 transition-all"
                  >
                    Nộp Bài Chấm Điểm
                  </button>
                </div>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
};

interface QuestionCardProps {
  question: Question;
  index: number;
  selectedOptionId: string | undefined;
  onSelect: (optionId: string) => void;
  showResult: boolean;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  index,
  selectedOptionId,
  onSelect,
  showResult,
}) => {
  const isCorrect = selectedOptionId === question.correctAnswer;

  return (
    <div className={`bg-white rounded-2xl p-6 shadow-sm border transition-all ${
      showResult 
        ? (isCorrect ? 'border-green-200 bg-green-50/30' : 'border-red-200 bg-red-50/30') 
        : 'border-slate-100'
    }`}>
      <div className="flex items-start gap-4">
        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
          showResult
            ? (isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white')
            : 'bg-slate-100 text-slate-500'
        }`}>
          {index + 1}
        </div>
        <div className="flex-1">
          <p className="text-lg font-semibold text-slate-800 leading-relaxed mb-4">
            {question.text}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {question.options.map((opt) => {
              const isSelected = selectedOptionId === opt.id;
              const isOptionCorrect = opt.id === question.correctAnswer;
              
              let variantClasses = 'border-slate-100 hover:border-indigo-300 bg-white text-slate-700';
              if (isSelected) variantClasses = 'border-indigo-500 ring-2 ring-indigo-500 bg-indigo-50 text-indigo-700';
              
              if (showResult) {
                if (isOptionCorrect) {
                  variantClasses = 'border-green-500 bg-green-500 text-white shadow-md';
                } else if (isSelected && !isOptionCorrect) {
                  variantClasses = 'border-red-500 bg-red-500 text-white opacity-90';
                } else {
                    variantClasses = 'border-slate-200 bg-slate-50 text-slate-400 opacity-60';
                }
              }

              return (
                <button
                  key={opt.id}
                  disabled={showResult}
                  onClick={() => onSelect(opt.id)}
                  className={`group relative flex items-center p-4 border rounded-xl text-left font-medium transition-all duration-200 ${variantClasses}`}
                >
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold mr-3 transition-colors ${
                      isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-indigo-100'
                  } ${showResult && isOptionCorrect ? 'bg-white text-green-600' : ''}`}>
                    {opt.id}
                  </span>
                  <span className="flex-1">{opt.text}</span>
                </button>
              );
            })}
          </div>

          {showResult && (
            <div className={`mt-6 p-4 rounded-xl border animate-in slide-in-from-top-2 duration-300 ${
              isCorrect ? 'bg-green-100 border-green-200 text-green-800' : 'bg-red-100 border-red-200 text-red-800'
            }`}>
              <div className="flex items-center font-bold mb-1">
                {isCorrect ? (
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                ) : (
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                )}
                {isCorrect ? 'CHÍNH XÁC!' : 'CHƯA ĐÚNG!'}
              </div>
              <p className="text-sm opacity-90 leading-relaxed font-medium">
                <span className="font-bold underline">Giải thích:</span> {question.explanation}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
