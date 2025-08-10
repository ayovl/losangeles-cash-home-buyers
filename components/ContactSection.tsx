"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <h2 className="text-4xl font-bold mb-6">
              "I Need To Sell My House Fast Los Angeles, CA"
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              You can now get your free, no-obligation LA cash offer started today! We are Home Buyers Los Angeles, ready to give you cash for your home!
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-blue-100">Call or Send Text:</p>
                  <p className="text-2xl font-bold text-white">(213) 444-7907</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-blue-100">Email Us:</p>
                  <p className="text-lg text-white">info@losangelescashhomebuyers.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-blue-100">Visit Our Office:</p>
                  <p className="text-lg text-white">777 S Alameda St 2nd Floor, Los Angeles, CA 90021</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="bg-white shadow-2xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  Get Your Cash Offer Today!
                </h3>
                
                <div className="space-y-6">
                  <Button 
                    size="lg" 
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-4 text-lg font-semibold group"
                  >
                    Get My Cash Offer Now!
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  
                  <div className="text-center">
                    <p className="text-gray-600 mb-4">Or call us directly:</p>
                    <Button 
                      variant="outline" 
                      size="lg"
                      className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50 py-4 text-lg"
                    >
                      <Phone className="w-5 h-5 mr-2" />
                      (213) 444-7907
                    </Button>
                  </div>

                  <div className="text-center pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-500">
                      ✓ No Obligation ✓ No Fees ✓ No Repairs Needed
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-blue-500">
        <div className="text-center text-blue-100">
          <p>© 2024 Los Angeles Cash Home Buyers | All Rights Reserved</p>
          <p className="mt-2 text-sm">Privacy Policy | Terms And Conditions | Powered by LeadBoss Marketing</p>
        </div>
      </div>
    </section>
  );
}