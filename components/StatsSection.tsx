"use client";

import { motion } from "framer-motion";
import { TrendingUp, Clock, DollarSign, Home } from "lucide-react";

const stats = [
  {
    icon: DollarSign,
    number: "1,000+",
    label: "Cash Offers Made",
    color: "from-green-500 to-emerald-600"
  },
  {
    icon: Clock,
    number: "24hrs",
    label: "Average Response Time",
    color: "from-blue-500 to-cyan-600"
  },
  {
    icon: Home,
    number: "500+",
    label: "Homes Purchased",
    color: "from-purple-500 to-pink-600"
  },
  {
    icon: TrendingUp,
    number: "98%",
    label: "Customer Satisfaction",
    color: "from-orange-500 to-red-600"
  }
];

export default function StatsSection() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4">
            Trusted by Los Angeles Homeowners
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our track record speaks for itself
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}>
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <motion.h3 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1, type: "spring", stiffness: 200 }}
                  viewport={{ once: true }}
                  className="text-4xl lg:text-5xl font-black text-gray-900 mb-2"
                >
                  {stat.number}
                </motion.h3>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}