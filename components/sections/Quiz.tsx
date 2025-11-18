'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import Button from '@/components/ui/Button';
import { QuizAnswer } from '@/types';
import { quizQuestions } from '@/lib/data';
import { getQuizRecommendation } from '@/lib/utils';

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, { question: quizQuestions[step].question, answer }];
    setAnswers(newAnswers);

    if (step < quizQuestions.length - 1) {
      setStep(step + 1);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setAnswers([]);
    setShowResult(false);
  };

  return (
    <section id="quiz" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionHeader
            title="Find Out What You Should Automate First"
            subtitle="4 quick questions to get your personalized recommendation"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 sm:p-12 rounded-2xl border border-cyan-500/20"
        >
          {!showResult ? (
            <>
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-400">Question {step + 1} of {quizQuestions.length}</span>
                  <span className="text-sm text-cyan-400">{Math.round(((step + 1) / quizQuestions.length) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${((step + 1) / quizQuestions.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-6">{quizQuestions[step].question}</h3>
              <div className="space-y-3">
                {quizQuestions[step].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(option)}
                    className="w-full text-left px-6 py-4 bg-gray-950 border border-gray-700 rounded-lg hover:border-cyan-500 hover:bg-gray-900 transition-all"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center">
              <div className="w-20 h-20 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Here's What You Should Build First</h3>
              <p className="text-lg text-gray-300 mb-8">{getQuizRecommendation(answers)}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button href="https://cal.com/jon-dipilato/30min" variant="primary">
                  Book a Strategy Call
                </Button>
                <Button href="#audit" variant="secondary">
                  Get the Automation Audit
                </Button>
              </div>
              <button onClick={resetQuiz} className="mt-6 text-sm text-gray-400 hover:text-cyan-400 transition-colors">
                Take the quiz again
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
