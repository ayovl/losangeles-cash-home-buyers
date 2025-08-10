"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const areas = [
  "Los Angeles", "Beverly Hills", "Santa Monica", "Malibu", "Pasadena", "Burbank", 
  "Glendale", "Long Beach", "Torrance", "Manhattan Beach", "Redondo Beach", "Culver City", 
  "West Hollywood", "Carson", "Compton", "Downey", "El Monte", "Inglewood", 
  "Lakewood", "Lancaster", "Palmdale", "Norwalk", "Pomona", "Santa Clarita", 
  "Whittier", "Azusa", "Arcadia", "Monrovia", "Covina", "And More..."
];

export default function AreasSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-4">
            <MapPin className="w-8 h-8 text-blue-600 mr-2" />
            <h2 className="text-4xl font-bold text-gray-900">
              We Buy Houses In Los Angeles County And Surrounding Areas
            </h2>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-4 justify-center"
        >
          {areas.map((area, index) => (
            <Badge 
              key={index}
              variant="outline" 
              className={`px-6 py-3 text-base font-medium hover:bg-blue-50 hover:border-blue-200 transition-colors cursor-pointer rounded-full ${
                area === "And More..." ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white border-transparent hover:from-blue-600 hover:to-purple-600" : ""
              }`}
            >
              {area}
            </Badge>
          ))}
        </motion.div>
      </div>
    </section>
  );
}