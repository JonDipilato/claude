'use client';

import { motion } from 'framer-motion';

export default function HiddenCost() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">The Hidden Cost of Manual Work</h2>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 sm:p-12 rounded-2xl border border-cyan-500/20 space-y-6 text-lg text-gray-300 leading-relaxed">
            <p>
              You wake up to 15 unread messages. Three leads came in overnight. You were asleep, so they went to your competitor who responded in 10 minutes.
            </p>
            <p>
              You spend your morning moving data from forms to your CRM. You copy-paste email addresses. You update deal stages. You send follow-up emails one by one.
            </p>
            <p>
              By noon, you realize you have not worked on anything that actually grows your business. You have just been keeping up.
            </p>
            <p>
              Your calendar is full of status update calls. Your team asks questions you have already answered five times. Nobody knows which leads are hot and which went cold.
            </p>
            <p className="text-xl font-semibold text-cyan-400 pt-4">
              This is not a productivity problem. This is a systems problem.
            </p>
            <p>
              Dipilato Automations Inc exists to fix this. We design systems that capture every lead, respond instantly, follow up relentlessly, and keep your data organized without you lifting a finger.
            </p>
            <p>
              You get your time back. Your team gets clarity. Your business runs even when you are not watching it.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
