import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Globe, Users, MapPin, Award, ChevronRight, Play } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Home = () => {
  const { currentTheme } = useTheme();
  const [currentStat, setCurrentStat] = useState(0);
  const [principalMessage, setPrincipalMessage] = useState("");

  const stats = [
    { label: "10+ Countries", value: "10+", icon: Globe },
    { label: "3 Campuses", value: "3", icon: MapPin },
    { label: "5000+ Alumni", value: "5000+", icon: Users },
    { label: "Excellence Awards", value: "25+", icon: Award },
  ];

  const whyEverrise = [
    {
      title: "Global Curriculum",
      description: "CBSE with international perspectives",
      icon: Globe,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Smart Technology",
      description: "AI-powered learning experiences",
      icon: Play,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "World-Class Faculty",
      description: "Educators from top universities",
      icon: Users,
      color: "from-green-500 to-teal-500",
    },
    {
      title: "Innovation Focus",
      description: "Coding, robotics, and research",
      icon: Award,
      color: "from-orange-500 to-red-500",
    },
  ];

  const trustBadges = [
    { name: "UNESCO", img: "./Home/HomeImg1.webp" },
    { name: "Microsoft", img: "./Home/HomeImg2.jpg" },
    { name: "Google", img: "./Home/HomeImg3.jpeg" },
    { name: "Cambridge", img: "./Home/HomeImg4.jpeg" },
    { name: "Stanford", img: "./Home/HomeImg5.avif" },
    { name: "Harvard", img: "./Home/HomeImg6.jpeg" },
  ];

  const principalMessages = [
    "Welcome to a new era of education where innovation meets tradition.",
    "Today we're celebrating our students' achievements in robotics competition.",
    "Our new STEM lab is now open with cutting-edge equipment.",
    "Join us for the upcoming Global Education Summit next month.",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const messageInterval = setInterval(() => {
      const randomMessage =
        principalMessages[Math.floor(Math.random() * principalMessages.length)];
      setPrincipalMessage(randomMessage);
    }, 5000);
    return () => clearInterval(messageInterval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-16"
    >
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${currentTheme.primary} opacity-10`}
        ></div>

        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          <div
            className={`w-96 h-96 rounded-full bg-gradient-to-r ${currentTheme.secondary} opacity-20 blur-3xl`}
          ></div>
        </motion.div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className={`text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r ${currentTheme.primary} bg-clip-text text-transparent`}
          >
            Future Starts Here
          </motion.h1>

          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`text-xl md:text-2xl ${currentTheme.textSecondary} mb-8`}
          >
            OB365 School School - Where Innovation Meets Education
          </motion.p>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              className={`px-8 py-4 rounded-full bg-gradient-to-r ${currentTheme.primary} text-white font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300`}
            >
              Explore Campus
            </button>
            <button
              className={`px-8 py-4 rounded-full ${currentTheme.card} ${currentTheme.text} font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-2`}
            >
              <Play className="h-5 w-5" />
              Watch Video
            </button>
          </motion.div>
        </div>
      </section>

      {/* Stats Carousel */}
      <section className={`py-16 ${currentTheme.surface}`}>
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            key={currentStat}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="text-center"
          >
            <div className="flex justify-center mb-8">
              <div
                className={`p-8 rounded-full bg-gradient-to-r ${currentTheme.primary}`}
              >
                {React.createElement(stats[currentStat].icon, {
                  className: "h-16 w-16 text-white",
                })}
              </div>
            </div>
            <h3 className={`text-5xl font-bold ${currentTheme.text} mb-4`}>
              {stats[currentStat].value}
            </h3>
            <p className={`text-xl ${currentTheme.textSecondary}`}>
              {stats[currentStat].label}
            </p>
          </motion.div>

          <div className="flex justify-center mt-8 space-x-2">
            {stats.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentStat
                    ? `bg-gradient-to-r ${currentTheme.primary}`
                    : `${currentTheme.border} bg-gray-300`
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Everrise */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r ${currentTheme.primary} bg-clip-text text-transparent`}
          >
            Why Choose Everrise?
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyEverrise.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, rotateY: 5 }}
                className={`${currentTheme.card} rounded-2xl p-8 text-center group cursor-pointer`}
              >
                <div
                  className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                >
                  <item.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className={`text-xl font-bold ${currentTheme.text} mb-4`}>
                  {item.title}
                </h3>
                <p className={`${currentTheme.textSecondary}`}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className={`py-16 ${currentTheme.surface}`}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className={`${currentTheme.card} rounded-2xl p-8`}
          >
            <h3
              className={`text-2xl font-bold ${currentTheme.text} mb-6 flex items-center justify-center gap-2`}
            >
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              Principal's Live Updates
            </h3>
            <motion.p
              key={principalMessage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`text-lg ${currentTheme.textSecondary} italic`}
            >
              "{principalMessage || principalMessages[0]}"
            </motion.p>
            <p className={`${currentTheme.accent} font-semibold mt-4`}>
              - Dr. Sarah Johnson, Principal
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-3xl font-bold text-center mb-12 ${currentTheme.text}`}
          >
            Trusted by Global Education Leaders
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {trustBadges.map((badge, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.1, rotateY: 10 }}
                className={`${currentTheme.card} rounded-xl p-6 flex flex-col items-center justify-center h-24 cursor-pointer`}
              >
                <img
                  src={badge.img}
                  alt={badge.name}
                  className="h-8 mb-2 object-contain"
                />
                <span className={`text-sm font-semibold ${currentTheme.text}`}>
                  {badge.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className={`py-20 bg-gradient-to-r ${currentTheme.primary}`}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-8"
          >
            Ready to Shape the Future?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/90 mb-12"
          >
            Join thousands of students who are already building tomorrow
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all duration-300 flex items-center gap-2 mx-auto"
          >
            Start Your Journey
            <ChevronRight className="h-5 w-5" />
          </motion.button>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
