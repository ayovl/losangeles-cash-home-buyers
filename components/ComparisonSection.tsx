"use client";

import { motion } from "framer-motion";
import { CheckCircle, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const comparison = [
  {
    aspect: "Realtor fees",
    agent: "6% on average",
    us: "We pay cash, so NO realtor fees",
    agentNegative: true
  },
  {
    aspect: "Closing costs",
    agent: "2% of closing costs on average is paid by the seller",
    us: "We cover all closing costs",
    agentNegative: true
  },
  {
    aspect: "Financing issues",
    agent: "On average, 15% of sales fall through due to financing",
    us: "We buy houses in cash, so NO bank loans are needed",
    agentNegative: true
  },
  {
    aspect: "Appraisal",
    agent: "Sale is often subject to appraisal",
    us: "NO appraisal is needed since we pay cash",
    agentNegative: true
  },
  {
    aspect: "Time on market",
    agent: "Average days on market is 90+",
    us: "Immediate Cash Offer, so no wasted time on market",
    agentNegative: true
  },
  {
    aspect: "Showings",
    agent: "Showings and open houses",
    us: "NO showings or open houses since we are the buyer",
    agentNegative: true
  }
];

export default function ComparisonSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            How Do We Compare With The Traditional Los Angeles, California Home Selling Process?
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="h-full border-2 border-gray-200">
              <CardHeader className="text-center bg-gray-50">
                <CardTitle className="text-2xl font-bold text-gray-900 flex items-center justify-center">
                  <X className="w-6 h-6 text-red-500 mr-2" />
                  Selling With An Agent
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {comparison.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <X className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">{item.agent}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="h-full border-2 border-green-200 bg-green-50">
              <CardHeader className="text-center bg-green-100">
                <CardTitle className="text-2xl font-bold text-gray-900 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-2" />
                  Selling With Us
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {comparison.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{item.us}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}