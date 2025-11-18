'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';
import { CaseStudy } from '@/types';
import { caseStudies } from '@/lib/data';

export default function CaseStudies() {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  return (
    <>
      <section id="cases" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeader
              title="Real Systems for Real Businesses"
              subtitle="See how automation transforms daily operations"
            />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((caseStudy, index) => (
              <motion.div
                key={caseStudy.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover onClick={() => setSelectedCase(caseStudy)}>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                    {caseStudy.businessType}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">{caseStudy.industry}</p>
                  <div className="mb-4">
                    <p className="text-sm text-gray-500 mb-1">Problem:</p>
                    <p className="text-sm text-gray-300">{caseStudy.problem}</p>
                  </div>
                  <div className="pt-4 border-t border-gray-700">
                    <p className="text-cyan-400 font-semibold">{caseStudy.result}</p>
                  </div>
                  <p className="text-sm text-cyan-400 mt-4 flex items-center gap-2 group-hover:gap-3 transition-all">
                    Read full story
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCase(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-cyan-500/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{selectedCase.businessType}</h3>
                  <p className="text-gray-400">{selectedCase.industry}</p>
                </div>
                <button
                  onClick={() => setSelectedCase(null)}
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label="Close modal"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-cyan-400 mb-2">Before</h4>
                  <p className="text-gray-300">{selectedCase.fullStory.before}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-cyan-400 mb-2">After</h4>
                  <p className="text-gray-300">{selectedCase.fullStory.after}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-cyan-400 mb-2">The Real Impact</h4>
                  <p className="text-gray-300">{selectedCase.fullStory.emotional}</p>
                </div>
                <div className="pt-4 border-t border-gray-700">
                  <p className="text-xl font-bold text-cyan-400">{selectedCase.result}</p>
                </div>
              </div>

              <a
                href="https://cal.com/jon-dipilato/30min"
                className="mt-8 block w-full bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all text-center"
              >
                Get Similar Results
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
