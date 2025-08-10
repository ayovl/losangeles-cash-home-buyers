"use client";

import { motion } from "framer-motion";
import { Phone, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function HeroSection() {
  return (
    <section className="pt-20 pb-16 bg-gradient-to-br from-blue-50 via-white to-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <Badge className="bg-green-100 text-green-800 px-4 py-2 text-sm font-medium">
                ✓ 100% FREE Service - No Hidden Fees
              </Badge>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Experience A Simpler Way To 
                <span className="text-blue-600"> Sell Your Home!</span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Hello, Los Angeles residents! We are "Los Angeles Cash Home Buyers." We buy houses cash Los Angeles. Are you looking to sell your house fast for cash? We buy houses Los Angeles and surrounding areas.
              </p>

              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>No Agent Fees or Commissions</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>No Repairs Needed</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Close on Your Timeline</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                Get My Cash Offer Now!
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <div className="flex items-center space-x-4">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-4"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call: (213) 444-7907
                </Button>
                <span className="text-sm text-gray-500">or Send Text</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Beautiful Los Angeles home" 
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              
              <Card className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Average Offer Time</p>
                      <p className="text-2xl font-bold text-gray-900">24 Hours</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Cash Offers Made</p>
                      <p className="text-2xl font-bold text-blue-600">1,000+</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg"
            >
              ✓ A+ BBB Rating
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}