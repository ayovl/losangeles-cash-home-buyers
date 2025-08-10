"use client";

import { motion } from "framer-motion";
import { CheckCircle, Clock, DollarSign, Home, Users, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const benefits = [
  {
    icon: DollarSign,
    title: "Sell Your Los Angeles Home With Confidence",
    description: "We are local professional and trusted cash home buyers in Los Angeles. We have the financial resources to pay cash for your house without needing approval from a bank."
  },
  {
    icon: Shield,
    title: "Our Home Buying Service is FREE, You Pay Nothing Out Of Pocket",
    description: "You pay ZERO realtor fees and commissions when we purchase your home. Also, Los Angeles Cash Home Buyers takes care of ALL the closing costs related to the deal."
  },
  {
    icon: Clock,
    title: "Close When You Need, We Work On Your Timeline",
    description: "Selling your Los Angeles house doesn't have to be a long, stressful process. We can close quickly or give you up to 30 days – the closing date is completely up to you!"
  },
  {
    icon: Home,
    title: "No Repairs Needed",
    description: "At Los Angeles Cash Home Buyers, our real estate consultants don't mind whether your house is old and needs repairs, currently has tenants, or is full of belongings. We're still interested in helping you out!"
  },
  {
    icon: Users,
    title: "Stress-Free Transaction",
    description: "You can sell your Los Angeles home quickly and without any urgency to move right away. You can choose to remain in your house until you find another place to live."
  },
  {
    icon: CheckCircle,
    title: "Get A Fair Cash Offer",
    description: "For a fast payout, look no further! We're able to pay CASH and have the money in your hands within days of you receiving your cash offer. All it take is for you to give us a call!"
  }
];

export default function BenefitsSection() {
  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
            Los Angeles Homeowners Love Selling To Us
          </h2>
          <p className="text-base text-gray-600 max-w-xl mx-auto">
            We Buy Houses For Cash Los Angeles, California
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-md transition-all duration-300 border-0 shadow-sm bg-white">
                  <CardHeader className="pb-2">
                    <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-2">
                      <Icon className="w-4 h-4" />
                    </div>
                    <CardTitle className="text-sm font-semibold text-gray-900 leading-tight">
                      {benefit.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}