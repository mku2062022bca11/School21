import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Shield, Users, Calendar, AlertTriangle, CheckCircle, BookOpen, Shirt } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Guidelines = () => {
  const { currentTheme } = useTheme();
  const [selectedPolicy, setSelectedPolicy] = useState('conduct');
  const [selectedUniform, setSelectedUniform] = useState('boys');

  const policies = {
    conduct: {
      title: 'Code of Conduct',
      icon: Shield,
      summary: 'Guidelines for maintaining a respectful, safe, and conducive learning environment',
      sections: [
        {
          title: 'Respect and Courtesy',
          points: [
            'Treat all members of the school community with respect and dignity',
            'Use appropriate language and maintain courteous behavior',
            'Respect diverse backgrounds, cultures, and perspectives',
            'Practice active listening and constructive communication'
          ]
        },
        {
          title: 'Academic Integrity',
          points: [
            'Complete all assignments independently unless collaboration is specified',
            'Cite sources appropriately and avoid plagiarism',
            'Respect intellectual property and copyright laws',
            'Report academic dishonesty when observed'
          ]
        },
        {
          title: 'Campus Safety',
          points: [
            'Follow all safety protocols and emergency procedures',
            'Report unsafe conditions or incidents immediately',
            'Respect campus property and resources',
            'Maintain cleanliness and organization in shared spaces'
          ]
        }
      ]
    },
    assessment: {
      title: 'Assessment Policy',
      icon: BookOpen,
      summary: 'Comprehensive evaluation methods ensuring fair and holistic student assessment',
      sections: [
        {
          title: 'Continuous Assessment',
          points: [
            'Multiple assessment methods including projects, presentations, and tests',
            'Regular feedback and progress monitoring',
            'Opportunity for improvement and resubmission',
            'Recognition of different learning styles and abilities'
          ]
        },
        {
          title: 'Grading System',
          points: [
            'Transparent rubrics for all assignments and projects',
            'Grade distribution across formative and summative assessments',
            'Parent-teacher conferences for progress discussion',
            'Grade appeals process available for concerns'
          ]
        },
        {
          title: 'Special Accommodations',
          points: [
            'Extended time for students with documented needs',
            'Alternative assessment formats when appropriate',
            'Technology assistance for students with disabilities',
            'Regular review of accommodation effectiveness'
          ]
        }
      ]
    },
    leave: {
      title: 'Leave Policy',
      icon: Calendar,
      summary: 'Procedures for requesting and managing student absences and leave applications',
      sections: [
        {
          title: 'Planned Leave',
          points: [
            'Submit leave application at least 48 hours in advance',
            'Provide valid reason and supporting documentation',
            'Coordinate with teachers for missed assignments',
            'Complete makeup work within specified timeframe'
          ]
        },
        {
          title: 'Emergency Leave',
          points: [
            'Immediate notification to school office and class teacher',
            'Submit documentation within 24 hours of return',
            'Medical certificate required for health-related absences',
            'Parent/guardian confirmation mandatory'
          ]
        },
        {
          title: 'Extended Absence',
          points: [
            'Prior approval required for absences exceeding 5 days',
            'Academic support plan developed with teachers',
            'Regular check-ins during extended absence period',
            'Re-integration support upon return'
          ]
        }
      ]
    }
  };

  const uniformGuide = {
    boys: {
      title: 'Boys Uniform',
      grades: {
        'Grades 1-5': {
          items: [
            'Navy blue shirt with school logo',
            'Grey trousers with belt',
            'Black leather shoes with white socks',
            'School blazer (winter)',
            'School tie (formal occasions)'
          ]
        },
        'Grades 6-8': {
          items: [
            'Light blue shirt with school crest',
            'Navy blue trousers with belt',
            'Black leather shoes with navy socks',
            'School blazer with house badge',
            'School tie (daily wear)'
          ]
        },
        'Grades 9-12': {
          items: [
            'White shirt with school monogram',
            'Dark grey trousers with leather belt',
            'Black formal shoes with dark socks',
            'School blazer (mandatory)',
            'House tie and prefect badge (if applicable)'
          ]
        }
      }
    },
    girls: {
      title: 'Girls Uniform',
      grades: {
        'Grades 1-5': {
          items: [
            'Navy blue tunic with school emblem',
            'White cotton shirt',
            'Navy blue tights or white socks',
            'Black school shoes',
            'School cardigan (winter)'
          ]
        },
        'Grades 6-8': {
          items: [
            'Checkered pinafore with white shirt',
            'Navy blue tights or knee-high socks',
            'Black leather shoes',
            'School blazer with house badge',
            'School scarf (winter)'
          ]
        },
        'Grades 9-12': {
          items: [
            'Navy blue skirt with white shirt',
            'School blazer (mandatory)',
            'Navy tights or long socks',
            'Black formal shoes',
            'House badge and prefect insignia (if applicable)'
          ]
        }
      }
    }
  };

  const safetyMeasures = [
    {
      title: 'Anti-Bullying Policy',
      description: 'Zero tolerance for bullying with immediate intervention and support',
      icon: Shield,
      measures: ['Anonymous reporting system', '24/7 counselor availability', 'Peer mediation program', 'Regular awareness sessions']
    },
    {
      title: 'Digital Safety',
      description: 'Comprehensive internet safety and digital citizenship program',
      icon: AlertTriangle,
      measures: ['Filtered internet access', 'Cyberbullying prevention', 'Digital footprint education', 'Parent workshops']
    },
    {
      title: 'Campus Security',
      description: 'Multi-layered security system ensuring student and staff safety',
      icon: CheckCircle,
      measures: ['CCTV monitoring', 'Visitor management system', 'Emergency response protocols', 'Regular safety drills']
    }
  ];

  const parentGuidelines = [
    {
      category: 'Communication',
      items: [
        'Check school app daily for updates and announcements',
        'Attend parent-teacher conferences and school events',
        'Respond promptly to school communications',
        'Use official channels for queries and concerns'
      ]
    },
    {
      category: 'Academic Support',
      items: [
        'Create conducive study environment at home',
        'Monitor and support homework completion',
        'Encourage reading and extracurricular activities',
        'Communicate with teachers about learning challenges'
      ]
    },
    {
      category: 'Health & Wellness',
      items: [
        'Ensure adequate sleep and nutrition',
        'Report health issues and medical conditions',
        'Support mental health and emotional well-being',
        'Encourage physical activity and outdoor play'
      ]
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
              Guidelines
            </h1>
            <p className={`text-xl ${currentTheme.textSecondary} max-w-3xl mx-auto`}>
              Clear policies and guidelines ensuring a safe, inclusive, and productive learning environment for all members of our community.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Policy Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            School Policies
          </motion.h2>
          
          {/* Policy Navigation */}
          <div className="flex justify-center mb-12">
            <div className={`${currentTheme.card} rounded-full p-2 flex gap-2`}>
              {Object.keys(policies).map((key) => {
                const Icon = policies[key].icon;
                return (
                  <button
                    key={key}
                    onClick={() => setSelectedPolicy(key)}
                    className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 ${
                      selectedPolicy === key
                        ? `bg-gradient-to-r ${currentTheme.primary} text-white`
                        : `${currentTheme.textSecondary} hover:${currentTheme.text}`
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {policies[key].title}
                  </button>
                );
              })}
            </div>
          </div>
          
          {/* Policy Content */}
          <motion.div
            key={selectedPolicy}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`${currentTheme.card} rounded-2xl p-8`}
          >
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-full bg-gradient-to-r ${currentTheme.primary}`}>
                  {(() => {
                    const Icon = policies[selectedPolicy].icon;
                    return <Icon className="h-6 w-6 text-white" />;
                  })()}
                </div>
                <div>
                  <h3 className={`text-2xl font-bold ${currentTheme.text}`}>
                    {policies[selectedPolicy].title}
                  </h3>
                  <p className={`${currentTheme.textSecondary}`}>
                    {policies[selectedPolicy].summary}
                  </p>
                </div>
              </div>
            
            <div className="space-y-6">
              {policies[selectedPolicy].sections.map((section, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`${currentTheme.surface} rounded-xl p-6`}
                  onMouseEnter={(e) => {
                    const tooltip = document.createElement('div');
                    tooltip.className = `absolute z-50 px-3 py-2 text-sm ${currentTheme.card} ${currentTheme.text} rounded-lg shadow-lg pointer-events-none`;
                    tooltip.textContent = `Quick summary: ${section.points[0]}`;
                    tooltip.style.top = `${e.clientY - 50}px`;
                    tooltip.style.left = `${e.clientX + 10}px`;
                    document.body.appendChild(tooltip);
                    
                    setTimeout(() => {
                      if (document.body.contains(tooltip)) {
                        document.body.removeChild(tooltip);
                      }
                    }, 2000);
                  }}
                >
                  <h4 className={`text-lg font-semibold ${currentTheme.text} mb-4`}>
                    {section.title}
                  </h4>
                  <ul className="space-y-2">
                    {section.points.map((point, idx) => (
                      <li key={idx} className={`flex items-start gap-3 ${currentTheme.textSecondary}`}>
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Uniform Guide */}
      <section className={`py-20 ${currentTheme.surface}`}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Uniform Guidelines
          </motion.h2>
          
          {/* Uniform Navigation */}
          <div className="flex justify-center mb-12">
            <div className={`${currentTheme.card} rounded-full p-2 flex gap-2`}>
              {Object.keys(uniformGuide).map((key) => (
                <button
                  key={key}
                  onClick={() => setSelectedUniform(key)}
                  className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 ${
                    selectedUniform === key
                      ? `bg-gradient-to-r ${currentTheme.primary} text-white`
                      : `${currentTheme.textSecondary} hover:${currentTheme.text}`
                  }`}
                >
                  <Shirt className="h-4 w-4" />
                  {uniformGuide[key].title}
                </button>
              ))}
            </div>
          </div>
          
          {/* Uniform Details */}
          <motion.div
            key={selectedUniform}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {Object.entries(uniformGuide[selectedUniform].grades).map(([grade, details], index) => (
              <motion.div
                key={grade}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`${currentTheme.card} rounded-2xl p-6`}
              >
                <h3 className={`text-xl font-bold ${currentTheme.text} mb-6 text-center`}>
                  {grade}
                </h3>
                
                <div className="space-y-3">
                  {details.items.map((item, idx) => (
                    <div key={idx} className={`flex items-start gap-3 ${currentTheme.textSecondary}`}>
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${currentTheme.primary} mt-2 flex-shrink-0`}></div>
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-xs text-blue-800">
                    <strong>Note:</strong> All uniform items available at the school store with seasonal variations.
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Safety Measures */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Safety & Security
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {safetyMeasures.map((measure, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`${currentTheme.card} rounded-2xl p-8 text-center relative overflow-hidden group`}
              >
                <div className="relative z-10">
                <div className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${currentTheme.primary} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  {(() => {
                    const Icon = measure.icon;
                    return <Icon className="h-8 w-8 text-white" />;
                  })()}
                </div>
                
                <h3 className={`text-xl font-bold ${currentTheme.text} mb-4`}>
                  {measure.title}
                </h3>
                <p className={`${currentTheme.textSecondary} mb-6`}>
                  {measure.description}
                </p>
                
                <div className="space-y-2">
                  {measure.measures.map((item, idx) => (
                    <div key={idx} className={`flex items-center justify-center gap-2 ${currentTheme.textSecondary} text-sm`}>
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
                
                <div className={`absolute inset-0 bg-gradient-to-br ${currentTheme.primary} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Parent Guidelines */}
      <section className={`py-20 ${currentTheme.surface}`}>
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Parent Guidelines
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {parentGuidelines.map((guideline, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`${currentTheme.card} rounded-2xl p-8`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-2 rounded-full bg-gradient-to-r ${currentTheme.primary}`}>
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <h3 className={`text-xl font-bold ${currentTheme.text}`}>
                    {guideline.category}
                  </h3>
                </div>
                
                <div className="space-y-3">
                  {guideline.items.map((item, idx) => (
                    <div key={idx} className={`flex items-start gap-3 ${currentTheme.textSecondary}`}>
                      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100 flex-shrink-0 mt-0.5">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      </div>
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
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
            <div className={`${currentTheme.card} rounded-2xl p-8 inline-block`}>
              <h3 className={`text-2xl font-bold ${currentTheme.text} mb-4`}>
                Need Clarification?
              </h3>
              <p className={`${currentTheme.textSecondary} mb-6`}>
                Our parent coordinators are available to help with any questions about school policies
              </p>
              <button className={`px-8 py-3 rounded-full bg-gradient-to-r ${currentTheme.primary} text-white font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300`}>
                Contact Parent Coordinator
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Guidelines;