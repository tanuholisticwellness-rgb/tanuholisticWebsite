import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronLeft, FaChevronRight, FaTimes, FaPlay } from 'react-icons/fa'

function VideoCard({ video, index, onOpen }) {
  const containerRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    const vid = videoRef.current
    if (!el || !vid) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          vid.play().catch(() => { })
        } else {
          vid.pause()
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="cursor-pointer group"
    >
      <div
        onClick={() => onOpen(video)}
        className="relative rounded-2xl overflow-hidden shadow-soft bg-black transition-all duration-300 group-hover:shadow-xl group-hover:scale-[1.02] aspect-[9/16]"
      >
        <video
          ref={videoRef}
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-contain"
        >
          <source src={video.src} type="video/mp4" />
        </video>
        <div className="absolute inset-0 flex items-center justify-center group-hover:opacity-100 opacity-0 transition-opacity">
          <div className="w-14 h-14 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg">
            <FaPlay className="text-plum-600 text-xl ml-1" />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function MediaGallery() {
  const scrollRef = useRef(null)
  const [activeVideo, setActiveVideo] = useState(null)

  const staticVideos = [
    { id: 'static-1', src: '/videos/IMG_7144.MP4' },
    { id: 'static-2', src: '/videos/IMG_7151.MP4' },
    { id: 'static-3', src: '/videos/IMG_7170.MP4' },
    { id: 'static-4', src: '/videos/IMG_7278.MP4' },
    { id: 'static-5', src: '/videos/IMG_7323.MP4' },
    { id: 'static-6', src: '/videos/IMG_7342.MP4' },
  ]

  const scroll = (direction) => {
    if (!scrollRef.current) return
    const firstCard = scrollRef.current.querySelector('[data-scroll-card]')
    const cardWidth = firstCard ? firstCard.offsetWidth + 24 : 400
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -cardWidth : cardWidth,
      behavior: 'smooth',
    })
  }

  const openVideo = (video) => {
    setActiveVideo(video)
    document.body.style.overflow = 'hidden'
  }

  const closeVideo = () => {
    setActiveVideo(null)
    document.body.style.overflow = ''
  }

  return (
    <>
      <section id="media" className="section-padding relative overflow-hidden bg-gradient-to-br from-sage-50 to-coral-light/30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-sage-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-coral-100/20 rounded-full blur-3xl" />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="badge badge-coral mb-4">Video Gallery</span>
            <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl mb-4">
              Watch Our <span className="heading-gradient">Yoga Sessions</span>
            </h2>
            <p className="text-lg text-text-body max-w-2xl mx-auto">
              Experience the transformation through our guided yoga sessions
            </p>
          </motion.div>

          <div className="relative">
            <button
              onClick={() => scroll('left')}
              aria-label="Scroll videos left"
              className="hidden sm:flex items-center justify-center absolute left-0 top-0 bottom-4 my-auto h-12 w-12 sm:h-14 sm:w-14 z-10 bg-white/40 hover:bg-white/60 backdrop-blur-md rounded-full shadow-lg transition-all hover:scale-110"
            >
              <FaChevronLeft className="text-xl sm:text-2xl text-sage-300" />
            </button>
            <button
              onClick={() => scroll('right')}
              aria-label="Scroll videos right"
              className="hidden sm:flex items-center justify-center absolute right-0 top-0 bottom-4 my-auto h-12 w-12 sm:h-14 sm:w-14 z-10 bg-white/40 hover:bg-white/60 backdrop-blur-md rounded-full shadow-lg transition-all hover:scale-110"
            >
              <FaChevronRight className="text-xl sm:text-2xl text-sage-300" />
            </button>

            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory pb-4"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {staticVideos.map((video, index) => (
                <div key={video.id} data-scroll-card className="snap-start flex-shrink-0 w-[calc(100vw-3rem)] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] max-w-[360px]">
                  <VideoCard video={video} index={index} onOpen={openVideo} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center"
          >
            <div
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
              onClick={closeVideo}
            />
            <button
              onClick={closeVideo}
              aria-label="Close video"
              className="absolute top-4 right-4 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-all hover:scale-110 border border-white/20"
            >
              <FaTimes className="text-xl" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative z-10 mx-4 h-[85vh] aspect-[9/16] max-w-full"
            >
              <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl bg-black">
                <video
                  controls
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-full object-contain"
                >
                  <source src={activeVideo.src} type="video/mp4" />
                </video>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
