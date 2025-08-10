"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ModernHero() {
  return (
    // Reduced header height for better space usage
    <section className="relative min-h-[70vh] md:min-h-[75vh] overflow-hidden bg-gradient-to-br from-gray-50 via-white to-blue-50 pt-12">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-6xl mx-auto px-8 md:px-12 py-8 md:py-12 h-full flex items-center">
        <div className="grid lg:grid-cols-2 gap-20 lg:gap-24 items-center w-full">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="space-y-6 flex flex-col justify-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <Badge className="bg-green-100 text-green-700 px-4 py-2 text-sm font-semibold rounded-full mb-6">
                ✓ 100% FREE Service - No Hidden Fees
              </Badge>
              
              <h1 className="text-3xl lg:text-5xl font-black text-gray-900 leading-tight mb-4 tracking-tight">
                Experience A
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Simpler Way
                </span>
                To Sell Your Home!
              </h1>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-base md:text-lg text-gray-600 leading-relaxed max-w-md"
            >
              Hello, Los Angeles residents! We are "Los Angeles Cash Home Buyers." We buy houses cash Los Angeles. Are you looking to sell your house fast for cash?
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-wrap gap-4 text-sm"
            >
              {[
                "No Agent Fees or Commissions",
                "No Repairs Needed", 
                "Close on Your Timeline"
              ].map((benefit, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700 font-medium">{benefit}</span>
                </div>
              ))}
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex justify-start"
            >
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 text-base md:text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 group"
              >
                Get My Cash Offer Now!
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="relative w-full h-full flex items-center justify-center px-4"
          >
            {/* Subtle Background Accent */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-purple-50/30 rounded-3xl"></div>
            
            {/* Video Container with Full Space Usage */}
            <div className="relative w-full h-full flex flex-col justify-center space-y-8 z-10">
              
              {/* Top Badge - Enhanced */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="flex justify-center"
              >
                <div className="bg-white/95 backdrop-blur-sm rounded-full px-6 py-3 shadow-xl border border-gray-200/50 flex items-center space-x-3 hover:shadow-2xl transition-all duration-300">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50"></div>
                  <p className="text-sm font-bold text-gray-900 tracking-wide">24hr Response Guaranteed</p>
                </div>
              </motion.div>

              {/* Main Video - Enhanced with Professional Frame */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="relative rounded-2xl overflow-hidden shadow-2xl bg-gray-900 group mx-auto w-full max-w-2xl ring-1 ring-gray-200/20"
                style={{
                  background: 'linear-gradient(145deg, #1f2937 0%, #111827 100%)'
                }}
              >
                <div className="relative w-full aspect-video overflow-hidden">
                  {/* Premium Video Frame Border */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20 z-10 pointer-events-none"></div>
                  
                                    <iframe 
                    id="hero-video"
                    src="https://www.youtube.com/embed/Tf1oCiLYOcA?mute=0&loop=1&playlist=Tf1oCiLYOcA&controls=0&modestbranding=1&rel=0&iv_load_policy=3&cc_load_policy=0&disablekb=1&fs=0&enablejsapi=1&playsinline=1&showinfo=0&autohide=1"
                    className="absolute inset-0 w-full h-full object-cover"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    style={{ 
                      border: 'none'
                    }}
                  />
                </div>
                {/* Enhanced Video Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
              </motion.div>

              {/* Bottom Badge - Enhanced */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="flex justify-center"
              >
                <div className="bg-gradient-to-r from-green-500 via-emerald-500 to-green-600 text-white rounded-full px-8 py-3 shadow-xl flex items-center space-x-3 hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-green-400/30">
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-300 text-lg">★</span>
                    <span className="text-sm font-bold tracking-wide">A+ BBB Rating</span>
                  </div>
                </div>
              </motion.div>

              {/* Professional Stats - Enhanced */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="flex justify-center space-x-12 text-center"
              >
                <div className="text-center group hover:scale-105 transition-transform duration-300">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">500+</div>
                  <div className="text-sm text-gray-600 font-medium">Homes Purchased</div>
                </div>
                <div className="text-center group hover:scale-105 transition-transform duration-300">
                  <div className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">$50M+</div>
                  <div className="text-sm text-gray-600 font-medium">Paid to Homeowners</div>
                </div>
                <div className="text-center group hover:scale-105 transition-transform duration-300">
                  <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-purple-700 bg-clip-text text-transparent">15+</div>
                  <div className="text-sm text-gray-600 font-medium">Years Experience</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}