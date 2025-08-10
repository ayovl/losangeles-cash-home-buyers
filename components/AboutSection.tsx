"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Professional real estate team" 
                className="w-full h-96 object-cover"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-gray-900">
                Your Trusted Cash Buyers In Los Angeles, Here To Assist You
              </h2>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                We are compassionate Cash Buyers in Los Angeles. We will genuinely listen to you to understand your concerns and develop a solution for your unique situation. At Los Angeles Cash Home Buyers, our team of real estate consultants will help you even if our home buying services are not a good fit. We will be honest and transparent with our home buying process.
              </p>

              <p className="text-gray-600 leading-relaxed">
                Our goal at Los Angeles Cash Home Buyers is to make selling a home as seamless and stress-free as possible so homeowners can move on with their lives. Our team of real estate consultants have developed systems that streamline the typically complicated paperwork involved in real estate transactions, which enables us to close quickly on any real estate deal. As trusted cash buyers in Los Angeles, we take pride in our commitment to excellence.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Whether you are:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  relocating to a different area,
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  need to sell an inherited property,
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  recently lost your job and need to downsize,
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  are going through a divorce,
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  or have a rental property with problem tenants,
                </li>
              </ul>
            </div>

            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 group"
            >
              Get My Cash Offer Now!
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}