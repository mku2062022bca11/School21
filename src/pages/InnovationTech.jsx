import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, SplitSquareVertical as VirtualReality, Smartphone, Cloud, Award, Code, Zap, Monitor } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const InnovationTech = () => {
  const { currentTheme } = useTheme();
  const [selectedFeature, setSelectedFeature] = useState(0);

  const techFeatures = [
    {
      title: 'Smart Classrooms',
      description: 'Interactive whiteboards, AR/VR integration, and real-time collaboration tools',
      icon: Monitor,
      image: './Innovation/InnovationImg1.jpeg',
      features: ['Interactive Displays', 'AR/VR Content', 'Real-time Collaboration', 'Digital Assessments']
    },
    {
      title: 'Virtual Reality Labs',
      description: 'Immersive learning experiences across subjects from history to molecular science',
      icon: VirtualReality,
      image: './Innovation/InnovationImg2.jpeg',
      features: ['Historical Simulations', 'Scientific Visualizations', 'Virtual Field Trips', '3D Modeling']
    },
    {
      title: 'Gamified Learning',
      description: 'Game-based education platform making complex concepts engaging and fun',
      icon: Smartphone,
      image: './Innovation/InnovationImg3.jpeg',
      features: ['Progress Tracking', 'Achievement Badges', 'Peer Competitions', 'Adaptive Learning']
    },
    {
      title: 'AI-Powered Analytics',
      description: 'Personalized learning paths and predictive analytics for student success',
      icon: Cpu,
      image: './Innovation/InnovationImg4.jpeg',
      features: ['Learning Analytics', 'Performance Prediction', 'Personalized Content', 'Early Intervention']
    }
  ];

  const aiIntegrations = [
    {
      system: 'Smart Attendance',
      description: 'Facial recognition and biometric systems for seamless attendance tracking',
      benefits: ['99% Accuracy', 'Real-time Alerts', 'Parent Notifications', 'Data Analytics'],
      icon: Zap,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      system: 'Intelligent Timetabling',
      description: 'AI-optimized scheduling considering teacher availability, room capacity, and student preferences',
      benefits: ['Conflict Resolution', 'Resource Optimization', 'Flexibility', 'Automatic Updates'],
      icon: Cloud,
      color: 'from-purple-500 to-pink-500'
    },
    {
      system: 'Adaptive Grading',
      description: 'AI-assisted assessment and feedback generation for comprehensive evaluation',
      benefits: ['Instant Feedback', 'Bias Reduction', 'Detailed Analysis', 'Progress Tracking'],
      icon: Award,
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const techClubs = [
    {
      name: 'Coding Club',
      description: 'Learn programming languages and develop real-world applications',
      badge: 'Python Master',
      color: 'from-yellow-500 to-orange-500',
      achievements: ['500+ Projects', '50+ Apps Published', '25+ Hackathon Wins']
    },
    {
      name: 'Robotics Team',
      description: 'Build and program robots for competitions and practical applications',
      badge: 'Bot Builder',
      color: 'from-blue-500 to-purple-500',
      achievements: ['National Champions', '100+ Robots Built', 'Industry Partnerships']
    },
    {
      name: 'AI Research Group',
      description: 'Explore machine learning and artificial intelligence applications',
      badge: 'AI Innovator',
      color: 'from-green-500 to-teal-500',
      achievements: ['Research Papers', 'Patent Applications', 'Tech Conferences']
    },
    {
      name: 'Cybersecurity Squad',
      description: 'Learn ethical hacking and digital security practices',
      badge: 'Security Expert',
      color: 'from-red-500 to-pink-500',
      achievements: ['CTF Competitions', 'Security Audits', 'Industry Certifications']
    }
  ];

  const digitalLiteracyPledge = [
    'Use technology responsibly and ethically',
    'Respect digital privacy and intellectual property',
    'Promote inclusive and respectful online communication',
    'Continuously learn and adapt to new technologies',
    'Use digital tools to create positive impact in society'
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-16"
    >
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${currentTheme.primary} opacity-10`}></div>
        
        {/* Floating Tech Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute w-20 h-20 rounded-full bg-gradient-to-r ${currentTheme.secondary} opacity-10`}
              animate={{
                x: [0, 100, 0],
                y: [0, -100, 0],
                rotate: [0, 180, 360]
              }}
              transition={{
                duration: 15 + i * 2,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                left: `${20 + i * 15}%`,
                top: `${10 + i * 10}%`
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className={`text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r ${currentTheme.primary} bg-clip-text text-transparent`}>
              Innovation & Technology
            </h1>
            <p className={`text-xl ${currentTheme.textSecondary} max-w-3xl mx-auto`}>
              Pioneering the future of education through cutting-edge technology, AI integration, and innovative learning methodologies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tech Features Scroll */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Next-Generation Learning Environment
          </motion.h2>
          
          {/* Feature Navigation */}
          <div className="flex justify-center mb-12 overflow-x-auto">
            <div className={`${currentTheme.card} rounded-full p-2 flex gap-2`}>
              {techFeatures.map((feature, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedFeature(index)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 whitespace-nowrap ${
                    selectedFeature === index
                      ? `bg-gradient-to-r ${currentTheme.primary} text-white`
                      : `${currentTheme.textSecondary} hover:${currentTheme.text}`
                  }`}
                >
                  <feature.icon className="h-4 w-4" />
                  {feature.title}
                </button>
              ))}
            </div>
          </div>
          
          {/* Feature Content */}
          <motion.div
            key={selectedFeature}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h3 className={`text-3xl font-bold ${currentTheme.text} mb-6`}>
                {techFeatures[selectedFeature].title}
              </h3>
              <p className={`text-lg ${currentTheme.textSecondary} mb-8`}>
                {techFeatures[selectedFeature].description}
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                {techFeatures[selectedFeature].features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`${currentTheme.surface} rounded-lg p-4 text-center`}
                  >
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${currentTheme.primary} mx-auto mb-2 flex items-center justify-center`}>
                      <span className="text-white font-bold text-sm">{index + 1}</span>
                    </div>
                    <span className={`text-sm ${currentTheme.text} font-medium`}>
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative group"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${currentTheme.primary} rounded-2xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
              <img
                src={techFeatures[selectedFeature].image}
                alt={techFeatures[selectedFeature].title}
                className="w-full h-96 object-cover rounded-2xl relative z-10 group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl z-20"></div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* AI Integration */}
      <section className={`py-20 ${currentTheme.surface}`}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            AI-Powered School Management
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {aiIntegrations.map((integration, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`${currentTheme.card} rounded-2xl p-8 relative overflow-hidden group hover:shadow-2xl transition-all duration-300`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${integration.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${integration.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <integration.icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className={`text-xl font-bold ${currentTheme.text} mb-4`}>
                    {integration.system}
                  </h3>
                  <p className={`${currentTheme.textSecondary} mb-6`}>
                    {integration.description}
                  </p>
                  
                  <div className="space-y-2">
                    {integration.benefits.map((benefit, idx) => (
                      <div key={idx} className={`flex items-center gap-2 ${currentTheme.textSecondary} text-sm`}>
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${integration.color}`}></div>
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cloud Portal Demo */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Unified Cloud Portal
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className={`${currentTheme.card} rounded-2xl p-8 relative overflow-hidden`}
          >
            <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${currentTheme.primary}`}></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className={`text-3xl font-bold ${currentTheme.text} mb-6`}>
                  All-in-One Digital Platform
                </h3>
                <p className={`text-lg ${currentTheme.textSecondary} mb-8`}>
                  Seamlessly access all educational resources, track progress, communicate with teachers, and manage school activities from anywhere, anytime.
                </p>
                
                <div className="space-y-4">
                  {[
                    'Real-time Grade Tracking',
                    'Interactive Learning Materials',
                    'Assignment Submission Portal',
                    'Parent-Teacher Communication',
                    'Virtual Classroom Access',
                    'Digital Library Resources'
                  ].map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`flex items-center gap-3 ${currentTheme.textSecondary}`}
                    >
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${currentTheme.primary}`}></div>
                      <span>{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className={`aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center ${currentTheme.surface}`}>
                  <div className="text-center">
                    <Cloud className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className={`${currentTheme.textSecondary} font-semibold`}>
                      Interactive Portal Demo
                    </p>
                  </div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`mt-6 w-full py-3 rounded-lg bg-gradient-to-r ${currentTheme.primary} text-white font-semibold hover:shadow-lg transition-all duration-300`}
                >
                  Launch Demo Portal
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tech Clubs & Hackathons */}
      <section className={`py-20 ${currentTheme.surface}`}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Technology Clubs & Competitions
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {techClubs.map((club, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, rotateY: 5 }}
                className={`${currentTheme.card} rounded-2xl p-6 text-center relative overflow-hidden group cursor-pointer`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${club.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${club.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Code className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className={`text-xl font-bold ${currentTheme.text} mb-3`}>
                    {club.name}
                  </h3>
                  <p className={`${currentTheme.textSecondary} mb-6 text-sm`}>
                    {club.description}
                  </p>
                  
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${club.color} text-white text-xs font-semibold mb-4`}>
                    <Award className="h-3 w-3" />
                    {club.badge}
                  </div>
                  
                  <div className="space-y-1">
                    {club.achievements.map((achievement, idx) => (
                      <p key={idx} className={`text-xs ${currentTheme.textSecondary}`}>
                        {achievement}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-16"
          >
            <h3 className={`text-2xl font-bold ${currentTheme.text} mb-4`}>
              Annual Tech Hackathon
            </h3>
            <p className={`${currentTheme.textSecondary} mb-8 max-w-2xl mx-auto`}>
              Join our 48-hour innovation challenge where students collaborate to solve real-world problems using technology
            </p>
            <button className={`px-8 py-4 rounded-full bg-gradient-to-r ${currentTheme.primary} text-white font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300`}>
              Register for Hackathon 2025
            </button>
          </motion.div>
        </div>
      </section>

      {/* Digital Literacy Pledge */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className={`${currentTheme.card} rounded-2xl p-8 lg:p-12 text-center relative overflow-hidden`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${currentTheme.primary} opacity-5`}></div>
            
            <div className="relative z-10">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`w-20 h-20 mx-auto mb-8 rounded-full bg-gradient-to-r ${currentTheme.primary} flex items-center justify-center`}
              >
                <Award className="h-10 w-10 text-white" />
              </motion.div>
              
              <h2 className={`text-4xl font-bold ${currentTheme.text} mb-8`}>
                Digital Literacy Pledge
              </h2>
              <p className={`text-lg ${currentTheme.textSecondary} mb-12`}>
                Every Everrise student commits to responsible and ethical use of technology
              </p>
              
              <div className="space-y-6 mb-12">
                {digitalLiteracyPledge.map((pledge, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center gap-4 text-left ${currentTheme.textSecondary}`}
                  >
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${currentTheme.primary} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white font-bold text-sm">{index + 1}</span>
                    </div>
                    <span className="text-lg">{pledge}</span>
                  </motion.div>
                ))}
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-12 py-4 rounded-full bg-gradient-to-r ${currentTheme.primary} text-white font-bold text-lg hover:shadow-lg transition-all duration-300`}
              >
                Take the Pledge
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default InnovationTech;