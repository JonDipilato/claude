'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 bg-gradient-to-r from-white to-cyan-400 bg-clip-text text-transparent">
              Done-for-you automations that keep your business running while you sleep
            </h1>
            <p className="text-lg sm:text-xl text-gray-400 mb-8 leading-relaxed">
              We build AI assistants and automation systems for busy business owners who want more revenue and less manual work. Stop losing leads. Stop wasting time on repetitive tasks. Let technology handle it.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="https://cal.com/jon-dipilato/30min" variant="primary">
                Book a Strategy Call
              </Button>
              <Button href="#quiz" variant="secondary">
                Take the Automation Quiz
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 sm:p-8 rounded-2xl border border-cyan-500/20 shadow-2xl">
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-700">
                <h3 className="text-sm uppercase tracking-wider text-gray-400">Automation Command Center</h3>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs text-gray-400">Live</span>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="text-sm text-gray-400 mb-2">Leads Captured Today</p>
                  <p className="text-4xl font-bold text-cyan-400">
                    147 <span className="text-sm text-green-400 ml-2">↑ 34%</span>
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-2">Conversations Handled by AI</p>
                  <p className="text-4xl font-bold text-cyan-400">
                    89 <span className="text-sm text-green-400 ml-2">↑ 56%</span>
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-2">Hours Saved This Week</p>
                  <p className="text-4xl font-bold text-cyan-400">
                    43 <span className="text-sm text-green-400 ml-2">↑ 28%</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
