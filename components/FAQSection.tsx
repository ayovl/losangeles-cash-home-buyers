"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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

export default function FAQSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Got Questions? We Have Answers
          </h2>
          <p className="text-xl text-gray-600">
            Frequently Asked Questions
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-white border border-gray-200 rounded-lg px-6 shadow-sm"
              >
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}