"use client";

import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "What are the unique benefits of doing business with you?",
    answer: "We are an honest home-buying company that puts your needs first. If you are in a hurry and need to sell a property quickly, our home buying service is perfect for you. We focus on speed when getting you your no-obligation cash offer. If you find our offer reasonable and decide to move forward, we will handle the paperwork and close on your timeline."
  },
  {
    question: "How long will it take to close and get my money?",
    answer: "We can close as quickly as 7 days or take up to 30 days - the timeline is completely up to you! Once you accept our cash offer, we handle all the paperwork and can have cash in your hands within days."
  },
  {
    question: "Are you a real estate agent?",
    answer: "No, we are not real estate agents. We are direct cash home buyers. This means we buy your house directly with our own cash, so there are no agent fees, commissions, or lengthy approval processes."
  },
  {
    question: "What sort of houses do you buy?",
    answer: "We buy houses in any condition! Whether your home needs major repairs, has tenant issues, is inherited property, or is in perfect condition - we're interested. We buy single-family homes, condos, townhouses, and multi-family properties throughout Los Angeles County."
  },
  {
    question: "How does the process work to sell my house?",
    answer: "It's simple: 1) Contact us by phone or fill out our form, 2) We schedule a convenient time to see your property, 3) We provide you with a fair cash offer within 24-48 hours, 4) If you accept, we handle all paperwork and close on your timeline."
  },
  {
    question: "What is 'We Buy Houses Los Angeles' as it relates to a real estate transaction?",
    answer: "'We Buy Houses Los Angeles' refers to our direct home buying service where we purchase properties with cash, eliminating the need for traditional real estate listings, showings, and lengthy closing processes."
  }
];

export default function ModernFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-6">
            Got Questions?
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              We Have Answers
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Frequently Asked Questions
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <h3 className="text-base font-bold text-gray-900 pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-blue-600" />
                  ) : (
                    <Plus className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </button>
              
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-4">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}