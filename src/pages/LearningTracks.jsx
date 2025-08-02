import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Code, Beaker, Palette, Calculator, Globe, Play, ChevronRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const LearningTracks = () => {
  const { currentTheme } = useTheme();
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [activeTab, setActiveTab] = useState('cbse');

  const learningPaths = [
    {
      level: "Pre-KG to KG",
      title: "Foundation Years",
      description: "Play-based learning with focus on creativity and curiosity",
      icon: Palette,
      color: "from-pink-500 to-rose-500",
      features: ["Sensory Learning", "Creative Arts", "Basic Numeracy", "Social Skills"]
    },
    {
      level: "Grade I-V",
      title: "Primary Education",
      description: "Building strong foundations in core subjects",
      icon: BookOpen,
      color: "from-blue-500 to-cyan-500",
      features: ["Language Development", "Mathematical Concepts", "Science Exploration", "Cultural Studies"]
    },
    {
      level: "Grade VI-VIII",
      title: "Middle School",
      description: "Developing critical thinking and analytical skills",
      icon: Beaker,
      color: "from-green-500 to-emerald-500",
      features: ["Advanced Sciences", "Technology Integration", "Research Skills", "Leadership Training"]
    },
    {
      level: "Grade IX-X",
      title: "Secondary Education",
      description: "CBSE board preparation with specialization options",
      icon: Calculator,
      color: "from-purple-500 to-violet-500",
      features: ["Board Preparation", "Stream Selection", "Career Guidance", "Life Skills"]
    },
    {
      level: "Grade XI-XII",
      title: "Senior Secondary",
      description: "Specialized tracks preparing for higher education",
      icon: Globe,
      color: "from-orange-500 to-red-500",
      features: ["Advanced Subjects", "University Prep", "Research Projects", "Internships"]
    }
  ];

  const tracks = {
    cbse: {
      title: "CBSE Track",
      description: "Comprehensive Indian curriculum with global perspectives",
      subjects: ["Mathematics", "Science", "Social Studies", "English", "Hindi", "Computer Science"],
      features: ["Board Preparation", "Skill Development", "Holistic Assessment", "Co-curricular Activities"]
    },
    international: {
      title: "International Track",
      description: "Cambridge and IB aligned curriculum for global students",
      subjects: ["Advanced Mathematics", "International Sciences", "World Literature", "Global Studies", "Modern Languages"],
      features: ["University Pathways", "Critical Thinking", "International Perspective", "Research Skills"]
    }
  };

  const specializations = [
    {
      name: "STEM Excellence",
      description: "Science, Technology, Engineering & Mathematics",
      icon: Code,
      color: "from-blue-600 to-purple-600",
      facilities: ["Robotics Lab", "AI Workshop", "3D Printing", "Research Center"]
    },
    {
      name: "Creative Arts",
      description: "Visual Arts, Music, Drama & Creative Writing",
      icon: Palette,
      color: "from-pink-500 to-rose-500",
      facilities: ["Art Studios", "Music Rooms", "Theater", "Digital Media Lab"]
    },
    {
      name: "Business & Commerce",
      description: "Economics, Business Studies & Entrepreneurship",
      icon: Calculator,
      color: "from-green-500 to-emerald-500",
      facilities: ["Mock Trading Floor", "Business Incubator", "Conference Rooms", "Analytics Lab"]
    },
    {
      name: "Humanities",
      description: "Literature, History, Philosophy & Social Sciences",
      icon: BookOpen,
      color: "from-amber-500 to-orange-500",
      facilities: ["Library", "Debate Hall", "Research Archives", "Cultural Center"]
    }
  ];

  const learningHubs = [
    {
      name: "Language Laboratory",
      description: "AI-powered language learning with immersive experiences",
      image: "./Learning/LearningImg1.jpeg",
      features: ["Speech Recognition", "Virtual Conversations", "Cultural Immersion", "Assessment Tools"]
    },
    {
      name: "Coding Studio",
      description: "State-of-the-art programming and software development center",
      image: "./Learning/LearningImg2.jpeg",
      features: ["Multiple Programming Languages", "Cloud Computing", "Project Collaboration", "Industry Mentorship"]
    },
    {
      name: "Robotics Arena",
      description: "Hands-on robotics and automation learning space",
      image: "./Learning/LearningImg3.jpeg",
      features: ["Robot Building", "AI Integration", "Competition Prep", "Innovation Challenges"]
    }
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
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className={`text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r ${currentTheme.primary} bg-clip-text text-transparent`}>
              Learning Tracks
            </h1>
            <p className={`text-xl ${currentTheme.textSecondary} max-w-3xl mx-auto`}>
              Personalized learning pathways designed to nurture every student's unique potential from foundation to mastery.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Multi-path Learning Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Educational Journey
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {learningPaths.map((path, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={() => setSelectedTrack(selectedTrack === index ? null : index)}
                className={`${currentTheme.card} rounded-2xl p-6 cursor-pointer relative overflow-hidden group`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${path.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${path.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <path.icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className={`text-sm font-semibold ${currentTheme.accent} mb-2`}>
                    {path.level}
                  </h3>
                  <h4 className={`text-xl font-bold ${currentTheme.text} mb-4`}>
                    {path.title}
                  </h4>
                  <p className={`${currentTheme.textSecondary} mb-6`}>
                    {path.description}
                  </p>
                  
                  <AnimatePresence>
                    {selectedTrack === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-2"
                      >
                        {path.features.map((feature, idx) => (
                          <div key={idx} className={`flex items-center gap-2 ${currentTheme.textSecondary}`}>
                            <ChevronRight className="h-4 w-4" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CBSE vs International Tracks */}
      <section className={`py-20 ${currentTheme.surface}`}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Choose Your Path
          </motion.h2>
          
          {/* Tab Navigation */}
          <div className="flex justify-center mb-12">
            <div className={`${currentTheme.card} rounded-full p-2 flex`}>
              {Object.keys(tracks).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                    activeTab === key
                      ? `bg-gradient-to-r ${currentTheme.primary} text-white`
                      : `${currentTheme.textSecondary} hover:${currentTheme.text}`
                  }`}
                >
                  {tracks[key].title}
                </button>
              ))}
            </div>
          </div>
          
          {/* Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              <div>
                <h3 className={`text-3xl font-bold ${currentTheme.text} mb-6`}>
                  {tracks[activeTab].title}
                </h3>
                <p className={`text-lg ${currentTheme.textSecondary} mb-8`}>
                  {tracks[activeTab].description}
                </p>
                
                <div className="space-y-6">
                  <div>
                    <h4 className={`text-lg font-semibold ${currentTheme.text} mb-4`}>Core Subjects</h4>
                    <div className="flex flex-wrap gap-2">
                      {tracks[activeTab].subjects.map((subject, index) => (
                        <span
                          key={index}
                          className={`px-4 py-2 rounded-full ${currentTheme.card} ${currentTheme.textSecondary} text-sm`}
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className={`text-lg font-semibold ${currentTheme.text} mb-4`}>Key Features</h4>
                    <div className="space-y-2">
                      {tracks[activeTab].features.map((feature, index) => (
                        <div key={index} className={`flex items-center gap-2 ${currentTheme.textSecondary}`}>
                          <ChevronRight className="h-4 w-4" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className={`${currentTheme.card} rounded-2xl p-8`}>
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center mb-6">
                  <Play className="h-16 w-16 text-gray-400" />
                </div>
                <h4 className={`text-xl font-bold ${currentTheme.text} mb-4`}>
                  Curriculum Overview Video
                </h4>
                <p className={`${currentTheme.textSecondary} mb-6`}>
                  Watch a detailed walkthrough of our {tracks[activeTab].title.toLowerCase()} curriculum structure and methodology.
                </p>
                <button className={`w-full py-3 rounded-lg bg-gradient-to-r ${currentTheme.primary} text-white font-semibold hover:shadow-lg transition-all duration-300`}>
                  Watch Now
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Specialization Carousel */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Specialization Areas
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specializations.map((spec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, rotateY: 5 }}
                className={`${currentTheme.card} rounded-2xl p-6 relative overflow-hidden group cursor-pointer`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${spec.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${spec.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <spec.icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className={`text-xl font-bold ${currentTheme.text} mb-4`}>
                    {spec.name}
                  </h3>
                  <p className={`${currentTheme.textSecondary} mb-6`}>
                    {spec.description}
                  </p>
                  
                  <div className="space-y-2">
                    {spec.facilities.map((facility, idx) => (
                      <div key={idx} className={`flex items-center gap-2 ${currentTheme.textSecondary} text-sm`}>
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${spec.color}`}></div>
                        <span>{facility}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Hubs */}
      <section className={`py-20 ${currentTheme.surface}`}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            State-of-the-Art Learning Hubs
          </motion.h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {learningHubs.map((hub, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`${currentTheme.card} rounded-2xl overflow-hidden group hover:shadow-2xl transition-all duration-300`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={hub.image}
                    alt={hub.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="p-6">
                  <h3 className={`text-xl font-bold ${currentTheme.text} mb-4`}>
                    {hub.name}
                  </h3>
                  <p className={`${currentTheme.textSecondary} mb-6`}>
                    {hub.description}
                  </p>
                  
                  <div className="space-y-2">
                    {hub.features.map((feature, idx) => (
                      <div key={idx} className={`flex items-center gap-2 ${currentTheme.textSecondary} text-sm`}>
                        <ChevronRight className="h-4 w-4" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Parent Curriculum Walkthrough */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className={`${currentTheme.card} rounded-2xl p-8 lg:p-12 text-center`}
          >
            <h2 className={`text-4xl font-bold ${currentTheme.text} mb-6`}>
              Parent Curriculum Walkthrough
            </h2>
            <p className={`text-lg ${currentTheme.textSecondary} mb-8 max-w-3xl mx-auto`}>
              Get an in-depth understanding of our curriculum structure, assessment methods, and how we ensure your child's holistic development.
            </p>
            
            <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center mb-8 ">
              <div className="flex items-center gap-4 ">
                <div className={`p-4 rounded-full bg-gradient-to-r ${currentTheme.primary}`}>
                  <Play className="h-8 w-8  text-white" />
                </div>
                <span className={`text-xl text-black font-semibold ${currentTheme.text}`}>
                  45-minute comprehensive session
                </span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className={`px-8 py-4 rounded-full bg-gradient-to-r ${currentTheme.primary} text-white font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300`}>
                Watch Full Session
              </button>
              <button className={`px-8 py-4 rounded-full ${currentTheme.card} ${currentTheme.text} font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 border-2 ${currentTheme.border}`}>
                Schedule Live Session
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default LearningTracks;