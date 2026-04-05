import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FaChevronLeft, FaChevronRight, FaPlay, FaInstagram, FaYoutube, FaArrowRight, FaHeart, FaComment, FaShareAlt } from 'react-icons/fa'

export default function SocialFeed() {
  const scrollRef = useRef(null)
  const [hoveredId, setHoveredId] = useState(null)
  const [playingId, setPlayingId] = useState(null)

  const socialVideos = [
    {
      id: 1,
      platform: 'instagram',
      thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=500&fit=crop',
      title: 'Morning Yoga Routine',
      category: 'Daily Practice',
      views: '12.5K',
      likes: '1.2K',
    },
    {
      id: 2,
      platform: 'youtube',
      videoId: 'LXb3EKWsInQ',
      thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=500&fit=crop',
      title: 'PCOD Self-Care Tips',
      category: 'Wellness',
      views: '8.3K',
      likes: '890',
    },
    {
      id: 3,
      platform: 'youtube',
      videoId: 'vT2kg9s0rVs',
      thumbnail: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=500&fit=crop',
      title: 'Fertility Yoga Poses',
      category: 'Holistic Healing',
      views: '25K',
      likes: '3.1K',
    },
    {
      id: 4,
      platform: 'youtube',
      videoId: 'INscMGmhmX4',
      thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=500&fit=crop',
      title: 'Hormonal Balance Guide',
      category: 'Health',
      views: '18.7K',
      likes: '2.4K',
    },
    {
      id: 5,
      platform: 'instagram',
      thumbnail: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=400&h=500&fit=crop',
      title: 'Thyroid Healing Yoga',
      category: 'Therapy',
      views: '9.1K',
      likes: '760',
    },
    {
      id: 6,
      platform: 'youtube',
      videoId: 'ysz5S6PUM-U',
      thumbnail: 'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=400&h=500&fit=crop',
      title: 'Pregnancy Wellness',
      category: 'Mother Care',
      views: '31.2K',
      likes: '4.5K',
    },
  ]

  const scroll = (direction) => {
    if (scrollRef.current) {
      const amount = window.innerWidth < 640 ? 300 : 380
      scrollRef.current.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' })
    }
  }

  const openVideo = (video) => {
    if (video.platform === 'youtube') {
      window.open('https://www.youtube.com/watch?v=' + video.videoId, '_blank')
    } else {
      window.open('https://www.instagram.com/tanuholisticwellness/', '_blank')
    }
  }

  const togglePlay = (e, id) => {
    e.stopPropagation()
    setPlayingId(playingId === id ? null : id)
  }

  const isHovered = (id) => hoveredId === id
  const isPlaying = (id) => playingId === id

  return (
    <section id="social-feed" className="py-16 lg:py-20 relative overflow-hidden bg-gradient-to-br from-sage-50 to-coral-light/30">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sage-100/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-coral-100/20 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="badge badge-coral mb-4">Video Gallery</span>
          <h2 className="heading-display text-3xl sm:text-4xl lg:text-5xl mb-4">
            Watch Our <span className="heading-gradient">Yoga Sessions</span>
          </h2>
          <p className="text-lg text-text-body max-w-2xl mx-auto">
            Experience the transformation through our guided yoga sessions and wellness content.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center justify-center gap-3 mb-8">
          <a href="https://www.instagram.com/tanuholisticwellness?igsh=MXR3cjE0MzBraTA2MA==" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
            <FaInstagram /> Follow on Instagram
          </a>
          <a href="https://www.youtube.com/@TanuholisticWellness" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95">
            <FaYoutube /> Subscribe on YouTube
          </a>
        </motion.div>

        <div className="relative">
          <button onClick={() => scroll('left')}
            className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl active:scale-95 items-center justify-center group"
            aria-label="Scroll left">
            <FaChevronLeft className="text-2xl text-sage-300 group-hover:text-sage-500 transition-colors" />
          </button>

          <button onClick={() => scroll('right')}
            className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl active:scale-95 items-center justify-center group"
            aria-label="Scroll right">
            <FaChevronRight className="text-2xl text-sage-300 group-hover:text-sage-500 transition-colors" />
          </button>

          <div ref={scrollRef} className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {socialVideos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
                onMouseEnter={() => setHoveredId(video.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="flex-shrink-0 w-[280px] sm:w-[340px] md:w-[380px]"
              >
                <div
                  onClick={() => openVideo(video)}
                  className={'bg-white rounded-2xl overflow-hidden shadow-soft transition-all duration-300 cursor-pointer ' + (isHovered(video.id) ? 'shadow-xl scale-[1.02]' : 'hover:shadow-xl hover:scale-[1.01]')}
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className={'w-full h-full object-cover transition-transform duration-700 ' + (isHovered(video.id) ? 'scale-110' : 'scale-100') + (isPlaying(video.id) ? ' opacity-0' : ' opacity-100')}
                      loading="lazy"
                    />

                    {isPlaying(video.id) && video.platform === 'youtube' && (
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src={'https://www.youtube.com/embed/' + video.videoId + '?autoplay=1&rel=0&modestbranding=1'}
                        title={video.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-plum-900/70 via-plum-900/20 to-transparent" />

                    {isPlaying(video.id) && (
                      <div className="absolute top-3 right-3 px-2 py-1 bg-red-500 rounded-full flex items-center gap-1">
                        <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                        <span className="text-white text-[10px] font-bold">LIVE</span>
                      </div>
                    )}

                    <div className="absolute top-3 left-3">
                      {video.platform === 'youtube' ? (
                        <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center shadow-md">
                          <FaYoutube className="text-white text-sm" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center shadow-md">
                          <FaInstagram className="text-white text-xs" />
                        </div>
                      )}
                    </div>

                    <div className="absolute top-3 left-14">
                      <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[11px] font-semibold text-plum-700 shadow-sm">
                        {video.category}
                      </span>
                    </div>

                    {(isHovered(video.id) || isPlaying(video.id)) && (
                      <motion.div
                        onClick={(e) => togglePlay(e, video.id)}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="absolute inset-0 flex items-center justify-center cursor-pointer"
                      >
                        <div className="w-16 h-16 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-2xl">
                          <FaPlay className="text-plum-600 text-2xl ml-1" />
                        </div>
                      </motion.div>
                    )}

                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1 text-white text-xs">
                            <FaHeart className="text-red-400 text-sm" />
                            <span>{video.likes}</span>
                          </div>
                          <div className="flex items-center gap-1 text-white text-xs">
                            <FaComment className="text-white/80 text-sm" />
                            <span>{video.platform === 'youtube' ? '234' : '156'}</span>
                          </div>
                          <div className="flex items-center gap-1 text-white text-xs">
                            <FaShareAlt className="text-white/80 text-sm" />
                            <span>{video.platform === 'youtube' ? '89' : '45'}</span>
                          </div>
                        </div>
                        <div className="text-white/80 text-[10px] font-medium">{video.views} views</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="text-base font-bold text-text-heading heading-display mb-1 line-clamp-1">{video.title}</h3>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-text-muted">Watch on {video.platform === 'youtube' ? 'YouTube' : 'Instagram'}</p>
                      <motion.div whileHover={{ x: 3 }} className="flex items-center gap-1 text-sage-400 text-xs font-medium cursor-pointer">
                        Watch <FaArrowRight className="text-[10px]" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {socialVideos.map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-sage-300 transition-all duration-300" />
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mt-10">
          <p className="text-text-body mb-4 text-base">Want to see more?</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="https://www.instagram.com/tanuholisticwellness" target="_blank" rel="noopener noreferrer"
              className="btn btn-primary inline-flex items-center gap-2">
              View All on Instagram <FaInstagram />
            </a>
            <a href="https://www.youtube.com/@TanuholisticWellness" target="_blank" rel="noopener noreferrer"
              className="btn btn-secondary inline-flex items-center gap-2">
              More on YouTube <FaYoutube />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
