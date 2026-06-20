"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, RefreshCw } from "lucide-react";
import { HiddenHeart } from "./GameHiddenHearts";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}

const quizQuestions: Question[] = [
  {
    id: 1,
    question: "What is Papa's favorite color?",
    options: ["Bold Crimson Red", "Warm Buttery Yellow", "Royal Sapphire Blue", "Forest Green"],
    correctAnswer: "Warm Buttery Yellow",
  },
  {
    id: 2,
    question: "What is Papa's absolute favorite food?",
    options: ["Gourmet Pizza", "Spicy Cheeseburgers", "Home-cooked Daal Chawal", "Italian Pasta"],
    correctAnswer: "Home-cooked Daal Chawal",
  },
  {
    id: 3,
    question: "What is Papa's biggest dream in life?",
    options: ["To buy a luxury sports car", "To see his family happy, healthy, and successful", "To travel the world solo", "To retire early and sleep in"],
    correctAnswer: "To see his family happy, healthy, and successful",
  },
  {
    id: 4,
    question: "Who is the earliest riser in the family?",
    options: ["Mom", "The Kids", "Papa (before the sun rises)", "The alarm clock"],
    correctAnswer: "Papa (before the sun rises)",
  },
  {
    id: 5,
    question: "Who silently sacrifices the most for our comfort?",
    options: ["Nobody", "Papa (always putting us first)", "Only the kids", "Our neighbors"],
    correctAnswer: "Papa (always putting us first)",
  },
];

interface QuizHeart {
  id: number;
  x: number;
}

export default function InteractiveQuiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [quizHearts, setQuizHearts] = useState<QuizHeart[]>([]);

  const handleAnswerClick = (option: string) => {
    if (selectedAnswer) return; // prevent double clicks
    setSelectedAnswer(option);

    const isCorrect = option === quizQuestions[currentIdx].correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      
      // Spawn 15 falling hearts for visual celebration
      const newHearts = Array.from({ length: 15 }).map((_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 80 + 10,
      }));
      setQuizHearts(newHearts);
      
      // Clean them up after animation
      setTimeout(() => {
        setQuizHearts([]);
      }, 2000);
    }

    // Go to next question after delay
    setTimeout(() => {
      if (currentIdx < quizQuestions.length - 1) {
        setCurrentIdx((prev) => prev + 1);
        setSelectedAnswer(null);
      } else {
        setIsFinished(true);
      }
    }, 1200);
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setScore(0);
    setIsFinished(false);
    setQuizHearts([]);
  };

  return (
    <section className="relative py-24 px-6 bg-warm-cream select-none overflow-hidden">
      {/* Quiz celebration hearts container */}
      <div className="absolute inset-0 pointer-events-none z-30">
        <AnimatePresence>
          {quizHearts.map((heart) => (
            <motion.div
              key={heart.id}
              initial={{ y: "100%", x: `${heart.x}%`, opacity: 1, scale: 0.8 }}
              animate={{ y: "-10%", opacity: 0, scale: 1.5, rotate: 360 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8, ease: "easeOut" }}
              className="absolute text-3xl"
            >
              ❤️
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="max-w-xl mx-auto relative z-10">
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-warm-brown/10 shadow-warm-brown/5 min-h-[400px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {!isFinished ? (
              <motion.div
                key={currentIdx}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="flex-1 flex flex-col justify-between"
              >
                {/* Progress Header */}
                <div>
                  <div className="flex justify-between items-center text-xs tracking-wider uppercase text-warm-brown/50 mb-4 font-semibold">
                    <span>How well do you know Papa?</span>
                    <span>
                      {currentIdx + 1} of {quizQuestions.length}
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold font-sans text-warm-brown leading-snug mb-6">
                    {quizQuestions[currentIdx].question}
                  </h3>
                </div>

                {/* Option Buttons */}
                <div className="space-y-3 my-4">
                  {quizQuestions[currentIdx].options.map((opt, idx) => {
                    const isSelected = selectedAnswer === opt;
                    const isCorrectAnswer = opt === quizQuestions[currentIdx].correctAnswer;
                    const hasAnswered = selectedAnswer !== null;

                    let btnStyle = "bg-warm-cream/30 border-warm-brown/10 text-warm-brown hover:bg-buttery/25";
                    if (hasAnswered) {
                      if (isCorrectAnswer) {
                        btnStyle = "bg-green-100 border-green-500 text-green-700 font-semibold";
                      } else if (isSelected) {
                        btnStyle = "bg-red-100 border-red-500 text-red-700";
                      } else {
                        btnStyle = "bg-gray-50 border-gray-100 text-gray-400";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={hasAnswered}
                        onClick={() => handleAnswerClick(opt)}
                        className={`w-full text-left p-4 rounded-xl border text-base transition-all duration-300 flex items-center justify-between cursor-pointer ${btnStyle}`}
                      >
                        <span>{opt}</span>
                        {hasAnswered && isCorrectAnswer && (
                          <Check className="w-5 h-5 text-green-600 flex-shrink-0 ml-2" />
                        )}
                        {hasAnswered && isSelected && !isCorrectAnswer && (
                          <X className="w-5 h-5 text-red-600 flex-shrink-0 ml-2" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Indicator dot container */}
                <div className="flex gap-1.5 justify-center mt-6">
                  {quizQuestions.map((_, idx) => (
                    <div
                      key={idx}
                      className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
                        idx === currentIdx
                          ? "bg-warm-brown"
                          : idx < currentIdx
                          ? "bg-warm-brown/40"
                          : "bg-warm-brown/15"
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            ) : (
              // End Screen
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center py-6 flex flex-col items-center justify-center flex-1"
              >
                <div className="text-5xl mb-4 animate-bounce">🏆</div>
                <h3 className="text-2xl font-bold text-warm-brown mb-2">Quiz Completed!</h3>
                <p className="text-sm text-warm-brown/60 mb-6">
                  You scored <span className="font-bold text-warm-brown">{score}</span> out of{" "}
                  {quizQuestions.length} correct answers.
                </p>

                {/* Heartwarming end quote */}
                <div className="bg-buttery/10 border-2 border-dashed border-pastel-yellow p-6 rounded-2xl max-w-sm mb-8">
                  <p className="font-handwritten text-xl md:text-2xl text-warm-brown leading-relaxed font-semibold">
                    "No matter the score...
                    <br />
                    Nobody knows Papa as much as his family ❤️"
                  </p>
                </div>

                <button
                  onClick={handleRestart}
                  className="flex items-center gap-2 px-6 py-3 bg-warm-brown text-white font-medium rounded-full shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  Try Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <HiddenHeart id="heart-quiz" className="top-8 right-8" />
    </section>
  );
}
