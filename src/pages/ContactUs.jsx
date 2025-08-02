import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, MessageCircle, QrCode, Send } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const ContactUs = () => {
  const { currentTheme } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    campus: 'main'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const campuses = [
    {
      id: 'main',
      name: 'Main Campus',
      address: '123 Education Boulevard, Global City, GC 12345',
      phone: '+91 98765 43210',
      email: 'main@everriseglobal.edu',
      hours: 'Mon-Fri: 8:00 AM - 6:00 PM, Sat: 9:00 AM - 2:00 PM',
      coordinates: { lat: 28.7041, lng: 77.1025 },
      features: ['Pre-KG to Grade 12', 'Boarding Facilities', 'Sports Complex', 'Innovation Lab']
    },
    {
      id: 'international',
      name: 'International Campus',
      address: '456 Global Avenue, International District, ID 67890',
      phone: '+91 98765 43211',
      email: 'international@everriseglobal.edu',
      hours: 'Mon-Fri: 8:00 AM - 6:00 PM, Sat: 9:00 AM - 2:00 PM',
      coordinates: { lat: 28.6139, lng: 77.2090 },
      features: ['IB Program', 'Cambridge Curriculum', 'Cultural Exchange', 'Language Center']
    },
    {
      id: 'junior',
      name: 'Junior Campus',
      address: '789 Learning Lane, Educational Hub, EH 11223',
      phone: '+91 98765 43212',
      email: 'junior@everriseglobal.edu',
      hours: 'Mon-Fri: 8:00 AM - 5:00 PM, Sat: 9:00 AM - 1:00 PM',
      coordinates: { lat: 28.5355, lng: 77.3910 },
      features: ['Pre-KG to Grade 5', 'Play Areas', 'Art Studios', 'Swimming Pool']
    }
  ];

  const contactMethods = [
    {
      icon: Phone,
      title: 'Call Us',
      description: 'Speak directly with our admissions team',
      value: '+91 98765 43210',
      action: 'Call Now',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Mail,
      title: 'Email Us',
      description: 'Send us your questions and we\'ll respond within 24 hours',
      value: 'admissions@everriseglobal.edu',
      action: 'Send Email',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp Chat',
      description: 'Quick support and instant question responses',
      value: '+91 98765 43210',
      action: 'Start Chat',
      color: 'from-green-600 to-green-500'
    },
    {
      icon: QrCode,
      title: 'Download Prospectus',
      description: 'Get complete information about our school',
      value: 'Scan QR Code',
      action: 'Download',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    alert('Thank you for your message! We will get back to you within 24 hours.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      campus: 'main'
    });
  };

  const selectedCampus = campuses.find(campus => campus.id === formData.campus);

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
              Contact Us
            </h1>
            <p className={`text-xl ${currentTheme.textSecondary} max-w-3xl mx-auto`}>
              Ready to join our global community? Get in touch with us to learn more about admissions, programs, and campus life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Get in Touch
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactMethods.map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`${currentTheme.card} rounded-2xl p-6 text-center group cursor-pointer relative overflow-hidden`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${method.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${method.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <method.icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className={`text-xl font-bold ${currentTheme.text} mb-3`}>
                    {method.title}
                  </h3>
                  <p className={`${currentTheme.textSecondary} mb-4 text-sm`}>
                    {method.description}
                  </p>
                  <p className={`${currentTheme.accent} font-semibold mb-6`}>
                    {method.value}
                  </p>
                  
                  <button className={`w-full py-3 rounded-lg bg-gradient-to-r ${method.color} text-white font-semibold hover:shadow-lg transition-all duration-300`}>
                    {method.action}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Campus Info */}
      <section className={`py-20 ${currentTheme.surface}`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className={`${currentTheme.card} rounded-2xl p-8`}
            >
              <h3 className={`text-3xl font-bold ${currentTheme.text} mb-8 flex items-center gap-3`}>
                <Send className="h-8 w-8" />
                Send us a Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className={`w-full p-4 rounded-lg ${currentTheme.surface} ${currentTheme.text} border ${currentTheme.border} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className={`w-full p-4 rounded-lg ${currentTheme.surface} ${currentTheme.text} border ${currentTheme.border} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full p-4 rounded-lg ${currentTheme.surface} ${currentTheme.text} border ${currentTheme.border} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
                      placeholder="Enter your phone number"
                    />
                  </div>
                  
                  <div>
                    <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                      Campus of Interest
                    </label>
                    <select
                      name="campus"
                      value={formData.campus}
                      onChange={handleInputChange}
                      className={`w-full p-4 rounded-lg ${currentTheme.surface} ${currentTheme.text} border ${currentTheme.border} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
                    >
                      {campuses.map(campus => (
                        <option key={campus.id} value={campus.id}>
                          {campus.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className={`w-full p-4 rounded-lg ${currentTheme.surface} ${currentTheme.text} border ${currentTheme.border} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
                    placeholder="What would you like to discuss?"
                  />
                </div>
                
                <div>
                  <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className={`w-full p-4 rounded-lg ${currentTheme.surface} ${currentTheme.text} border ${currentTheme.border} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none`}
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>
                
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 rounded-lg bg-gradient-to-r ${currentTheme.primary} text-white font-bold text-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
            
            {/* Campus Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className={`${currentTheme.card} rounded-2xl p-8`}>
                <h3 className={`text-2xl font-bold ${currentTheme.text} mb-6`}>
                  {selectedCampus.name}
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${currentTheme.primary}`}>
                      <MapPin className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className={`font-semibold ${currentTheme.text} mb-1`}>Address</h4>
                      <p className={`${currentTheme.textSecondary}`}>{selectedCampus.address}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${currentTheme.primary}`}>
                      <Phone className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className={`font-semibold ${currentTheme.text} mb-1`}>Phone</h4>
                      <p className={`${currentTheme.textSecondary}`}>{selectedCampus.phone}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${currentTheme.primary}`}>
                      <Mail className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className={`font-semibold ${currentTheme.text} mb-1`}>Email</h4>
                      <p className={`${currentTheme.textSecondary}`}>{selectedCampus.email}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${currentTheme.primary}`}>
                      <Clock className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className={`font-semibold ${currentTheme.text} mb-1`}>Office Hours</h4>
                      <p className={`${currentTheme.textSecondary}`}>{selectedCampus.hours}</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h4 className={`font-semibold ${currentTheme.text} mb-4`}>Campus Features</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCampus.features.map((feature, index) => (
                      <span
                        key={index}
                        className={`px-3 py-1 rounded-full text-sm ${currentTheme.surface} ${currentTheme.textSecondary}`}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* QR Code Section */}
              <div className={`${currentTheme.card} rounded-2xl p-8 text-center`}>
                <h3 className={`text-xl font-bold ${currentTheme.text} mb-4`}>
                  Download School Prospectus
                </h3>
                <p className={`${currentTheme.textSecondary} mb-6`}>
                  Scan the QR code to download our complete school prospectus
                </p>
                
                <div className="w-32 h-32 mx-auto bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center mb-6">
                  <QrCode className="h-16 w-16 text-gray-400" />
                </div>
                
                <button className={`px-6 py-3 rounded-lg bg-gradient-to-r ${currentTheme.primary} text-white font-semibold hover:shadow-lg transition-all duration-300`}>
                  Generate QR Code
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Campus Map */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-bold text-center mb-16 ${currentTheme.text}`}
          >
            Find Our Campuses
          </motion.h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {campuses.map((campus, index) => (
              <motion.div
                key={campus.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`${currentTheme.card} rounded-2xl p-6 text-center group hover:shadow-lg transition-all duration-300`}
              >
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl mb-6 flex items-center justify-center">
                  <MapPin className="h-12 w-12 text-gray-400" />
                </div>
                
                <h3 className={`text-xl font-bold ${currentTheme.text} mb-3`}>
                  {campus.name}
                </h3>
                <p className={`${currentTheme.textSecondary} text-sm mb-4`}>
                  {campus.address}
                </p>
                
                <div className="flex flex-col gap-2 mb-6">
                  <p className={`text-sm ${currentTheme.accent}`}>
                    📞 {campus.phone}
                  </p>
                  <p className={`text-sm ${currentTheme.accent}`}>
                    ✉️ {campus.email}
                  </p>
                </div>
                
                <button className={`w-full py-3 rounded-lg bg-gradient-to-r ${currentTheme.primary} text-white font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2`}>
                  <MapPin className="h-4 w-4" />
                  Get Directions
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp Float Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        className="fixed bottom-8 right-8 z-50"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-16 h-16 rounded-full bg-green-500 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center"
        >
          <MessageCircle className="h-8 w-8" />
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default ContactUs;