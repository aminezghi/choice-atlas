import React, { useState, useEffect } from 'react';
import { TheoryModule as Theory, QuizQuestion } from '../../types';
import { CheckCircle2, XCircle, Award, RotateCcw, ArrowRight, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';

interface QuizTabProps {
  theory: Theory;
  savedQuiz?: { score: number; total: number; passed: boolean };
  onSaveQuizResult: (score: number, total: number, passed: boolean) => void;
}

export const QuizTab: React.FC<QuizTabProps> = ({
  theory,
  savedQuiz,
  onSaveQuizResult
}) => {
  const { quiz } = theory;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(!!savedQuiz);
  const [finalScore, setFinalScore] = useState<number>(savedQuiz?.score || 0);

  useEffect(() => {
    setCurrentIdx(0);
    setSelectedAnswers({});
    setIsSubmitted(!!savedQuiz);
    setFinalScore(savedQuiz?.score || 0);
  }, [theory.id, savedQuiz]);

  const currentQ: QuizQuestion = quiz[currentIdx] || quiz[0];
  const isAnswered = selectedAnswers[currentIdx] !== undefined;
  const selectedOpt = selectedAnswers[currentIdx];

  const handleSelectOption = (optIdx: number) => {
    if (isAnswered) return;
    setSelectedAnswers((prev) => ({ ...prev, [currentIdx]: optIdx }));
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < quiz.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      let score = 0;
      quiz.forEach((q: QuizQuestion, idx: number) => {
        if (selectedAnswers[idx] === q.correctIndex) {
          score++;
        }
      });
      const passed = score >= Math.ceil(quiz.length * 0.6);
      setFinalScore(score);
      setIsSubmitted(true);
      onSaveQuizResult(score, quiz.length, passed);

      if (passed) {
        try {
          confetti({ particleCount: 60, spread: 75, origin: { y: 0.6 } });
        } catch {}
      }
    }
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setCurrentIdx(0);
    setIsSubmitted(false);
    setFinalScore(0);
  };

  if (isSubmitted) {
    const passed = finalScore >= Math.ceil(quiz.length * 0.6);
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-surface p-8 text-center space-y-5"
      >
        <div
          className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center border ${
            passed
              ? 'bg-teal/15 text-teal border-teal/35'
              : 'bg-amber/15 text-amber border-amber/35'
          }`}
        >
          <Award className="w-9 h-9" />
        </div>

        <div>
          <h3 className="text-2xl font-display text-ink">
            {passed ? 'Concept Mastery Verified!' : 'Review Recommended'}
          </h3>
          <p className="text-sm text-secondary mt-1">
            You scored{' '}
            <strong className={passed ? 'text-teal' : 'text-amber'}>{finalScore}</strong> out of{' '}
            <strong className="text-ink">{quiz.length}</strong> (
            {Math.round((finalScore / quiz.length) * 100)}%)
          </p>
        </div>

        <div className="pt-2">
          <button
            onClick={handleRetake}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-elevated hover:bg-canvas text-ink border border-hairline text-xs font-mono font-semibold transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Retake Mastery Check
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between text-xs font-mono text-secondary border-b border-hairline pb-3">
        <span className="flex items-center gap-1.5">
          <HelpCircle className="w-4 h-4 text-brand" />
          Question <strong className="text-brand">{currentIdx + 1}</strong> of{' '}
          <strong className="text-ink">{quiz.length}</strong>
        </span>
        <span className="px-2.5 py-0.5 rounded bg-elevated border border-hairline text-secondary">
          {currentQ.conceptTaught || theory.shortTitle}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2 }}
          className="card-surface p-6 space-y-5"
        >
          <h4 className="text-lg font-display text-ink leading-snug">{currentQ.question}</h4>

          <div className="space-y-2.5">
            {currentQ.options.map((optText, optIdx) => {
              const isChosen = selectedOpt === optIdx;
              const isCorrect = optIdx === currentQ.correctIndex;

              let btnStyle = 'bg-canvas border-hairline hover:border-strong text-ink';
              if (isAnswered) {
                if (isCorrect) {
                  btnStyle = 'bg-teal/15 border-teal text-ink font-semibold';
                } else if (isChosen) {
                  btnStyle = 'bg-crimson/15 border-crimson text-ink';
                } else {
                  btnStyle = 'bg-canvas border-hairline text-muted opacity-60';
                }
              }

              return (
                <button
                  key={optIdx}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm transition-all flex items-start justify-between gap-3 ${btnStyle}`}
                >
                  <span>{optText}</span>
                  {isAnswered && (
                    <span className="shrink-0 mt-0.5">
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-teal" />
                      ) : isChosen ? (
                        <XCircle className="w-4 h-4 text-crimson" />
                      ) : null}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-canvas border border-hairline p-4 rounded-xl text-xs space-y-2"
            >
              <div className="font-mono font-bold text-brand uppercase">
                {selectedOpt === currentQ.correctIndex ? 'Correct Analysis' : 'Scientific Correction'}
              </div>
              <p className="text-secondary leading-relaxed">{currentQ.explanation}</p>
              <div className="pt-2">
                <button
                  onClick={handleNextQuestion}
                  className="w-full py-2.5 px-4 rounded-xl bg-brand text-white font-semibold text-xs flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
                >
                  <span>{currentIdx + 1 < quiz.length ? 'Next Question' : 'Complete Assessment'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
