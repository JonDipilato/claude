'use client';

import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import { services } from '@/lib/data';

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionHeader
            title="What We Build"
            subtitle="Custom automation systems designed to save you time and make you money"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-cyan-500/50 transition-all group"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">{service.title}</h3>
              <p className="text-gray-400 mb-4">{service.description}</p>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="text-cyan-400 font-semibold">Best for:</span>{' '}
                  <span className="text-gray-300">{service.bestFor}</span>
                </p>
                <p>
                  <span className="text-cyan-400 font-semibold">Outcome:</span>{' '}
                  <span className="text-gray-300">{service.outcome}</span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
