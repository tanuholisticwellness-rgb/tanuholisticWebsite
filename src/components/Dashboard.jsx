import { motion } from 'framer-motion'
import { FaUser, FaCalendar, FaChartLine, FaHeart } from 'react-icons/fa'

export default function Dashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-cream py-20"
    >
      <div className="container-custom">
        <div className="text-center mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-sage-800 mb-4">
            Member Dashboard
          </h1>
          <p className="text-lg text-sage-600">
            Track your wellness journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { icon: FaCalendar, label: 'Sessions', value: '24', color: 'sage' },
            { icon: FaHeart, label: 'Progress', value: '85%', color: 'coral' },
            { icon: FaChartLine, label: 'Goals', value: '12', color: 'plum' },
            { icon: FaUser, label: 'Rank', value: 'Gold', color: 'teal' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-4 sm:p-6 shadow-soft border border-sage-200 text-center"
            >
              <stat.icon className={`text-2xl sm:text-3xl text-${stat.color}-500 mx-auto mb-3`} />
              <div className="text-xl sm:text-2xl font-bold text-sage-800 mb-1">{stat.value}</div>
              <div className="text-sm text-sage-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-4 sm:p-6 lg:p-8 shadow-soft border border-sage-200">
          <h2 className="text-xl sm:text-2xl font-bold text-sage-800 mb-6">Your Journey</h2>
          <div className="text-center py-12">
            <FaHeart className="text-6xl text-sage-300 mx-auto mb-4" />
            <p className="text-sage-600">
              Premium dashboard features coming soon...
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
