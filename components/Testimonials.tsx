'use client'

import { motion } from 'framer-motion'

const testimonials = [
  {
    quote: "TryxNexo's Free Fire gameplay is insane! The skills and strategies are next level.",
    author: "Gaming Fan",
    role: "YouTube Viewer",
  },
  {
    quote: "The content quality and editing style are professional. Can't wait for more videos!",
    author: "Future Subscriber",
    role: "Gaming Enthusiast",
  },
  {
    quote: "This channel has huge potential. The Free Fire community needs content like this.",
    author: "Esports Fan",
    role: "Community Member",
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 relative" id="community">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl lg:text-7xl font-bold text-center mb-16"
        >
          COMMUNITY LOVE
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 50, rotateY: 90 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -10, rotateZ: 1 }}
              className="glass rounded-2xl p-8 relative overflow-hidden group cursor-pointer"
            >
              <div className="text-6xl text-electric-400 opacity-20 absolute -top-4 -right-4">"</div>
              
              <p className="text-lg italic mb-6 relative z-10">
                {testimonial.quote}
              </p>
              
              <div>
                <div className="font-semibold">{testimonial.author}</div>
                <div className="text-gray-400 text-sm">{testimonial.role}</div>
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-electric-400/10 to-neon-purple/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}