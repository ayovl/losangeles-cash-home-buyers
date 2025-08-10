"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const testimonials = [
  {
    name: "Jesus Merino",
    role: "Home Seller",
    content: "I wanted to move to Texas and didn't want to deal with taking months to sell my home. I called Lupe at los Angeles Cash Home Buyers and he was able to give me an advance and enough time to comfortably move out. Very convenient and easy to work with. Thank You!",
    rating: 5,
    avatar: "JM"
  },
  {
    name: "Vianca Argudin",
    role: "Home Seller", 
    content: "I found Los Angeles Cash Home Buyers through a friend. I called Lupe and I was not disappointed. He came to my home in Bell Gardens that same day and made me an offer. Very happy!",
    rating: 5,
    avatar: "VA"
  },
  {
    name: "Jeffrey Berger",
    role: "Home Seller",
    content: "I had the pleasure of meeting Lupe Merino when I was in Rancho Cucamonga on February 27th. He's very knowledgeable in the area of Real Estate and I'd highly recommend having a conversation with him to see if he is the perfect fit for you.",
    rating: 5,
    avatar: "JB"
  }
];

export default function ModernTestimonials() {
  return (
    <section id="reviews" className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="bg-yellow-100 text-yellow-800 px-4 py-2 text-sm font-bold rounded-full mb-4">
            ⭐ A+ BBB Rating
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-6">
            What Clients Are Saying About
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600">
              Los Angeles Cash Home Buyers
            </span>
          </h2>
        </motion.div>

        {/* Add image before testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <img 
            src="https://losangelescashhomebuyers.com/wp-content/uploads/Sell-my-home-fast-Los-Angeles.jpg" 
            alt="Sell my home fast in Los Angeles" 
            className="mx-auto rounded-xl shadow-lg max-w-lg w-full"
          />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 group-hover:-translate-y-1 border border-gray-100 relative overflow-hidden h-full flex flex-col">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-50 to-purple-50 rounded-full -translate-y-12 translate-x-12 opacity-50" />
                
                <div className="relative z-10 flex flex-col h-full">
                  {/* Quote Icon */}
                  <Quote className="w-8 h-8 text-blue-600 mb-4 opacity-20" />
                  
                  {/* Stars */}
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  {/* Content */}
                  <p className="text-gray-700 leading-relaxed mb-6 text-sm flex-grow">
                    "{testimonial.content}"
                  </p>
                  
                  {/* Author */}
                  <div className="flex items-center space-x-3 mt-auto">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{testimonial.name}</p>
                      <p className="text-xs text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}