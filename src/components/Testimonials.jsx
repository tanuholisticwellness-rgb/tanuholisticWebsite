import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaQuoteLeft, FaStar, FaPlay, FaQuoteRight, FaUser } from 'react-icons/fa'
import { TESTIMONIAL_CATEGORIES } from '../config/constants.js'
import Picture from './Picture.jsx'

const testimonials = [
  {
    name: 'Bhateri devi',
    location: 'Delhi',
    category: 'Arthritis',
    role: 'Arthritis Relief',
    text: 'I was struggling with joint pain for years, and even simple movements were difficult. After joining Tanu Holistic Wellness, I feel a huge difference. My stiffness has reduced, and I can move more freely now.',
    rating: 5,
    image: '/testemonials-images/Bhateri devi.jpeg',
    achievement: 'Joint pain relief',
    program: 'Arthritis Relief Yoga',
  },
  {
    name: 'Harpreet',
    location: ' Gurugram',
    category: 'pcod',
    role: 'PCOD Recovery',
    text: 'I had my Hycosy test. Now, there is no blockage in my Fallopian Tube. My periods got normal, from 40 days to 28 days within 2 months. Doc said, I don\'t have PCOS now.',
    rating: 5,
    image: '/testemonials-images/Harpreet.jpeg',
    achievement: 'PCOD Reversed',
    program: 'PCOD Reversal Program',
  },
  {
    name: 'Pinky',
    location: 'Hyderabad',
    category: 'weight',
    role: 'Wellness Journey',
    text: 'I would highly recommend her Yoga classes to all the ladies who are looking for a holistic approach towards their journey to a better health!!',
    rating: 5,
    image: '/testemonials-images/Pinky.jpeg',
    achievement: 'Weight Loss',
    program: 'PCOD + Weight Loss',
  },
  {
    name: 'Sonal singh',
    location: 'Amritsar',
    category: 'pregnancy',
    role: 'Pregnancy Success',
    text: 'I have joined your fertility and prenatal yoga classes. It was very beneficial in my whole pregnancy journey. It helped in overcoming nausea, weakness & improving my will power.',
    rating: 5,
    image: '/testemonials-images/Sonal singh.jpeg',
    achievement: 'Healthy Baby Girl',
    program: 'Fertility + Pregnancy Yoga',
  },
  {
    name: 'Anita Verma',
    location: 'Bangalore',
    category: 'fertility',
    role: 'Cervical Pain Relief',
    text: 'My cervical pain had reduced significantly after practicing yoga here regularly. The guidance is very clear and personalized. I feel more flexible, relaxed and pain-free now.   ',
    rating: 5,
    image: '/testemonials-images/Anita Verma.jpeg',
    achievement: 'Cervical Pain Relief',
    program: 'Cervical Pain Relief Yoga',
  },
  {
    name: 'Kavita Singh',
    location: ' Ambala',
    category: 'backpain',
    role: 'sciatica Pain Relief',
    text: 'I had constant lower back pain due to long sitting hours, but after joining Tanu Holistic Wellness, I felt a huge difference within a few weeks. The yoga sessions are gentle yet very effective. Highly recommended!',
    rating: 5,
    image: '/testemonials-images/Kavita Singh.jpeg',
    achievement: 'sciatica Pain Relief',
    program: 'sciatica Pain Relief Yoga',
  },
]

export default function Testimonials() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [visibleCount, setVisibleCount] = useState(6)
  const [imageErrors, setImageErrors] = useState({})

  const filteredTestimonials =
    activeFilter === 'all'
      ? testimonials
      : testimonials.filter((t) => t.category === activeFilter)

  const displayedTestimonials = filteredTestimonials.slice(0, visibleCount)
  const hasMore = visibleCount < filteredTestimonials.length

  const handleImageError = (name) => {
    setImageErrors((prev) => ({ ...prev, [name]: true }))
  }

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-white pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <span className="badge badge-teal mb-4">
            <FaQuoteLeft className="text-xs" />
            Student Stories
          </span>
          <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl mb-3">
            What Our Students <span className="heading-gradient">Say</span>
          </h2>
          <p className="text-lg text-text-body max-w-2xl mx-auto">
            Real experiences from real women who transformed their health with us.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-6"
        >
          {TESTIMONIAL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveFilter(cat.id)
                setVisibleCount(6)
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === cat.id
                  ? 'bg-sage-300 text-white shadow-sage'
                  : 'bg-white text-text-body hover:bg-sage-50 hover:text-sage-600 border border-sage-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Testimonials Grid - Desktop */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedTestimonials.map((testimonial, index) => (
            <motion.div
              key={`${testimonial.name}-${index}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-card-hover transition-all duration-500 group border border-sage-100 relative overflow-hidden"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 text-sage-100 opacity-50">
                <FaQuoteRight className="text-3xl" />
              </div>

              {/* Header */}
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-full border-2 border-sage-100 group-hover:border-sage-300 transition-colors overflow-hidden bg-sage-100 flex items-center justify-center">
                  {imageErrors[testimonial.name] ? (
                    <FaUser className="text-sage-400 text-xl" />
                  ) : (
                    <Picture
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={() => handleImageError(testimonial.name)}
                    />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-text-heading">{testimonial.name}</p>
                    <span className="px-2 py-0.5 rounded-full bg-sage-50 text-sage-600 text-[10px] font-medium">
                      Verified
                    </span>
                  </div>
                  <p className="text-xs text-text-muted">
                    {testimonial.location} • {testimonial.role}
                  </p>
                  <div className="flex items-center gap-0.5 mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-coral-300 text-[10px]" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Achievement Badge */}
              <div className="mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sage-50 text-sage-600 text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-sage-400" />
                  {testimonial.achievement}
                </span>
              </div>

              {/* Quote */}
              <p className="text-text-body text-sm leading-relaxed mb-4">
                "{testimonial.text}"
              </p>

              {/* Program Tag */}
              <div className="pt-4 border-t border-sage-100">
                <p className="text-xs text-text-muted">
                  Program: <span className="text-sage-600 font-medium">{testimonial.program}</span>
                </p>
              </div>

              {/* Play Button for Video Testimonial (optional) */}
              {index % 3 === 0 && (
                <div className="absolute bottom-4 right-4">
                  <button className="w-10 h-10 rounded-full bg-coral-300 text-white flex items-center justify-center shadow-md hover:bg-coral-400 transition-colors group/btn">
                    <FaPlay className="text-xs ml-0.5" />
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Mobile: Horizontal Scroll Cards */}
        <div className="md:hidden -mx-4 px-4">
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mb-4">
            {displayedTestimonials.map((testimonial, index) => (
              <div
                key={`mobile-${testimonial.name}-${index}`}
                className="flex-shrink-0 w-[85vw] snap-center"
              >
                <div className="bg-white rounded-2xl p-4 shadow-soft border border-sage-100 relative h-full">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full border-2 border-sage-100 overflow-hidden bg-sage-100 flex items-center justify-center">
                      {imageErrors[testimonial.name] ? (
                        <FaUser className="text-sage-400 text-lg" />
                      ) : (
                        <Picture
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          onError={() => handleImageError(testimonial.name)}
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-text-heading text-sm truncate">{testimonial.name}</p>
                      <p className="text-xs text-text-muted truncate">
                        {testimonial.location} • {testimonial.role}
                      </p>
                    </div>
                  </div>

                  {/* Achievement Badge */}
                  <div className="mb-3">
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-sage-50 text-sage-600 text-[10px] font-semibold">
                      {testimonial.achievement}
                    </span>
                  </div>

                  {/* Quote */}
                  <p className="text-text-body text-xs leading-relaxed line-clamp-4">
                    "{testimonial.text}"
                  </p>

                  {/* Stars */}
                  <div className="flex items-center gap-0.5 mt-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-coral-300 text-[8px]" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Swipe hint */}
          <p className="text-center text-text-muted text-xs mt-2">
            ← Swipe for more stories →
          </p>
        </div>

        {/* Load More */}
        {hasMore && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <button
              onClick={() => setVisibleCount((prev) => prev + 3)}
              className="btn btn-ghost"
            >
              Load More Stories ({filteredTestimonials.length - visibleCount} more)
            </button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
