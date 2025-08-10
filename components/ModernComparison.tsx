"use client";

import { motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";

const comparison = [
  {
    aspect: "Realtor fees",
    agent: "6% on average",
    us: "We pay cash, so NO realtor fees"
  },
  {
    aspect: "Closing costs", 
    agent: "2% of closing costs on average is paid by the seller",
    us: "We cover all closing costs"
  },
  {
    aspect: "Financing issues",
    agent: "On average, 15% of sales fall through due to financing", 
    us: "We buy houses in cash, so NO bank loans are needed"
  },
  {
    aspect: "Appraisal",
    agent: "Sale is often subject to appraisal",
    us: "NO appraisal is needed since we pay cash"
  },
  {
    aspect: "Time on market",
    agent: "Average days on market is 90+",
    us: "Immediate Cash Offer, so no wasted time on market"
  },
  {
    aspect: "Showings",
    agent: "Showings and open houses",
    us: "NO showings or open houses since we are the buyer"
  }
];

export default function ModernComparison() {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-6">
            How Do We Compare With The Traditional
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-green-600">
              Los Angeles Home Selling Process?
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Traditional Agent */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 border-2 border-red-200 relative overflow-hidden h-full flex flex-col">
              <div className="absolute top-0 right-0 w-24 h-24 bg-red-200 rounded-full -translate-y-12 translate-x-12 opacity-30" />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center shadow-lg">
                    <X className="w-6 h-6 text-white" />
                  </div>
                </div>
                
                <h3 className="text-lg font-black text-gray-900 text-center mb-6">
                  Selling With An Agent
                </h3>
                
                <div className="space-y-4 flex-grow">
                  {comparison.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start space-x-3"
                    >
                      <X className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                      <span className="text-gray-700 leading-relaxed text-sm">{item.agent}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Us */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-6 border-2 border-green-200 relative overflow-hidden h-full flex flex-col">
              <div className="absolute top-0 right-0 w-24 h-24 bg-green-200 rounded-full -translate-y-12 translate-x-12 opacity-30" />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center shadow-lg">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                </div>
                
                <h3 className="text-lg font-black text-gray-900 text-center mb-6">
                  Selling With Us
                </h3>
                
                <div className="space-y-4 flex-grow">
                  {comparison.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start space-x-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                      <span className="text-gray-700 font-semibold leading-relaxed text-sm">{item.us}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}