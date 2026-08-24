import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "Sarmáya transformed our seed round. The platform's transparency and investor network helped us oversubscribe our target in just two weeks.",
    author: "Zain Ahmed",
    role: "Founder, FinTech Propel",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: 2,
    quote: "As an angel investor, finding vetted, high-quality startups was challenging. This platform provides exactly the deal flow and security I need.",
    author: "Sarah Khalid",
    role: "Angel Investor",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: 3,
    quote: "We raised enough to build three new community schools. The zero-fee structure for social causes proves their genuine commitment to the future.",
    author: "Dr. Hassan",
    role: "Director, EduCare Initiative",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
  }
];

export const SuccessStories = () => {
  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-1/2 h-[500px] bg-[radial-gradient(ellipse_at_top_right,_rgba(197,163,88,0.05)_0%,_transparent_70%)] -z-10 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#111111] border border-white/10 text-gray-400 text-[10px] font-bold mb-4 uppercase tracking-widest">
            Success Stories
          </div>
          <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
            Built on <span className="italic serif font-semibold text-[#C5A358]">Trust</span>
          </h2>
          <p className="text-gray-500 text-sm max-w-2xl mx-auto">
            Hear from the founders who funded their vision and the investors who are backing the next generation of innovation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#0A0A0A]/80 backdrop-blur-sm border border-white/5 p-8 rounded-2xl hover:border-[#C5A358]/30 transition-all duration-500 group relative shadow-lg shadow-black/50 flex flex-col"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#C5A358]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"></div>
              
              <Quote className="w-8 h-8 text-[#C5A358]/40 mb-6 group-hover:text-[#C5A358] transition-colors duration-500" />
              
              <p className="text-gray-300 text-sm leading-relaxed mb-8 italic relative z-10 flex-grow">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto border-t border-white/5 pt-6 relative z-10">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10 group-hover:border-[#C5A358]/50 transition-colors duration-500 shrink-0">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.author} 
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                  />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm">{testimonial.author}</h4>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
