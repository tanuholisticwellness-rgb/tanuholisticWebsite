import { motion } from 'framer-motion'
import { FaUser, FaEnvelope, FaPhone, FaCalendar, FaEdit } from 'react-icons/fa'

export default function Profile() {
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
            Profile Settings
          </h1>
          <p className="text-lg text-sage-600">
            Manage your account information
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl p-4 sm:p-6 lg:p-8 shadow-soft border border-sage-200"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-20 h-20 rounded-full bg-sage-200 flex items-center justify-center">
                <FaUser className="text-sage-600 text-2xl" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-sage-800">Member Profile</h2>
                <p className="text-sage-600">Premium Member</p>
              </div>
              <button className="ml-auto btn btn-ghost flex items-center gap-2">
                <FaEdit />
                Edit
              </button>
            </div>

            <div className="space-y-6">
              {[
                { icon: FaUser, label: 'Full Name', value: 'Tanu Wellness Member' },
                { icon: FaEnvelope, label: 'Email', value: 'member@tanuwellness.com' },
                { icon: FaPhone, label: 'Phone', value: '+91 87963 77536' },
                { icon: FaCalendar, label: 'Member Since', value: 'January 2024' },
              ].map((field, index) => (
                <motion.div
                  key={field.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-sage-50 rounded-xl"
                >
                  <field.icon className="text-sage-600 text-xl" />
                  <div className="flex-1">
                    <div className="text-sm text-sage-600">{field.label}</div>
                    <div className="font-medium text-sage-800">{field.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-sage-200 text-center">
              <p className="text-sage-600">
                Premium profile features coming soon...
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
