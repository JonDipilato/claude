'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import { calculateROI } from '@/lib/utils';

export default function ROICalculator() {
  const [hours, setHours] = useState(10);
  const [missedLeads, setMissedLeads] = useState(5);
  const [clientValue, setClientValue] = useState(2000);

  const { hoursSavedPerMonth, potentialRevenue, workDaysSaved } = calculateROI(hours, missedLeads, clientValue);

  return (
    <section id="roi" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/30">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionHeader
            title="See What Automation Could Save You"
            subtitle="Move the sliders to calculate your potential ROI"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-cyan-500/20"
          >
            <h3 className="text-xl font-bold mb-6">Your Current Situation</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Hours per week on repetitive tasks: <span className="text-cyan-400">{hours}</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="40"
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  className="w-full accent-cyan-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Missed or slow-response leads per week: <span className="text-cyan-400">{missedLeads}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={missedLeads}
                  onChange={(e) => setMissedLeads(Number(e.target.value))}
                  className="w-full accent-cyan-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Average value of a new client: <span className="text-cyan-400">${clientValue.toLocaleString()}</span>
                </label>
                <input
                  type="range"
                  min="500"
                  max="10000"
                  step="100"
                  value={clientValue}
                  onChange={(e) => setClientValue(Number(e.target.value))}
                  className="w-full accent-cyan-500"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 p-8 rounded-2xl border border-cyan-500/40"
          >
            <h3 className="text-xl font-bold mb-6">Your Potential Impact</h3>
            <div className="space-y-8">
              <div>
                <p className="text-sm text-gray-400 mb-2">Time Saved Per Month</p>
                <p className="text-5xl font-bold text-cyan-400">{hoursSavedPerMonth}hrs</p>
                <p className="text-sm text-gray-400 mt-2">That's {workDaysSaved} full work days back</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-2">Estimated Monthly Revenue Impact</p>
                <p className="text-5xl font-bold text-cyan-400">${potentialRevenue.toLocaleString()}</p>
                <p className="text-sm text-gray-400 mt-2">
                  From converting just 30% of previously missed leads
                </p>
              </div>
            </div>
            <a
              href="https://cal.com/jon-dipilato/30min"
              className="mt-8 block w-full bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all text-center"
            >
              Let's Make This Real
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
