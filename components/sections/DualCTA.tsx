'use client';

import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';

export default function DualCTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionHeader
            title="Choose Your Path"
            subtitle="Ready to talk or want to explore first?"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 p-8 sm:p-12 rounded-2xl border border-cyan-500/40 text-center"
          >
            <h3 className="text-2xl font-bold mb-4">I'm Ready to Talk</h3>
            <p className="text-gray-300 mb-8">
              Book a 30-minute strategy call. We'll walk through your current process, identify what to automate first, and give you a clear next step.
            </p>
            <a
              href="https://cal.com/jon-dipilato/30min"
              className="inline-block bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
            >
              Book Strategy Call
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 sm:p-12 rounded-2xl border border-gray-700 text-center"
          >
            <h3 className="text-2xl font-bold mb-4">I Want to Explore First</h3>
            <p className="text-gray-300 mb-8">
              Take the automation quiz to see what you should build first, or get the free Automation Opportunity Audit to find your biggest bottlenecks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#quiz"
                className="border-2 border-cyan-500 px-6 py-3 rounded-lg font-semibold hover:bg-cyan-500/10 transition-all"
              >
                Take the Quiz
              </a>
              <a
                href="#audit"
                className="border-2 border-cyan-500 px-6 py-3 rounded-lg font-semibold hover:bg-cyan-500/10 transition-all"
              >
                Get Free Audit
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
