import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import emailjs from '@emailjs/browser';

// ✅ Your Working EmailJS Config
const EMAILJS_CONFIG = {
  PUBLIC_KEY: '71zIL0RwCM2tk6uQk',
  SERVICE_ID: 'service_g5mn0k2',
  TEMPLATE_ID: 'template_js2nsh7',
};

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [status, setStatus] = useState({ type: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ type: '', message: '' });

    // Validate form
    if (!formData.name.trim()) {
      setStatus({ type: 'error', message: '⚠️ Please enter your name' });
      setIsLoading(false);
      return;
    }
    
    if (!formData.email.trim()) {
      setStatus({ type: 'error', message: '⚠️ Please enter your email address' });
      setIsLoading(false);
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({ type: 'error', message: '⚠️ Please enter a valid email address' });
      setIsLoading(false);
      return;
    }
    
    if (!formData.message.trim()) {
      setStatus({ type: 'error', message: '⚠️ Please enter your message' });
      setIsLoading(false);
      return;
    }

    try {
      const response = await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          message: formData.message,
          to_name: 'EcoJute Team',
          reply_to: formData.email,
        },
        EMAILJS_CONFIG.PUBLIC_KEY
      );

      if (response.status === 200) {
        setStatus({
          type: 'success',
          message: '✅ Message sent successfully! We\'ll get back to you within 24 hours.',
        });

        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: '',
        });
      } else {
        throw new Error('Failed to send');
      }
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus({
        type: 'error',
        message: '❌ Failed to send message. Please try again or email us directly at hello@ecojute.com',
      });
    } finally {
      setIsLoading(false);

      setTimeout(() => {
        setStatus({ type: '', message: '' });
      }, 5000);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact EcoJute | Get in Touch for Sustainable Jute Bags</title>
        <meta name="description" content="Contact EcoJute for inquiries about custom jute bags, bulk orders, or general questions. We'd love to hear from you and help with your sustainable journey." />
        <meta name="keywords" content="contact ecojute, jute bag inquiry, custom jute bags, bulk order jute bags" />
        <meta property="og:title" content="Contact EcoJute - Get in Touch" />
        <meta property="og:description" content="Have questions about our sustainable jute bags? Contact us today!" />
      </Helmet>

      <div className="pt-32 pb-20 bg-gradient-to-b from-jute-light to-white animate-fade-in">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="section-title">📬 Get In Touch</h1>
          <p className="section-subtitle">
            Have questions or bulk orders? We'd love to hear from you. Send us a message and we'll reply within 24h.
          </p>

          <div className="max-w-6xl mx-auto mt-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-jute-primary focus:border-transparent transition"
                      placeholder="Meera Kapoor"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-jute-primary focus:border-transparent transition"
                      placeholder="hello@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-jute-primary focus:border-transparent transition"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-jute-primary focus:border-transparent transition resize-none"
                      placeholder="Tell us about your interest, custom order, or any query..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-jute-primary text-white py-3 rounded-lg font-semibold hover:bg-jute-dark transition-all duration-300 transform hover:-translate-y-1 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      '✉️ Send Message'
                    )}
                  </button>

                  {status.message && (
                    <div className={`p-4 rounded-lg ${
                      status.type === 'success' 
                        ? 'bg-green-100 text-green-700 border border-green-200' 
                        : 'bg-red-100 text-red-700 border border-red-200'
                    }`}>
                      {status.message}
                    </div>
                  )}
                </form>
                
              
              </div>

              {/* Contact Information */}
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-jute-primary to-jute-dark text-white rounded-2xl p-8">
                  <h3 className="text-2xl font-bold mb-4">Connect With Us</h3>
                  <p className="mb-6">We're here to help and answer any questions you might have.</p>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">📧</div>
                      <div>
                        <p className="font-semibold">Email</p>
                        <p className="hover:underline cursor-pointer" onClick={() => window.location.href = 'mailto:hello@ecojute.com'}>
                          hello@ecojute.com
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">📞</div>
                      <div>
                        <p className="font-semibold">Phone</p>
                        <p>+1 (800) 555-JUTE</p>
                        <p className="text-sm opacity-90">Mon-Fri 9am-6pm (EST)</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">📍</div>
                      <div>
                        <p className="font-semibold">Address</p>
                        <p>123 Green Street, Eco District, CA 94105</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-jute-light rounded-2xl p-8">
                  <h3 className="text-xl font-bold text-jute-olive mb-4">Business Hours</h3>
                  <div className="space-y-2 text-gray-700">
                    <div className="flex justify-between">
                      <span>Monday - Friday:</span>
                      <span className="font-semibold">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday:</span>
                      <span className="font-semibold">10:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday:</span>
                      <span className="font-semibold">Closed</span>
                    </div>
                  </div>
                </div>

                <div className="bg-jute-light rounded-2xl p-8">
                  <h3 className="text-xl font-bold text-jute-olive mb-4">Follow Us</h3>
                  <div className="flex space-x-4">
                    <a href="#" className="text-3xl hover:text-jute-primary transition transform hover:scale-110 inline-block">🌿</a>
                    <a href="#" className="text-3xl hover:text-jute-primary transition transform hover:scale-110 inline-block">🧵</a>
                    <a href="#" className="text-3xl hover:text-jute-primary transition transform hover:scale-110 inline-block">📌</a>
                    <a href="#" className="text-3xl hover:text-jute-primary transition transform hover:scale-110 inline-block">📸</a>
                  </div>
                  <p className="mt-4 text-sm text-gray-500">Follow us for eco-tips and new arrivals!</p>
                </div>

                {/* Quick Response Info */}
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-jute-light">
                  <h3 className="text-xl font-bold text-jute-olive mb-4">⚡ Quick Response</h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-2">
                      <span className="text-jute-primary">⏱️</span>
                      <p className="text-sm text-gray-600">Response time: Usually within 2-4 hours</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <span className="text-jute-primary">💡</span>
                      <p className="text-sm text-gray-600">Custom orders? We'll help you design your perfect jute bag</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <span className="text-jute-primary">🚚</span>
                      <p className="text-sm text-gray-600">Free shipping on bulk orders over $199</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;