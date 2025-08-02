import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Calendar, Users, Heart, Play, MapPin, Star, Camera } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const CampusLife = () => {
  const { currentTheme } = useTheme();
  const [currentUpdate, setCurrentUpdate] = useState(0);
  const [selectedLeader, setSelectedLeader] = useState(0);

  const liveUpdates = [
    { type: 'sports', message: 'Basketball team wins inter-school championship! 🏆', time: '2 hours ago' },
    { type: 'event', message: 'Annual Science Fair registration now open', time: '4 hours ago' },
    { type: 'club', message: 'Robotics Club showcases AI project at tech expo', time: '6 hours ago' },
    { type: 'achievement', message: 'Student council organizes successful charity drive', time: '8 hours ago' },
    { type: 'cultural', message: 'International Food Festival this weekend!', time: '12 hours ago' }
  ];

  const studentLeaders = [
    {
      name: 'Arjun Patel',
      role: 'Head Boy',
      grade: '12th Grade',
      achievements: ['Student Council President', 'Debate Team Captain', 'Model UN Secretary General'],
      image: './CampusLife/CampusLifeImg1.jpeg',
      quote: 'Leadership is about empowering others to achieve their best'
    },
    {
      name: 'Priya Sharma',
      role: 'Head Girl',
      grade: '12th Grade',
      achievements: ['Environmental Club Founder', 'Academic Excellence Award', 'Community Service Leader'],
      image: './CampusLife/CampusLifeImg2.jpeg',
      quote: 'Change begins with small steps and big dreams'
    },
    {
      name: 'Aarav Singh',
      role: 'Sports Captain',
      grade: '11th Grade',
      achievements: ['State-level Swimming Champion', 'Athletics Team Leader', 'Fitness Ambassador'],
      image: './CampusLife/CampusLifeImg3.jpeg',
      quote: 'Excellence in sports builds character for life'
    }
  ];

  const campusTourSpots = [
    {
      name: 'Innovation Lab',
      description: '3D printing, robotics, and AI research facility',
      image: './CampusLife/CampusLifeImg4.jpeg',
      features: ['3D Printers', 'Robotics Kits', 'AI Workstations', 'VR Setup']
    },
    {
      name: 'Sports Complex',
      description: 'World-class facilities for all sports activities',
      image: './CampusLife/CampusLifeImg5.jpeg',
      features: ['Olympic Pool', 'Indoor Courts', 'Athletic Track', 'Fitness Center']
    },
    {
      name: 'Digital Library',
      description: 'Modern learning space with digital resources',
      image: './CampusLife/CampusLifeImg6.jpeg',
      features: ['50,000+ Books', 'Digital Archives', 'Study Pods', 'Maker Space']
    },
    {
      name: 'Arts Center',
      description: 'Creative spaces for music, dance, and visual arts',
      image: './CampusLife/CampusLifeImg7.jpeg',
      features: ['Recording Studio', 'Art Galleries', 'Dance Studios', 'Theater']
    }
  ];

  const wellnessPrograms = [
    {
      title: 'Mental Health Support',
      description: 'Counseling services and wellness programs',
      icon: Heart,
      color: 'from-pink-500 to-rose-500',
      services: ['Individual Counseling', 'Group Therapy', 'Mindfulness Sessions', 'Peer Support']
    },
    {
      title: 'Sports & Fitness',
      description: 'Comprehensive physical education and sports',
      icon: Trophy,
      color: 'from-blue-500 to-cyan-500',
      services: ['Team Sports', 'Individual Training', 'Yoga Classes', 'Nutrition Guidance']
    },
    {
      title: 'Nutritional Wellness',
      description: 'Balanced meals and healthy eating habits',
      icon: Star,
      color: 'from-green-500 to-emerald-500',
      services: ['Organic Meals', 'Diet Planning', 'Nutrition Education', 'Special Diets']
    }
  ];

  const dormLife = [
    {
      title: 'Modern Accommodations',
      description: 'Comfortable and safe living spaces for boarding students',
      features: ['Air-conditioned rooms', 'Wi-Fi connectivity', 'Study areas', 'Recreation rooms']
    },
    {
      title: 'House System',
      description: 'Four houses fostering healthy competition and camaraderie',
      features: ['Inter-house competitions', 'House mentors', 'Leadership opportunities', 'Team building']
    },
    {
      title: 'Student Support',
      description: '24/7 care with resident wardens and support staff',
      features: ['Medical facility', 'Laundry services', 'Meal plans', 'Security systems']
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentUpdate((prev) => (prev + 1) % liveUpdates.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const leaderInterval = setInterval(() => {
      setSelectedLeader((prev) => (prev + 1) % studentLeaders.length);
    }, 6000);
    return () => clearInterval(leaderInterval);
  }, []);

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
              Campus Life
            </h1>
            <p className={`text-xl ${currentTheme.textSecondary} max-w-3xl mx-auto`}>
              Experience a vibrant community where learning extends beyond classrooms through sports, arts, leadership, and lifelong friendships.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Live Updates Ticker */}
      <section className={`py-8 ${currentTheme.surface}`}>
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            key={currentUpdate}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="flex items-center justify-center gap-4"
          >
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className={`text-sm font-medium ${currentTheme.accent}`}>LIVE UPDATE</span>
            <span className={`${currentTheme.textSecondary}`}>•</span>
            <span className={`${currentTheme.text}`}>{liveUpdates[currentUpdate].message}</span>
            <span className={`text-sm ${currentTheme.textSecondary}`}>
              {liveUpdates[currentUpdate].time}
            </span>
          </motion.div>
        </div>
      </section>

      {/* Student Leadership */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Student Leadership
          </motion.h2>
          
          <motion.div
            key={selectedLeader}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className={`${currentTheme.card} rounded-2xl p-8 max-w-4xl mx-auto`}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="relative">
                <img
                  src={studentLeaders[selectedLeader].image}
                  alt={studentLeaders[selectedLeader].name}
                  className="w-full h-80 object-cover rounded-xl"
                />
                <div className={`absolute bottom-4 left-4 bg-gradient-to-r ${currentTheme.primary} px-4 py-2 rounded-full`}>
                  <span className="text-white font-semibold">
                    {studentLeaders[selectedLeader].role}
                  </span>
                </div>
              </div>
              
              <div>
                <h3 className={`text-3xl font-bold ${currentTheme.text} mb-2`}>
                  {studentLeaders[selectedLeader].name}
                </h3>
                <p className={`${currentTheme.accent} font-semibold mb-6`}>
                  {studentLeaders[selectedLeader].grade}
                </p>
                
                <blockquote className={`text-lg italic ${currentTheme.textSecondary} mb-6`}>
                  "{studentLeaders[selectedLeader].quote}"
                </blockquote>
                
                <div>
                  <h4 className={`font-semibold ${currentTheme.text} mb-4`}>Key Achievements</h4>
                  <div className="space-y-2">
                    {studentLeaders[selectedLeader].achievements.map((achievement, index) => (
                      <div key={index} className={`flex items-center gap-2 ${currentTheme.textSecondary}`}>
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Leadership Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {studentLeaders.map((_, index) => (
              <button
                key={index}
                onClick={() => setSelectedLeader(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === selectedLeader 
                    ? `bg-gradient-to-r ${currentTheme.primary}` 
                    : `${currentTheme.border} bg-gray-300`
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 360° Virtual Campus Tour */}
      <section className={`py-20 ${currentTheme.surface}`}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Virtual Campus Tour
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {campusTourSpots.map((spot, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className={`${currentTheme.card} rounded-2xl overflow-hidden group cursor-pointer relative`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={spot.image}
                    alt={spot.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4">
                    <div className={`p-2 rounded-full bg-gradient-to-r ${currentTheme.primary} text-white`}>
                      <Camera className="h-4 w-4" />
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className={`text-xl font-bold ${currentTheme.text} mb-3`}>
                    {spot.name}
                  </h3>
                  <p className={`${currentTheme.textSecondary} mb-4`}>
                    {spot.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {spot.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className={`px-3 py-1 rounded-full text-xs ${currentTheme.surface} ${currentTheme.textSecondary}`}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-12"
          >
            <button className={`px-8 py-4 rounded-full bg-gradient-to-r ${currentTheme.primary} text-white font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-2 mx-auto`}>
              <MapPin className="h-5 w-5" />
              Start Full Virtual Tour
            </button>
          </motion.div>
        </div>
      </section>

      {/* Wellness Zone */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Wellness & Well-being
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {wellnessPrograms.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`${currentTheme.card} rounded-2xl p-8 text-center relative overflow-hidden group`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${program.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${program.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <program.icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className={`text-xl font-bold ${currentTheme.text} mb-4`}>
                    {program.title}
                  </h3>
                  <p className={`${currentTheme.textSecondary} mb-6`}>
                    {program.description}
                  </p>
                  
                  <div className="space-y-2">
                    {program.services.map((service, idx) => (
                      <div key={idx} className={`flex items-center justify-center gap-2 ${currentTheme.textSecondary} text-sm`}>
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${program.color}`}></div>
                        <span>{service}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dorm Life Section */}
      <section className={`py-20 ${currentTheme.surface}`}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Boarding Life Experience
          </motion.h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {dormLife.map((aspect, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`${currentTheme.card} rounded-2xl p-8`}
              >
                <h3 className={`text-2xl font-bold ${currentTheme.text} mb-4`}>
                  {aspect.title}
                </h3>
                <p className={`${currentTheme.textSecondary} mb-6`}>
                  {aspect.description}
                </p>
                
                <div className="space-y-3">
                  {aspect.features.map((feature, idx) => (
                    <div key={idx} className={`flex items-center gap-3 ${currentTheme.textSecondary}`}>
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${currentTheme.primary}`}></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Stories Scroll */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Student Stories
          </motion.h2>
          
          <div className="overflow-x-auto">
            <div className="flex space-x-8 pb-8">
              {[
                {
                  name: 'Aditi Kulkarni',
                  grade: '10th Grade',
                  story: 'The robotics club helped me discover my passion for engineering',
                  achievement: 'National Robotics Championship Winner',
                  image: './CampusLife/CampusLifeImg8.jpeg'
                },
                {
                  name: 'Ravi Gupta',
                  grade: '11th Grade',
                  story: 'Being part of the student council taught me leadership and responsibility',
                  achievement: 'Community Service Excellence Award',
                  image: './CampusLife/CampusLifeImg9.jpeg'
                },
                {
                  name: 'Meera Joshi',
                  grade: '12th Grade',
                  story: 'The arts program allowed me to express creativity while excelling academically',
                  achievement: 'State-level Art Competition Gold Medal',
                  image: './CampusLife/CampusLifeImg10.jpeg'
                }
              ].map((student, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`min-w-80 ${currentTheme.card} rounded-2xl p-6 relative overflow-hidden`}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <img
                      src={student.image}
                      alt={student.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h3 className={`font-bold ${currentTheme.text}`}>
                        {student.name}
                      </h3>
                      <p className={`text-sm ${currentTheme.accent}`}>
                        {student.grade}
                      </p>
                    </div>
                  </div>
                  
                  <blockquote className={`text-lg italic ${currentTheme.textSecondary} mb-4`}>
                    "{student.story}"
                  </blockquote>
                  
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${currentTheme.surface} ${currentTheme.textSecondary} text-sm`}>
                    <Trophy className="h-4 w-4" />
                    {student.achievement}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-20 bg-gradient-to-r ${currentTheme.primary}`}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Be Part of Our Community
            </h2>
            <p className="text-xl text-white/90 mb-12">
              Experience campus life beyond academics - where friendships are formed and leaders are born
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Play className="h-5 w-5" />
                Virtual Campus Tour
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-gray-900 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Calendar className="h-5 w-5" />
                Schedule Visit
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default CampusLife;