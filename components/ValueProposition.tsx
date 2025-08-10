"use client";

import { motion } from "framer-motion";
import { CheckCircle2, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
  {
    title: "Sell Your Los Angeles Home With Confidence",
    description: "We are local professional and trusted cash home buyers in Los Angeles. We have the financial resources to pay cash for your house without needing approval from a bank.",
    icon: "🏠"
  },
  {
    title: "Our Home Buying Service is FREE, You Pay Nothing Out Of Pocket",
    description: "You pay ZERO realtor fees and commissions when we purchase your home. Also, Los Angeles Cash Home Buyers takes care of ALL the closing costs related to the deal.",
    icon: "💰"
  },
  {
    title: "Close When You Need, We Work On Your Timeline",
    description: "Selling your Los Angeles house doesn't have to be a long, stressful process. We can close quickly or give you up to 30 days – the closing date is completely up to you!",
    icon: "⏰"
  },
  {
    title: "No Repairs Needed",
    description: "At Los Angeles Cash Home Buyers, our real estate consultants don't mind whether your house is old and needs repairs, currently has tenants, or is full of belongings. We're still interested in helping you out!",
    icon: "🔧"
  },
  {
    title: "Stress-Free Transaction",
    description: "You can sell your Los Angeles home quickly and without any urgency to move right away. You can choose to remain in your house until you find another place to live.",
    icon: "😌"
  },
  {
    title: "Get A Fair Cash Offer",
    description: "For a fast payout, look no further! We're able to pay CASH and have the money in your hands within days of you receiving your cash offer. All it take is for you to give us a call!",
    icon: "💵"
  }
];

export default function ValueProposition() {
  return (
    <section id="benefits" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight">
            Los Angeles Homeowners
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600 leading-relaxed">
              Love Selling To Us
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We Buy Houses For Cash Los Angeles, California
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1 border border-gray-100">
                <div className="flex items-start space-x-4">
                  <div className="text-4xl mb-4">{benefit.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* About Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 md:p-8 text-white relative overflow-hidden mx-4"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-24 translate-x-24" />
          <div className="absolute bottom-0 left-0 w-36 h-36 bg-white/10 rounded-full translate-y-18 -translate-x-18" />
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl md:text-2xl lg:text-3xl font-black mb-4">
                Your Trusted Cash Buyers In Los Angeles, Here To Assist You
              </h3>
              <p className="text-blue-100 leading-relaxed mb-4 text-sm md:text-base">
                We are compassionate Cash Buyers in Los Angeles. We will genuinely listen to you to understand your concerns and develop a solution for your unique situation.
              </p>
              <div className="space-y-1 mb-6">
                <p className="text-blue-100 text-sm md:text-base">Whether you are:</p>
                <ul className="space-y-1 text-blue-100 text-sm md:text-base">
                  <li>• relocating to a different area,</li>
                  <li>• need to sell an inherited property,</li>
                  <li>• recently lost your job and need to downsize,</li>
                  <li>• are going through a divorce,</li>
                  <li>• or have a rental property with problem tenants,</li>
                </ul>
              </div>
              <Button 
                size="default" 
                className="bg-white text-blue-600 hover:bg-gray-100 px-6 py-2.5 rounded-full font-bold group text-sm md:text-base"
              >
                Get My Cash Offer Now!
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            <div className="relative">
              <img 
                src="https://losangelescashhomebuyers.com/wp-content/uploads/Lupe-Merino-We-Buy-Houses-Los-Angeles.jpg" 
                alt="Lupe Merino - Los Angeles Cash Home Buyers" 
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}