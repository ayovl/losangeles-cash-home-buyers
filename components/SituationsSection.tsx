"use client";

import { motion } from "framer-motion";
import { DollarSign, FileX, MapPin, Home, Users, Building } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const situations = [
  {
    icon: FileX,
    title: "Foreclosure",
    description: "Don't wait till it's too late. Contact us today so we can help you avoid losing your house to foreclosure. We provide cash for houses Los Angeles."
  },
  {
    icon: DollarSign,
    title: "Bankruptcy",
    description: "Are you wondering whether filing for bankruptcy will mean losing your home? Contact us today, and we'll work through your options together. We are a company that buys houses Los Angeles."
  },
  {
    icon: MapPin,
    title: "Relocating",
    description: "We understand the pressure of a quick house sale due to an unplanned relocation. We give CASH OFFERS so you can move on with your life stress-free! We are local cash home buyers Los Angeles."
  },
  {
    icon: Building,
    title: "Tired Landlord",
    description: "Tired of being a landlord and considering selling your rental property? Give us a call, we will give you a cash offer. We are cash home buyers in Los Angeles."
  },
  {
    icon: Home,
    title: "Inherited Properties",
    description: "If you're not sure what to do with a recently inherited piece of real estate, give us a call. We would be more than happy to discuss your options with you. We buy houses for cash."
  },
  {
    icon: Users,
    title: "Any Condition",
    description: "We buy homes in any condition. Whether your house needs repairs, has tenants, or is full of belongings - we're interested in helping you out!"
  }
];

export default function SituationsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            We Buy Homes In Any Situation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our real estate experts are trained and experienced in all of these home selling situations and more, so we can help get cash for houses Los Angeles.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {situations.map((situation, index) => {
            const Icon = situation.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 border-0 shadow-md bg-white">
                  <CardHeader>
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-lg font-semibold text-gray-900">
                      {situation.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed">
                      {situation.description}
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