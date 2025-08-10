"use client";

import { motion } from "framer-motion";
import { DollarSign, Gift, Clock, Wrench, Heart, Shield } from "lucide-react";

const benefits = [
  {
    icon: DollarSign,
    title: "Get A Fair Cash Offer",
    description: "For a fast payout, look no further! We pay CASH and have the money in your hands within days of receiving your offer.",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Gift,
    title: "Our Service is FREE",
    description: "You pay ZERO realtor fees and commissions. Los Angeles Cash Home Buyers covers ALL the closing costs related to the deal.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Clock,
    title: "Close When You Need",
    description: "We can close quickly or give you up to 30 days – the closing date is completely up to you! We work on your timeline.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Wrench,
    title: "No Repairs Needed",
    description: "We don't mind if your house needs repairs, has tenants, or is full of belongings. We're interested in helping you regardless!",
    color: "from-orange-500 to-red-500"
  },
  {
    icon: Heart,
    title: "Stress-Free Transaction",
    description: "Sell your Los Angeles home quickly without urgency to move. You can remain in your house until you find another place.",
    color: "from-pink-500 to-rose-500"
  },
  {
    icon: Shield,
    title: "Trusted Local Buyers",
    description: "We are local professional cash home buyers with the financial resources to pay cash without needing bank approval.",
    color: "from-indigo-500 to-purple-500"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="pt-24 pb-8 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-48 h-48 bg-blue-50 rounded-full mix-blend-multiply filter blur-xl opacity-70" />
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-purple-50 rounded-full mix-blend-multiply filter blur-xl opacity-70" />
      
      <div className="max-w-6xl mx-auto px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-6">
            Why Homeowners Choose
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Los Angeles Cash Home Buyers
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the advantages of selling your house to trusted local cash buyers
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 group-hover:-translate-y-1 border border-gray-100 h-full">
                  {/* Icon */}
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br ${benefit.color} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                    {benefit.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed text-center text-sm">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* We Buy Homes Any Condition Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-gray-100">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              We Buy Homes In Any Condition
            </h3>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-4">
              From move-in ready to major repairs needed, we purchase houses throughout Los Angeles County as-is. 
              No cleaning, no staging, no hassle required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-bold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 text-lg">
                Get My Cash Offer Now
              </button>
              <a 
                href="tel:(213)444-7907"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-full font-bold transition-all duration-300 text-lg"
              >
                Call (213) 444-7907
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
