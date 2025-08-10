"use client";

import { motion } from "framer-motion";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

export default function ModernHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 w-full bg-white/80 backdrop-blur-xl border-b border-gray-100 z-50"
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-6">
        <div className="flex justify-between items-center h-14">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            className="flex items-center space-x-2"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm">LA</span>
            </div>
            <div>
              <h1 className="font-bold text-base text-gray-900">Cash Home Buyers</h1>
              <p className="text-xs text-gray-500">Los Angeles</p>
            </div>
          </motion.div>
          
          <div className="hidden lg:flex items-center space-x-4">
            <nav className="flex space-x-4">
              <motion.a
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                href="#about"
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm"
              >
                About
              </motion.a>
              
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm">
                    Services
                    <ChevronDown className="w-3 h-3 ml-1" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem>Cash Home Buying</DropdownMenuItem>
                    <DropdownMenuItem>Property Evaluation</DropdownMenuItem>
                    <DropdownMenuItem>Quick Closing</DropdownMenuItem>
                    <DropdownMenuItem>Foreclosure Help</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </motion.div>

              <motion.a
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                href="#blog"
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm"
              >
                Blog
              </motion.a>

              <motion.a
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                href="#process"
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm"
              >
                Process
              </motion.a>

              <motion.a
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                href="#location"
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm"
              >
                Location
              </motion.a>

              <motion.a
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                href="#contact"
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-sm"
              >
                Contact
              </motion.a>
            </nav>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 }}
            >
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-1.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 text-sm">
                <Phone className="w-3 h-3 mr-1" />
                (213) 444-7907
              </Button>
            </motion.div>
          </div>

          <div className="lg:hidden">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden bg-white border-t border-gray-100"
        >
          <div className="px-6 py-4 space-y-4">
            <a
              href="#about"
              className="block text-gray-600 hover:text-blue-600 transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </a>
            
            <div className="space-y-2">
              <div className="text-gray-600 font-medium">Services</div>
              <div className="ml-4 space-y-2">
                <a
                  href="#cash-buying"
                  className="block text-sm text-gray-500 hover:text-blue-600 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Cash Home Buying
                </a>
                <a
                  href="#evaluation"
                  className="block text-sm text-gray-500 hover:text-blue-600 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Property Evaluation
                </a>
                <a
                  href="#closing"
                  className="block text-sm text-gray-500 hover:text-blue-600 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Quick Closing
                </a>
                <a
                  href="#foreclosure"
                  className="block text-sm text-gray-500 hover:text-blue-600 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Foreclosure Help
                </a>
              </div>
            </div>

            <a
              href="#blog"
              className="block text-gray-600 hover:text-blue-600 transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Blog
            </a>

            <a
              href="#process"
              className="block text-gray-600 hover:text-blue-600 transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Process
            </a>

            <a
              href="#location"
              className="block text-gray-600 hover:text-blue-600 transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Location
            </a>

            <a
              href="#contact"
              className="block text-gray-600 hover:text-blue-600 transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </a>
            <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full">
              <Phone className="w-4 h-4 mr-2" />
              (213) 444-7907
            </Button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}