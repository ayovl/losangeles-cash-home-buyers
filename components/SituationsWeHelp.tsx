"use client";

import { motion } from "framer-motion";
import { Home, DollarSign, Truck, Key, Users, AlertTriangle } from "lucide-react";

const situations = [
  {
    icon: AlertTriangle,
    title: "Foreclosure",
    description: "Don't wait till it's too late. Contact us today so we can help you avoid losing your house to foreclosure.",
    color: "from-red-500 to-pink-500"
  },
  {
    icon: DollarSign,
    title: "Bankruptcy",
    description: "Are you wondering whether filing for bankruptcy will mean losing your home? We'll work through your options together.",
    color: "from-orange-500 to-red-500"
  },
  {
    icon: Truck,
    title: "Relocating",
    description: "We understand the pressure of a quick house sale due to an unplanned relocation. Get cash offers so you can move stress-free!",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Key,
    title: "Tired Landlord",
    description: "Tired of being a landlord and considering selling your rental property? Give us a call for a cash offer.",
    color: "from-purple-500 to-indigo-500"
  },
  {
    icon: Users,
    title: "Inherited Properties",
    description: "Not sure what to do with a recently inherited property? We'd be happy to discuss your options with you.",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Home,
    title: "Any Condition",
    description: "Whether your house needs major repairs or is move-in ready, we buy homes in any condition throughout Los Angeles.",
    color: "from-teal-500 to-green-500"
  }
];

export default function SituationsWeHelp() {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" />
      
      <div className="max-w-6xl mx-auto px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-6">
            We Help In Any
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Situation
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            No matter what circumstances led you here, we're ready to help you sell your house fast with a fair cash offer
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {situations.map((situation, index) => {
            const Icon = situation.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 group-hover:-translate-y-1 border border-gray-100 h-full">
                  {/* Icon */}
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br ${situation.color} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                    {situation.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed text-center text-sm">
                    {situation.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-blue-100 mb-6 text-lg">
              Whatever your situation, we're here to help. Get your no-obligation cash offer today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href="tel:(213)444-7907"
                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-full font-bold transition-colors duration-300 text-lg"
              >
                Call (213) 444-7907
              </a>
              <span className="text-blue-200 font-medium">or</span>
              <button className="bg-yellow-400 text-gray-900 hover:bg-yellow-300 px-8 py-3 rounded-full font-bold transition-colors duration-300 text-lg">
                Get My Cash Offer
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
