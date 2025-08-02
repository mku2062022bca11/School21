import React from "react";
import { motion } from "framer-motion";
import { Target, Eye, Heart, Globe, Users, Award } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const WhoWeAre = () => {
  const { currentTheme } = useTheme();

  const principles = [
    {
      title: "Innovation",
      description: "Embracing cutting-edge technology and teaching methods",
      icon: Target,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Excellence",
      description: "Maintaining highest standards in education and character",
      icon: Award,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Global Perspective",
      description: "Preparing students for an interconnected world",
      icon: Globe,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Inclusivity",
      description: "Creating an environment where every student thrives",
      icon: Heart,
      color: "from-red-500 to-orange-500",
    },
  ];

  const leadership = [
    {
      name: "Dr. Sarah Johnson",
      role: "Principal",
      expertise: "Educational Leadership, Curriculum Development",
      image: " ./Whoweare/WhoweareImg1.jpeg",
    },
    {
      name: "Prof. Michael Chen",
      role: "Academic Dean",
      expertise: "STEM Education, Research Methodology",
      image: "./Whoweare/WhoweareImg2.jpeg",
    },
    {
      name: "Dr. Priya Sharma",
      role: "Director of Innovation",
      expertise: "Educational Technology, Digital Learning",
      image:
        "./Whoweare/WhoweareImg3.jpeg",
    },
  ];

  const impactStats = [
    { label: "Global Reach", value: "15 Countries", percentage: 85 },
    {
      label: "Student Success",
      value: "98% University Acceptance",
      percentage: 98,
    },
    { label: "Faculty Excellence", value: "PhD Qualified", percentage: 75 },
    { label: "Innovation Projects", value: "500+ Annually", percentage: 90 },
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
        <div
          className={`absolute inset-0 bg-gradient-to-br ${currentTheme.primary} opacity-10`}
        ></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1
              className={`text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r ${currentTheme.primary} bg-clip-text text-transparent`}
            >
              Who We Are
            </h1>
            <p
              className={`text-xl ${currentTheme.textSecondary} max-w-3xl mx-auto`}
            >
              A pioneering educational institution committed to shaping global
              leaders through innovative learning experiences and character
              development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Founding Principles - Horizontal Scroll */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Our Founding Principles
          </motion.h2>

          <div className="flex overflow-x-auto space-x-8 pb-8">
            {principles.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`min-w-80 ${currentTheme.card} rounded-2xl p-8 relative overflow-hidden group`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${principle.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}
                ></div>
                <div className="relative z-10">
                  <div
                    className={`w-16 h-16 rounded-full bg-gradient-to-r ${principle.color} flex items-center justify-center mb-6`}
                  >
                    <principle.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3
                    className={`text-2xl font-bold ${currentTheme.text} mb-4`}
                  >
                    {principle.title}
                  </h3>
                  <p className={`${currentTheme.textSecondary}`}>
                    {principle.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className={`py-20 ${currentTheme.surface}`}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Leadership Excellence
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((leader, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10, rotateY: 5 }}
                className={`${currentTheme.card} rounded-2xl overflow-hidden group cursor-pointer`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  ></div>
                </div>
                <div className="p-6">
                  <h3 className={`text-xl font-bold ${currentTheme.text} mb-2`}>
                    {leader.name}
                  </h3>
                  <p className={`${currentTheme.accent} font-semibold mb-3`}>
                    {leader.role}
                  </p>
                  <p className={`${currentTheme.textSecondary} text-sm`}>
                    {leader.expertise}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className={`${currentTheme.card} rounded-2xl p-8 relative overflow-hidden group`}
            >
              <div
                className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${currentTheme.primary}`}
              ></div>
              <Target className={`h-12 w-12 ${currentTheme.accent} mb-6`} />
              <h3 className={`text-3xl font-bold ${currentTheme.text} mb-6`}>
                Our Mission
              </h3>
              <p
                className={`${currentTheme.textSecondary} text-lg leading-relaxed`}
              >
                To provide world-class education that nurtures intellectual
                curiosity, creativity, and character while preparing students to
                become compassionate global citizens and innovative leaders of
                tomorrow.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className={`${currentTheme.card} rounded-2xl p-8 relative overflow-hidden group`}
            >
              <div
                className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${currentTheme.secondary}`}
              ></div>
              <Eye className={`h-12 w-12 ${currentTheme.accent} mb-6`} />
              <h3 className={`text-3xl font-bold ${currentTheme.text} mb-6`}>
                Our Vision
              </h3>
              <p
                className={`${currentTheme.textSecondary} text-lg leading-relaxed`}
              >
                To be the world's most innovative and inclusive educational
                institution, recognized for excellence in holistic development
                and for creating positive change in communities across the
                globe.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Global Impact Chart */}
      <section className={`py-20 ${currentTheme.surface}`}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Global Impact
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`${currentTheme.card} rounded-2xl p-6 text-center relative overflow-hidden`}
              >
                <div className="relative z-10">
                  <div
                    className={`w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r ${currentTheme.primary} flex items-center justify-center`}
                  >
                    <span className="text-2xl font-bold text-white">
                      {stat.percentage}%
                    </span>
                  </div>
                  <h3
                    className={`text-lg font-semibold ${currentTheme.text} mb-2`}
                  >
                    {stat.label}
                  </h3>
                  <p className={`${currentTheme.accent} font-bold`}>
                    {stat.value}
                  </p>
                </div>

                {/* Animated background */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 1, delay: index * 0.2 }}
                  className={`absolute inset-0 bg-gradient-to-br ${currentTheme.primary} opacity-5`}
                ></motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* School Journey Timeline */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Our Journey
          </motion.h2>

          <div className="relative">
            <div
              className={`absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b ${currentTheme.primary}`}
            ></div>

            {[
              {
                year: "2010",
                title: "Foundation",
                description:
                  "OB365 School School was established with a vision to revolutionize education",
              },
              {
                year: "2015",
                title: "Expansion",
                description:
                  "Opened our second campus and introduced advanced STEM programs",
              },
              {
                year: "2018",
                title: "Innovation Hub",
                description:
                  "Launched our Innovation & Technology Center with AI integration",
              },
              {
                year: "2020",
                title: "Digital Transformation",
                description:
                  "Successfully transitioned to hybrid learning during global challenges",
              },
              {
                year: "2024",
                title: "Global Recognition",
                description:
                  "Recognized as one of the world's top innovative schools",
              },
            ].map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "justify-start" : "justify-end"
                } mb-12`}
              >
                <div
                  className={`${currentTheme.card} rounded-xl p-6 max-w-md ${
                    index % 2 === 0 ? "mr-8" : "ml-8"
                  }`}
                >
                  <div
                    className={`text-2xl font-bold ${currentTheme.accent} mb-2`}
                  >
                    {milestone.year}
                  </div>
                  <h3
                    className={`text-xl font-semibold ${currentTheme.text} mb-2`}
                  >
                    {milestone.title}
                  </h3>
                  <p className={`${currentTheme.textSecondary}`}>
                    {milestone.description}
                  </p>
                </div>

                <div
                  className={`absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r ${currentTheme.primary}`}
                ></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default WhoWeAre;
