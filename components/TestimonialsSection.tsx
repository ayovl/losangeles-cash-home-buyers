"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const testimonials = [
  {
    name: "Jesus Merino",
    role: "Home Seller",
    content: "I wanted to move to Texas and didn't want to deal with taking months to sell my home. I called Lupe at los Angeles Cash Home Buyers and he was able to give me an advance and enough time to comfortably move out. Very convenient and easy to work with. Thank You!",
    rating: 5
  },
  {
    name: "Vianca Argudin",
    role: "Home Seller",
    content: "I found Los Angeles Cash Home Buyers through a friend. I called Lupe and I was not disappointed. He came to my home in Bell Gardens that same day and made me an offer. Very happy!",
    rating: 5
  },
  {
    name: "Jeffrey Berger",
    role: "Home Seller",
    content: "I had the pleasure of meeting Lupe Merino when I was in Rancho Cucamonga on February 27th. He's very knowledgeable in the area of Real Estate and I'd highly recommend having a conversation with him to see if he is the perfect fit for you.",
    rating: 5
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="bg-yellow-100 text-yellow-800 px-4 py-2 text-sm font-medium mb-4">
            ⭐ A+ BBB Rating
          </Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Clients Are Saying About Los Angeles Cash Home Buyers
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 border-0 shadow-md bg-white">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <Quote className="w-8 h-8 text-blue-600 mb-4" />
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      "{testimonial.content}"
                    </p>
                  </div>
                  
                  <div className="border-t pt-4">
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}