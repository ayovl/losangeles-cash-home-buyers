"use client";

import { motion } from "framer-motion";
import { Phone, Calendar, DollarSign, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Phone,
    title: "Request A Cash Offer",
    description: "You can submit your property information on our short form or call us directly.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Calendar,
    title: "We'll Schedule A Visit",
    description: "We'll schedule a convenient time for you to have us come out and see your house.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: DollarSign,
    title: "Get Your Cash Offer",
    description: "In just a short time of contacting us, you will receive a fair cash offer.",
    color: "from-green-500 to-emerald-500"
  }
];

export default function ModernProcess() {
  return (
    <section id="process" className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" />
      
      <div className="max-w-6xl mx-auto px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-6">
            We Buy Houses In Los Angeles In A 
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Few Simple Steps
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Start The Process Today, And Get Your Cash Offer Tomorrow. It's That Simple!
          </p>
        </motion.div>

        {/* Add image before the steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <img 
            src="https://losangelescashhomebuyers.com/wp-content/uploads/we-buy-houses-in-any-condition.jpg" 
            alt="We buy houses in any condition in Los Angeles" 
            className="mx-auto rounded-2xl shadow-2xl max-w-2xl w-full"
          />
        </motion.div>

        <div className="relative">
          <div className="grid lg:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative group"
                >
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 group-hover:-translate-y-1 border border-gray-100 relative z-20 h-80 flex flex-col">
                    {/* Step Number */}
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-gray-800 to-gray-900 text-white rounded-xl flex items-center justify-center font-black text-lg shadow-lg">
                      {index + 1}
                    </div>
                    
                    {/* Icon */}
                    <div className={`w-20 h-20 mx-auto mb-6 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300`}>
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                      {step.title}
                    </h3>
                    
                    <p className="text-base text-gray-600 leading-relaxed text-center flex-1">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}