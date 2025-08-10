"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const areas = [
  "Los Angeles", "Beverly Hills", "Santa Monica", "Malibu", "Pasadena", "Burbank", 
  "Glendale", "Long Beach", "Torrance", "Manhattan Beach", "Redondo Beach", "Culver City", 
  "West Hollywood", "Carson", "Compton", "Downey", "El Monte", "Inglewood", 
  "Lakewood", "Lancaster", "Palmdale", "Norwalk", "Pomona", "Santa Clarita", 
  "Whittier", "Azusa", "Arcadia", "Monrovia", "Covina", "And More..."
];

export default function ModernContact() {
  return (
    <section id="contact" className="relative overflow-hidden">
      {/* Areas Section */}
      <div className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-8 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="flex flex-col items-center justify-center mb-6">
              <MapPin className="w-12 h-12 text-blue-600 mb-4" />
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight text-center mb-6">
                We Buy Houses In Los Angeles County
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  And Surrounding Areas
                </span>
              </h2>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-4 justify-center"
          >
            {areas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.02 }}
                viewport={{ once: true }}
              >
                <Badge 
                  variant="outline" 
                  className={`px-6 py-3 text-base font-medium hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition-all duration-200 cursor-pointer rounded-full ${
                    area === "And More..." ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white border-transparent hover:from-blue-600 hover:to-purple-600" : ""
                  }`}
                >
                  {area}
                </Badge>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Contact Section */}
  <div className="py-24 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full -translate-y-48 -translate-x-48" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-y-48 translate-x-48" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full" />

        <div className="max-w-6xl mx-auto px-8 md:px-12 py-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-white"
            >
              <h2 className="text-xl md:text-2xl lg:text-3xl font-black mb-4 leading-tight tracking-tight">
                "I Need To Sell My House Fast
                <span className="block text-yellow-300">Los Angeles, CA"</span>
              </h2>
              
              <p className="text-sm md:text-base text-blue-100 mb-6 leading-relaxed max-w-md">
                You can now get your free, no-obligation LA cash offer started today! We are Home Buyers Los Angeles, ready to give you cash for your home!
              </p>

              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4"
                >
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm md:text-base">Call or Send Text:</p>
                    <p className="text-lg md:text-xl font-black text-white">(213) 444-7907</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4"
                >
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm md:text-base">Email Us:</p>
                    <p className="text-sm md:text-base text-white">info@losangelescashhomebuyers.com</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4"
                >
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm md:text-base">Visit Our Office:</p>
                    <p className="text-sm md:text-base text-white">777 S Alameda St 2nd Floor, Los Angeles, CA 90021</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Content - CTA Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full -translate-y-12 translate-x-12" />
                
                <div className="relative z-10">
                  <div className="text-center mb-6">
                    <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-2">
                      Get Your Cash Offer Today!
                    </h3>
                    <div className="flex items-center justify-center space-x-1 mb-3">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-600 text-xs md:text-sm">Trusted by 1,000+ homeowners</p>
                  </div>

                  <div className="space-y-4">
                    <Button 
                      size="default" 
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-3 text-sm md:text-base font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
                    >
                      Get My Cash Offer Now!
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    
                    <div className="text-center">
                      <p className="text-gray-600 mb-3 font-medium text-xs md:text-sm">Or call us directly:</p>
                      <Button 
                        variant="outline" 
                        size="default"
                        className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50 py-3 text-sm md:text-base font-bold rounded-xl"
                      >
                        <Phone className="w-4 h-4 mr-2" />
                        (213) 444-7907
                      </Button>
                    </div>

                    <div className="text-center pt-4 border-t border-gray-200">
                      <p className="text-xs text-gray-500 font-medium">
                        ✓ No Obligation ✓ No Fees ✓ No Repairs Needed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 py-12">
        <div className="max-w-5xl mx-auto px-8 md:px-12 text-center">
          <p className="text-gray-400">© 2024 Los Angeles Cash Home Buyers | All Rights Reserved</p>
          <p className="mt-2 text-sm text-gray-500">Privacy Policy | Terms And Conditions | Powered by LeadBoss Marketing</p>
        </div>
      </div>
    </section>
  );
}