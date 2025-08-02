import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, FileText, Users, CheckCircle, Clock, Calculator, Download, ExternalLink } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Admissions = () => {
  const { currentTheme } = useTheme();
  const [selectedGrade, setSelectedGrade] = useState('1-5');
  const [feeCalculator, setFeeCalculator] = useState({
    grade: '1-5',
    track: 'cbse',
    boarding: false,
    transport: false
  });

  const admissionTimeline = [
    {
      phase: "Application Opens",
      date: "November 1, 2024",
      description: "Online registration portal opens for next academic year",
      status: "completed",
      icon: Calendar
    },
    {
      phase: "Document Submission",
      date: "December 15, 2024",
      description: "Submit all required documents and pay application fee",
      status: "current",
      icon: FileText
    },
    {
      phase: "Assessment & Interview",
      date: "January 2025",
      description: "Age-appropriate assessment and parent-student interview",
      status: "upcoming",
      icon: Users
    },
    {
      phase: "Admission Decision",
      date: "February 2025",
      description: "Admission results announced and fee payment deadline",
      status: "upcoming",
      icon: CheckCircle
    }
  ];

  const feeStructure = {
    '1-5': {
      cbse: { tuition: 180000, boarding: 200000, transport: 25000, activities: 15000 },
      international: { tuition: 250000, boarding: 200000, transport: 25000, activities: 20000 }
    },
    '6-8': {
      cbse: { tuition: 200000, boarding: 220000, transport: 25000, activities: 18000 },
      international: { tuition: 280000, boarding: 220000, transport: 25000, activities: 25000 }
    },
    '9-12': {
      cbse: { tuition: 250000, boarding: 250000, transport: 30000, activities: 25000 },
      international: { tuition: 350000, boarding: 250000, transport: 30000, activities: 30000 }
    }
  };

  const requiredDocuments = [
    { name: "Birth Certificate", status: "required", description: "Government issued birth certificate" },
    { name: "Transfer Certificate", status: "required", description: "From previous school (if applicable)" },
    { name: "Academic Records", status: "required", description: "Previous 2 years mark sheets" },
    { name: "Medical Certificate", status: "required", description: "Complete health checkup report" },
    { name: "Passport Photos", status: "required", description: "4 recent passport size photographs" },
    { name: "Address Proof", status: "required", description: "Utility bill or rental agreement" },
    { name: "Parent ID Proof", status: "required", description: "Aadhar card/Passport of both parents" },
    { name: "Income Certificate", status: "optional", description: "For scholarship consideration" }
  ];

  const eligibilityByGrade = {
    'pre-kg': {
      age: '2.5 - 3.5 years',
      requirements: ['Basic toilet training', 'Ability to sit for short periods', 'Basic communication skills'],
      assessment: 'Observation-based interaction'
    },
    'kg': {
      age: '3.5 - 4.5 years',
      requirements: ['Pre-KG completion or equivalent', 'Social interaction readiness', 'Following simple instructions'],
      assessment: 'Play-based assessment'
    },
    '1-5': {
      age: '5 - 11 years',
      requirements: ['Age-appropriate academic readiness', 'Basic literacy and numeracy', 'Social skills development'],
      assessment: 'Grade-appropriate written and oral assessment'
    },
    '6-8': {
      age: '11 - 14 years',
      requirements: ['Primary education completion', 'Strong foundation in core subjects', 'Critical thinking abilities'],
      assessment: 'Subject-based assessment and project work'
    },
    '9-12': {
      age: '14 - 18 years',
      requirements: ['Middle school completion', 'Stream selection readiness', 'Independent learning skills'],
      assessment: 'Comprehensive assessment and career counseling'
    }
  };

  const calculateTotalFee = () => {
    const fees = feeStructure[feeCalculator.grade][feeCalculator.track];
    let total = fees.tuition + fees.activities;
    if (feeCalculator.boarding) total += fees.boarding;
    if (feeCalculator.transport) total += fees.transport;
    return total;
  };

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
              Admissions
            </h1>
            <p className={`text-xl ${currentTheme.textSecondary} max-w-3xl mx-auto`}>
              Join our global community of learners and innovators. Your journey to excellence starts here.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Admission Timeline */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Admission Process Timeline
          </motion.h2>
          
          <div className="relative">
            <div className={`absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b ${currentTheme.primary}`}></div>
            
            {admissionTimeline.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'
                }`}
              >
                <div className={`${currentTheme.card} rounded-xl p-6 max-w-md ml-12 md:ml-0 ${
                  index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                }`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`p-2 rounded-full ${
                      phase.status === 'completed' ? 'bg-green-500' :
                      phase.status === 'current' ? `bg-gradient-to-r ${currentTheme.primary}` :
                      'bg-gray-400'
                    }`}>
                      <phase.icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className={`text-lg font-semibold ${currentTheme.text}`}>
                        {phase.phase}
                      </h3>
                      <p className={`text-sm ${currentTheme.accent}`}>
                        {phase.date}
                      </p>
                    </div>
                  </div>
                  <p className={`${currentTheme.textSecondary}`}>
                    {phase.description}
                  </p>
                  {phase.status === 'current' && (
                    <div className="mt-4">
                      <span className="inline-flex items-center gap-1 text-sm bg-orange-100 text-orange-800 px-2 py-1 rounded-full">
                        <Clock className="h-3 w-3" />
                        In Progress
                      </span>
                    </div>
                  )}
                </div>
                
                <div className={`absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 rounded-full ${
                  phase.status === 'completed' ? 'bg-green-500' :
                  phase.status === 'current' ? `bg-gradient-to-r ${currentTheme.primary}` :
                  'bg-gray-400'
                }`}></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Calculator */}
      <section className={`py-20 ${currentTheme.surface}`}>
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Fee Calculator
          </motion.h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Calculator Inputs */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className={`${currentTheme.card} rounded-2xl p-8`}
            >
              <h3 className={`text-2xl font-bold ${currentTheme.text} mb-6 flex items-center gap-2`}>
                <Calculator className="h-6 w-6" />
                Calculate Your Fees
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                    Grade Level
                  </label>
                  <select
                    value={feeCalculator.grade}
                    onChange={(e) => setFeeCalculator({...feeCalculator, grade: e.target.value})}
                    className={`w-full p-3 rounded-lg ${currentTheme.surface} ${currentTheme.text} border ${currentTheme.border} focus:ring-2 focus:ring-blue-500`}
                  >
                    <option value="1-5">Grade 1-5 (Primary)</option>
                    <option value="6-8">Grade 6-8 (Middle)</option>
                    <option value="9-12">Grade 9-12 (Secondary)</option>
                  </select>
                </div>
                
                <div>
                  <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                    Curriculum Track
                  </label>
                  <select
                    value={feeCalculator.track}
                    onChange={(e) => setFeeCalculator({...feeCalculator, track: e.target.value})}
                    className={`w-full p-3 rounded-lg ${currentTheme.surface} ${currentTheme.text} border ${currentTheme.border} focus:ring-2 focus:ring-blue-500`}
                  >
                    <option value="cbse">CBSE Track</option>
                    <option value="international">International Track</option>
                  </select>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="boarding"
                      checked={feeCalculator.boarding}
                      onChange={(e) => setFeeCalculator({...feeCalculator, boarding: e.target.checked})}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="boarding" className={`ml-2 text-sm ${currentTheme.text}`}>
                      Boarding Facility
                    </label>
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="transport"
                      checked={feeCalculator.transport}
                      onChange={(e) => setFeeCalculator({...feeCalculator, transport: e.target.checked})}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="transport" className={`ml-2 text-sm ${currentTheme.text}`}>
                      Transportation
                    </label>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Fee Breakdown */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className={`${currentTheme.card} rounded-2xl p-8`}
            >
              <h3 className={`text-2xl font-bold ${currentTheme.text} mb-6`}>
                Fee Breakdown
              </h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className={`${currentTheme.textSecondary}`}>Tuition Fees</span>
                  <span className={`font-semibold ${currentTheme.text}`}>
                    ₹{feeStructure[feeCalculator.grade][feeCalculator.track].tuition.toLocaleString()}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className={`${currentTheme.textSecondary}`}>Activities & Labs</span>
                  <span className={`font-semibold ${currentTheme.text}`}>
                    ₹{feeStructure[feeCalculator.grade][feeCalculator.track].activities.toLocaleString()}
                  </span>
                </div>
                
                {feeCalculator.boarding && (
                  <div className="flex justify-between items-center">
                    <span className={`${currentTheme.textSecondary}`}>Boarding Fees</span>
                    <span className={`font-semibold ${currentTheme.text}`}>
                      ₹{feeStructure[feeCalculator.grade][feeCalculator.track].boarding.toLocaleString()}
                    </span>
                  </div>
                )}
                
                {feeCalculator.transport && (
                  <div className="flex justify-between items-center">
                    <span className={`${currentTheme.textSecondary}`}>Transportation</span>
                    <span className={`font-semibold ${currentTheme.text}`}>
                      ₹{feeStructure[feeCalculator.grade][feeCalculator.track].transport.toLocaleString()}
                    </span>
                  </div>
                )}
                
                <div className={`border-t ${currentTheme.border} pt-4 mt-6`}>
                  <div className="flex justify-between items-center">
                    <span className={`text-lg font-bold ${currentTheme.text}`}>Total Annual Fee</span>
                    <span className={`text-2xl font-bold ${currentTheme.accent}`}>
                      ₹{calculateTotalFee().toLocaleString()}
                    </span>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Note:</strong> Fees include GST where applicable. Additional charges may apply for specialized programs and international competitions.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Document Checklist */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Required Documents
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {requiredDocuments.map((doc, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`${currentTheme.card} rounded-xl p-6 flex items-start gap-4`}
              >
                <div className={`flex-shrink-0 w-6 h-6 rounded-full ${
                  doc.status === 'required' ? 'bg-red-500' : 'bg-gray-400'
                } flex items-center justify-center`}>
                  {doc.status === 'required' ? (
                    <span className="text-white text-xs font-bold">!</span>
                  ) : (
                    <span className="text-white text-xs">?</span>
                  )}
                </div>
                <div className="flex-grow">
                  <h3 className={`font-semibold ${currentTheme.text} mb-2`}>
                    {doc.name}
                    {doc.status === 'required' && (
                      <span className="text-red-500 ml-1">*</span>
                    )}
                  </h3>
                  <p className={`text-sm ${currentTheme.textSecondary} mb-3`}>
                    {doc.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <Download className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-400">PDF Preview Available</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-12"
          >
            <button className={`px-8 py-4 rounded-full bg-gradient-to-r ${currentTheme.primary} text-white font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300`}>
              Download Document Checklist
            </button>
          </motion.div>
        </div>
      </section>

      {/* Eligibility Criteria */}
      <section className={`py-20 ${currentTheme.surface}`}>
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Eligibility Criteria
          </motion.h2>
          
          {/* Grade Selection */}
          <div className="flex justify-center mb-12">
            <div className={`${currentTheme.card} rounded-full p-2 flex flex-wrap gap-2`}>
              {Object.keys(eligibilityByGrade).map((grade) => (
                <button
                  key={grade}
                  onClick={() => setSelectedGrade(grade)}
                  className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                    selectedGrade === grade
                      ? `bg-gradient-to-r ${currentTheme.primary} text-white`
                      : `${currentTheme.textSecondary} hover:${currentTheme.text}`
                  }`}
                >
                  {grade === 'pre-kg' ? 'Pre-KG' : grade === 'kg' ? 'KG' : `Grade ${grade}`}
                </button>
              ))}
            </div>
          </div>
          
          {/* Eligibility Details */}
          <motion.div
            key={selectedGrade}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`${currentTheme.card} rounded-2xl p-8`}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className={`text-lg font-semibold ${currentTheme.text} mb-4`}>Age Criteria</h3>
                <p className={`text-2xl font-bold ${currentTheme.accent} mb-2`}>
                  {eligibilityByGrade[selectedGrade].age}
                </p>
                <p className={`text-sm ${currentTheme.textSecondary}`}>
                  As of March 31st, 2025
                </p>
              </div>
              
              <div>
                <h3 className={`text-lg font-semibold ${currentTheme.text} mb-4`}>Requirements</h3>
                <ul className="space-y-2">
                  {eligibilityByGrade[selectedGrade].requirements.map((req, index) => (
                    <li key={index} className={`flex items-start gap-2 text-sm ${currentTheme.textSecondary}`}>
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className={`text-lg font-semibold ${currentTheme.text} mb-4`}>Assessment</h3>
                <p className={`${currentTheme.textSecondary}`}>
                  {eligibilityByGrade[selectedGrade].assessment}
                </p>
              </div>
            </div>
          </motion.div>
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
              Ready to Begin Your Journey?
            </h2>
            <p className="text-xl text-white/90 mb-12">
              Take the first step towards an exceptional educational experience
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                <ExternalLink className="h-5 w-5" />
                Start Online Application
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-gray-900 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Calendar className="h-5 w-5" />
                Schedule Campus Visit
              </motion.button>
            </div>
            
            <div className="mt-8 p-4 bg-white/10 rounded-lg backdrop-blur-sm">
              <p className="text-white/90 text-sm">
                <strong>Application Status Tracker:</strong> Monitor your application progress in real-time through our parent portal
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Admissions;