'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: 'booking' | 'experience' | 'location' | 'preparation';
}

const faqs: FAQ[] = [
  {
    id: 1,
    category: 'booking',
    question: 'How far in advance should I book my Wisconsin retreat?',
    answer: 'We recommend booking 4-6 weeks in advance, especially for summer and fall seasons when North Woods retreats are most popular. Our Hayward, Wisconsin location fills up quickly during peak foliage season (September-October).'
  },
  {
    id: 2,
    category: 'experience',
    question: 'What makes The Tao Life Lodge different from other Wisconsin wellness retreats?',
    answer: 'Our unique approach combines ancient Eastern wisdom traditions with indigenous North Woods practices. Anna\'s 15+ years of experience in transformational work, plus our historic 1924 lodge setting on Teal Lake, creates an unmatched environment for personal growth and renewal.'
  },
  {
    id: 3,
    category: 'location',
    question: 'How do I get to your Hayward, Wisconsin retreat center?',
    answer: 'We\'re located at 12433 N Ross Rd, just 15 minutes from downtown Hayward. The nearest major airport is Duluth (1.5 hours) or Minneapolis-St. Paul (2.5 hours). Detailed directions are provided upon booking confirmation.'
  },
  {
    id: 4,
    category: 'preparation',
    question: 'What should I bring to my North Woods wellness retreat?',
    answer: 'Pack comfortable layers for Wisconsin weather, journal for reflection, comfortable shoes for forest walks, and an open mind. We provide all retreat materials, organic meals, and lodging amenities. A complete packing list is sent before arrival.'
  },
  {
    id: 5,
    category: 'experience',
    question: 'Are your mindfulness retreats suitable for beginners?',
    answer: 'Absolutely! Our programs welcome all experience levels. Whether you\'re new to meditation or a seasoned practitioner, Anna personalizes guidance to meet you where you are. Many guests discover meditation for the first time in our supportive Teal Lake environment.'
  },
  {
    id: 6,
    category: 'booking',
    question: 'What is your cancellation policy for Wisconsin retreat bookings?',
    answer: 'We offer flexible cancellation: Full refund 30+ days before arrival, 50% refund 14-29 days prior, 25% refund 7-13 days prior. Within 7 days, transfers to future dates are available. We understand life happens and work with each guest individually.'
  },
  {
    id: 7,
    category: 'location',
    question: 'What activities are available around Hayward besides the retreat program?',
    answer: 'Teal Lake offers kayaking, fishing, and swimming. Nearby Chequamegon National Forest provides hiking trails. Hayward features local artisan shops and the famous Lumberjack World Championships venue. However, most guests find the lodge experience so immersive they prefer staying on-property.'
  },
  {
    id: 8,
    category: 'preparation',
    question: 'Do you accommodate dietary restrictions and food allergies?',
    answer: 'Yes! Our organic, locally-sourced meals accommodate vegetarian, vegan, gluten-free, and other dietary needs. Our Wisconsin farm-to-table approach means fresh, seasonal ingredients. Please notify us of restrictions when booking so our chef can prepare accordingly.'
  }
];

export default function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'booking', label: 'Booking & Rates' },
    { id: 'experience', label: 'Retreat Experience' },
    { id: 'location', label: 'Location & Travel' },
    { id: 'preparation', label: 'Preparation' }
  ];

  const filteredFAQs = activeCategory === 'all' 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  const toggleFAQ = (id: number) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-secondary/10 to-texture">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="headline-primary text-depth mb-6"
          >
            Frequently Asked Questions
          </motion.h2>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="body-text text-depth/80 max-w-2xl mx-auto"
          >
            Everything you need to know about your transformative Wisconsin retreat experience 
            at The Tao Life Lodge in beautiful Hayward.
          </motion.p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category.id)}
              className={`
                px-4 py-2 rounded-full transition-all duration-300 technical-text text-sm
                ${activeCategory === category.id 
                  ? 'bg-accent text-depth border-2 border-accent' 
                  : 'bg-texture border-2 border-primary/30 text-primary hover:border-accent/50 hover:text-accent'
                }
              `}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {/* FAQ List */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          <AnimatePresence mode="wait">
            {filteredFAQs.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-texture/60 backdrop-blur-sm rounded-lg border border-primary/20 overflow-hidden hover-vintage-lift"
              >
                <motion.button
                  whileHover={{ backgroundColor: 'rgba(139, 115, 85, 0.05)' }}
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full px-6 py-5 text-left focus:outline-none focus:ring-2 focus:ring-accent/50 transition-colors duration-200"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="headline-secondary text-lg text-depth pr-4">
                      {faq.question}
                    </h3>
                    <motion.div
                      animate={{ rotate: openFAQ === faq.id ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-2xl text-accent flex-shrink-0"
                    >
                      +
                    </motion.div>
                  </div>
                </motion.button>
                
                <AnimatePresence>
                  {openFAQ === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5">
                        <div className="border-t border-primary/10 pt-4">
                          <p className="body-text text-depth/90 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-8 bg-accent/10 rounded-lg border border-accent/20"
        >
          <h3 className="headline-secondary text-xl text-depth mb-4">
            Still Have Questions?
          </h3>
          <p className="body-text text-depth/80 mb-6">
            Anna personally responds to all inquiries about our Wisconsin retreat programs.
          </p>
          <motion.a
            href="mailto:anna@thetaolife.com"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-cinematic inline-block"
          >
            Contact Anna Directly
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}