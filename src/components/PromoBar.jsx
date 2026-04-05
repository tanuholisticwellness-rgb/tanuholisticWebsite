import { useState, useEffect } from 'react'
import { FaClock } from 'react-icons/fa'

export default function PromoBar() {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 11,
    minutes: 37,
    seconds: 48,
  })

  useEffect(() => {
    // 3 days in milliseconds - timer resets to this every time it reaches 0
    const THREE_DAYS = 3 * 24 * 60 * 60 * 1000

    const timer = setInterval(() => {
      // Calculate remaining time within the 3-day cycle
      const elapsed = Date.now() % THREE_DAYS
      const distance = THREE_DAYS - elapsed

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Timer data for map rendering
  const timerUnits = [
    { val: timeLeft.days, label: 'DAYS' },
    { val: timeLeft.hours, label: 'HOURS' },
    { val: timeLeft.minutes, label: 'MINUTES' },
    { val: timeLeft.seconds, label: 'SECONDS' },
  ]

  // Dark forest green color — using existing plum-700 (#3D3244)
  const darkGreen = 'bg-[#3D3244]'
  const darkGreenText = 'text-[#3D3244]'
  const darkGreenBorder = 'border-[#3D3244]'

  return (
    <div className="bg-[#7FA87F] shadow-lg">
      {/* Mobile: Column Layout */}
      <div className="sm:hidden">
        <div className="px-4 py-4">
          {/* Row 1: Clock Icon + Text */}
          <div className="flex items-center justify-center gap-2 mb-3">
            <FaClock className={`${darkGreenText} text-sm flex-shrink-0`} />
            <span className={`${darkGreenText} font-bold text-xs tracking-wide uppercase text-center`}>
              Limited Time Offer Ends In:
            </span>
          </div>

          {/* Row 2: Timer Boxes */}
          <div className="flex items-center justify-center gap-2">
            {timerUnits.map((item, i) => (
              <div key={i} className="flex items-center">
                <div className={`${darkGreen} rounded-lg px-2 py-1.5 min-w-[40px] text-center flex flex-col items-center`}>
                  <span className="text-white font-bold text-base leading-none">
                    {String(item.val).padStart(2, '0')}
                  </span>
                  <span className="text-yellow-300 font-bold text-[8px] uppercase leading-none mt-0.5">
                    {item.label}
                  </span>
                </div>
                {i < 3 && (
                  <span className={`${darkGreenText} font-bold text-xs mx-0.5`}>:</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tablet: Horizontal Compact Layout */}
      <div className="hidden sm:block lg:hidden border-t-2 border-[#3D3244]">
        <div className="px-6 py-3">
          <div className="flex items-center justify-center gap-3">
            {/* Clock Icon + Text */}
            <FaClock className={`${darkGreenText} text-base flex-shrink-0`} />
            <span className={`${darkGreenText} font-bold text-sm tracking-wide uppercase`}>
              Limited Time Offer Ends In:
            </span>

            <span className={`w-px h-5 ${darkGreenBorder} bg-opacity-40`} />

            {/* Timer Boxes */}
            <div className="flex items-center gap-2">
              {timerUnits.map((item, i) => (
                <div key={i} className="flex items-center">
                  <div className={`${darkGreen} rounded-lg px-2.5 py-1.5 min-w-[48px] text-center flex flex-col items-center`}>
                    <span className="text-yellow-300 font-bold text-base leading-none">
                      {String(item.val).padStart(2, '0')}
                    </span>
                    <span className="text-yellow-300 font-bold text-[9px] uppercase leading-none mt-0.5">
                      {item.label}
                    </span>
                  </div>
                  {i < 3 && (
                    <span className={`${darkGreenText} font-bold text-sm mx-0.5`}>:</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Desktop: Full Horizontal Layout */}
      <div className="hidden lg:block border-t-2 border-[#3D3244]">
        <div className="container-custom">
          <div className="flex items-center justify-center gap-4 py-3">
            {/* Clock Icon + Text */}
            <FaClock className={`${darkGreenText} text-lg flex-shrink-0`} />
            <span className={`${darkGreenText} font-bold text-base tracking-wide uppercase`}>
              Limited Time Offer Ends In:
            </span>

            <span className={`w-px h-6 ${darkGreenBorder} bg-opacity-40`} />

            {/* Timer Boxes */}
            <div className="flex items-center gap-3">
              {timerUnits.map((item, i) => (
                <div key={i} className="flex items-center">
                  <div className={`${darkGreen} rounded-lg px-3 py-2 min-w-[56px] text-center flex flex-col items-center`}>
                    <span className="text-yellow-300 font-bold text-lg leading-none">
                      {String(item.val).padStart(2, '0')}
                    </span>
                    <span className="text-yellow-300 font-bold text-[10px] uppercase leading-none mt-1">
                      {item.label}
                    </span>
                  </div>
                  {i < 3 && (
                    <span className={`${darkGreenText} font-bold text-base mx-1`}>:</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
