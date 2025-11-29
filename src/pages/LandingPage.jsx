import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MessageSquare, Users, BarChart3, Shield } from 'lucide-react'

const LandingPage = () => {
  return (
    <div className="min-h-screen gradient-bg">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Student Feedback
            <span className="block text-primary-200">Management System</span>
          </h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Empowering students to share their voice and helping institutions
            improve through valuable feedback
          </p>
        </motion.header>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          <FeatureCard
            icon={<MessageSquare className="w-8 h-8" />}
            title="Easy Feedback"
            description="Submit feedback quickly and easily for courses, instructors, and services"
          />
          <FeatureCard
            icon={<BarChart3 className="w-8 h-8" />}
            title="Analytics"
            description="Comprehensive analytics and insights for administrators"
          />
          <FeatureCard
            icon={<Users className="w-8 h-8" />}
            title="User Management"
            description="Efficient user management with role-based access control"
          />
          <FeatureCard
            icon={<Shield className="w-8 h-8" />}
            title="Secure"
            description="Secure authentication and data protection"
          />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            to="/register"
            className="px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold text-lg hover:bg-primary-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="px-8 py-4 bg-primary-800/50 text-white rounded-lg font-semibold text-lg hover:bg-primary-800/70 transition-all duration-300 border-2 border-white/30 hover:border-white/50"
          >
            Login
          </Link>
        </motion.div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-3xl mx-auto border border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4">
              How It Works
            </h2>
            <div className="grid md:grid-cols-3 gap-6 text-primary-100">
              <div>
                <div className="text-3xl font-bold text-white mb-2">1</div>
                <p>Register or Login to your account</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-2">2</div>
                <p>Submit feedback on courses, instructors, or services</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-2">3</div>
                <p>View analytics and insights (Admin)</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

const FeatureCard = ({ icon, title, description }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 card-shadow"
    >
      <div className="text-white mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-primary-100">{description}</p>
    </motion.div>
  )
}

export default LandingPage

