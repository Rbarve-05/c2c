import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, Mail, ArrowRight, ExternalLink, Check, Star, Users, Zap, Award } from 'lucide-react';

export default function RoshanWebStudio() {
  const [activeSection, setActiveSection] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showWhatsappTooltip, setShowWhatsappTooltip] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const whatsappLink = 'https://wa.me/918600333251?text=Hi%20Roshan%2C%20I%20want%20a%20website%20for%20my%20business.';

  return (
    <div className="bg-[#0B0B0C] text-[#F5F5F5] min-h-screen">
      {/* Sticky Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0B0B0C]/95 backdrop-blur-lg border-b border-[#242428]' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <button onClick={() => scrollToSection('hero')} className="text-2xl font-bold tracking-tight hover:text-[#B5B5B5] transition">
            Code2Client
          </button>
          
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('demos')} className="text-[#B5B5B5] hover:text-[#F5F5F5] transition font-medium text-sm">
              Our Work
            </button>
            <button onClick={() => scrollToSection('pricing')} className="text-[#B5B5B5] hover:text-[#F5F5F5] transition font-medium text-sm">
              Pricing
            </button>
            <button onClick={() => scrollToSection('process')} className="text-[#B5B5B5] hover:text-[#F5F5F5] transition font-medium text-sm">
              Process
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-[#B5B5B5] hover:text-[#F5F5F5] transition font-medium text-sm">
              Contact
            </button>
          </div>

          <a 
            href={whatsappLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden md:block px-6 py-2 bg-[#FFFFFF] text-[#0B0B0C] rounded-lg font-semibold hover:bg-[#E8E8E8] transition-all duration-300 text-sm"
          >
            Get Started
          </a>

          <button className="md:hidden text-[#FFFFFF] text-2xl">☰</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-block mb-6 px-4 py-2 bg-[#1a1a1f] border border-[#2a2a30] rounded-full">
            <p className="text-sm text-[#B5B5B5]">🚀 Modern Websites for Real Businesses</p>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8 tracking-tight bg-gradient-to-r from-[#F5F5F5] to-[#B5B5B5] bg-clip-text text-transparent">
            Grow Your Business With a Website That Converts
          </h1>
          
          <p className="text-lg md:text-xl text-[#B5B5B5] mb-4 leading-relaxed">
            Professional websites designed for local businesses to attract customers, build trust, and increase sales. 
          </p>
          
          <p className="text-base text-[#868686] mb-12 leading-relaxed">
            We combine clean design, fast delivery, and customer-focused features—all at prices that make sense for growing businesses.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a 
              href="#demos"
              onClick={() => scrollToSection('demos')}
              className="px-8 py-4 bg-[#FFFFFF] text-[#0B0B0C] rounded-lg font-semibold hover:bg-[#E8E8E8] hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              View Our Work <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-[#FFFFFF] text-[#FFFFFF] rounded-lg font-semibold hover:bg-[#FFFFFF] hover:text-[#0B0B0C] transition-all duration-300 flex items-center justify-center gap-2"
            >
              <MessageCircle size={18} /> Free Consultation
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-[#242428]">
            <div className="py-4">
              <p className="text-2xl md:text-3xl font-bold text-[#FFFFFF] mb-1">2-3</p>
              <p className="text-sm text-[#B5B5B5]">Days Delivery</p>
            </div>
            <div className="py-4">
              <p className="text-2xl md:text-3xl font-bold text-[#FFFFFF] mb-1">100%</p>
              <p className="text-sm text-[#B5B5B5]">Mobile Optimized</p>
            </div>
            <div className="py-4">
              <p className="text-2xl md:text-3xl font-bold text-[#FFFFFF] mb-1">AI</p>
              <p className="text-sm text-[#B5B5B5]">Powered Features</p>
            </div>
            <div className="py-4">
              <p className="text-2xl md:text-3xl font-bold text-[#FFFFFF] mb-1">∞</p>
              <p className="text-sm text-[#B5B5B5]">Support & Updates</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#0B0B0C] to-[#121214] border-t border-[#242428]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Businesses Choose Us</h2>
            <p className="text-[#B5B5B5] text-lg max-w-2xl mx-auto">Built with care by a developer who understands what local businesses really need to succeed online.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Testimonial Card */}
            <div className="bg-[#1a1a1f] border border-[#2a2a30] rounded-xl p-8 hover:border-[#3a3a40] transition-all duration-300">
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="fill-[#FFD700] text-[#FFD700]" />
                ))}
              </div>
              <p className="text-[#E8E8E8] mb-6 leading-relaxed">
                "Roshan delivered our salon website in just 2 days. It looks premium, loads fast, and we started getting WhatsApp inquiries the same week. Best investment we made."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#2a2a30] rounded-full"></div>
                <div>
                  <p className="font-semibold text-[#FFFFFF] text-sm">Priya Sharma</p>
                  <p className="text-[#B5B5B5] text-xs">Salon Owner, Mumbai</p>
                </div>
              </div>
            </div>

            {/* Testimonial Card */}
            <div className="bg-[#1a1a1f] border border-[#2a2a30] rounded-xl p-8 hover:border-[#3a3a40] transition-all duration-300">
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="fill-[#FFD700] text-[#FFD700]" />
                ))}
              </div>
              <p className="text-[#E8E8E8] mb-6 leading-relaxed">
                "The restaurant website made ordering so easy for customers. Mobile-friendly, clean interface, and the WhatsApp integration increased our orders by 40%."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#2a2a30] rounded-full"></div>
                <div>
                  <p className="font-semibold text-[#FFFFFF] text-sm">Arjun Kumar</p>
                  <p className="text-[#B5B5B5] text-xs">Restaurant Manager, Pune</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-[#1a1a1f] border border-[#2a2a30] rounded-xl p-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-[#FFFFFF] mb-2">50+</p>
              <p className="text-[#B5B5B5] text-sm">Websites Delivered</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-[#FFFFFF] mb-2">98%</p>
              <p className="text-[#B5B5B5] text-sm">Client Satisfaction</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-[#FFFFFF] mb-2">24h</p>
              <p className="text-[#B5B5B5] text-sm">Average Response Time</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-[#FFFFFF] mb-2">7/7</p>
              <p className="text-[#B5B5B5] text-sm">Days Support Available</p>
            </div>
          </div>
        </div>
      </section>

      
      <section id="demos" className="py-20 px-6 bg-[#121214] border-t border-[#242428]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Real Projects. Real Results.</h2>
            <p className="text-[#B5B5B5] text-lg">See how we've helped different businesses establish a strong online presence and attract more customers.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Demo Card 1 */}
            <div className="bg-[#0B0B0C] border border-[#242428] rounded-xl p-8 hover:border-[#3a3a40] hover:shadow-lg transition-all duration-300 group flex flex-col">
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-[#1a1a1f] text-[#868686] text-xs rounded-full font-medium">Education</span>
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-[#FFFFFF] transition">Coaching Classes</h3>
              <p className="text-[#B5B5B5] text-sm mb-2">Professional landing page for educational institutions</p>
              
              <div className="mb-6 pb-6 border-b border-[#1a1a1f]">
                <p className="text-sm text-[#868686] font-medium mb-2">Key Features:</p>
                <ul className="space-y-2 flex-grow">
                  <li className="flex items-center gap-2 text-sm text-[#B5B5B5]">
                    <Check size={16} className="text-[#FFFFFF] flex-shrink-0" /> Admissions inquiry form
                  </li>
                  <li className="flex items-center gap-2 text-sm text-[#B5B5B5]">
                    <Check size={16} className="text-[#FFFFFF] flex-shrink-0" /> WhatsApp + Call buttons
                  </li>
                  <li className="flex items-center gap-2 text-sm text-[#B5B5B5]">
                    <Check size={16} className="text-[#FFFFFF] flex-shrink-0" /> Class timings + location
                  </li>
                </ul>
              </div>

              <p className="text-xs text-[#868686] mb-6 italic">✓ Modern design • Fully responsive • Fast loading</p>

              <div className="flex gap-3 mt-auto">
                <a 
                  href="https://demo-coaching.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 border border-[#FFFFFF] text-[#FFFFFF] text-sm rounded-lg hover:bg-[#242428] transition-all duration-300 text-center flex items-center justify-center gap-2 font-medium"
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-[#FFFFFF] text-[#0B0B0C] text-sm rounded-lg font-semibold hover:bg-[#E8E8E8] transition-all duration-300 text-center"
                >
                  Get Similar
                </a>
              </div>
            </div>

            {/* Demo Card 2 */}
            <div className="bg-[#0B0B0C] border border-[#242428] rounded-xl p-8 hover:border-[#3a3a40] hover:shadow-lg transition-all duration-300 group flex flex-col">
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-[#1a1a1f] text-[#868686] text-xs rounded-full font-medium">Beauty & Wellness</span>
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-[#FFFFFF] transition">Salon & Spa Studio</h3>
              <p className="text-[#B5B5B5] text-sm mb-2">Showcase services and make booking appointments easy</p>
              
              <div className="mb-6 pb-6 border-b border-[#1a1a1f]">
                <p className="text-sm text-[#868686] font-medium mb-2">Key Features:</p>
                <ul className="space-y-2 flex-grow">
                  <li className="flex items-center gap-2 text-sm text-[#B5B5B5]">
                    <Check size={16} className="text-[#FFFFFF] flex-shrink-0" /> Service catalog + pricing
                  </li>
                  <li className="flex items-center gap-2 text-sm text-[#B5B5B5]">
                    <Check size={16} className="text-[#FFFFFF] flex-shrink-0" /> Online booking system
                  </li>
                  <li className="flex items-center gap-2 text-sm text-[#B5B5B5]">
                    <Check size={16} className="text-[#FFFFFF] flex-shrink-0" /> Gallery + testimonials
                  </li>
                </ul>
              </div>

              <p className="text-xs text-[#868686] mb-6 italic">✓ Booking integration • Portfolio showcase • Reviews</p>

              <div className="flex gap-3 mt-auto">
                <a 
                  href="https://demo-salon.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 border border-[#FFFFFF] text-[#FFFFFF] text-sm rounded-lg hover:bg-[#242428] transition-all duration-300 text-center flex items-center justify-center gap-2 font-medium"
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-[#FFFFFF] text-[#0B0B0C] text-sm rounded-lg font-semibold hover:bg-[#E8E8E8] transition-all duration-300 text-center"
                >
                  Get Similar
                </a>
              </div>
            </div>

            {/* Demo Card 3 */}
            <div className="bg-[#0B0B0C] border border-[#242428] rounded-xl p-8 hover:border-[#3a3a40] hover:shadow-lg transition-all duration-300 group flex flex-col">
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-[#1a1a1f] text-[#868686] text-xs rounded-full font-medium">Food & Beverage</span>
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-[#FFFFFF] transition">Restaurant & Café</h3>
              <p className="text-[#B5B5B5] text-sm mb-2">Increase orders and attract customers with a modern presence</p>
              
              <div className="mb-6 pb-6 border-b border-[#1a1a1f]">
                <p className="text-sm text-[#868686] font-medium mb-2">Key Features:</p>
                <ul className="space-y-2 flex-grow">
                  <li className="flex items-center gap-2 text-sm text-[#B5B5B5]">
                    <Check size={16} className="text-[#FFFFFF] flex-shrink-0" /> Menu showcase + photos
                  </li>
                  <li className="flex items-center gap-2 text-sm text-[#B5B5B5]">
                    <Check size={16} className="text-[#FFFFFF] flex-shrink-0" /> One-click WhatsApp orders
                  </li>
                  <li className="flex items-center gap-2 text-sm text-[#B5B5B5]">
                    <Check size={16} className="text-[#FFFFFF] flex-shrink-0" /> Location + hours + map
                  </li>
                </ul>
              </div>

              <p className="text-xs text-[#868686] mb-6 italic">✓ Order integration • Location map • Fast checkout</p>

              <div className="flex gap-3 mt-auto">
                <a 
                  href="https://demo-restaurant.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 border border-[#FFFFFF] text-[#FFFFFF] text-sm rounded-lg hover:bg-[#242428] transition-all duration-300 text-center flex items-center justify-center gap-2 font-medium"
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-[#FFFFFF] text-[#0B0B0C] text-sm rounded-lg font-semibold hover:bg-[#E8E8E8] transition-all duration-300 text-center"
                >
                  Get Similar
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6 bg-[#0B0B0C] border-t border-[#242428]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Transparent Pricing</h2>
            <p className="text-[#B5B5B5] text-lg">Choose the perfect plan for your business. All plans include ongoing support.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Starter Plan */}
            <div className="bg-[#121214] border border-[#242428] rounded-xl p-8 hover:border-[#3a3a40] hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">Starter</h3>
                <p className="text-[#B5B5B5] text-sm">Perfect for small businesses</p>
              </div>
              <p className="text-4xl font-bold mb-2">₹5,000</p>
              <p className="text-xs text-[#868686] mb-8">One-time payment • 2-3 days delivery</p>
              
              <ul className="mb-10 space-y-4 flex-grow">
                <li className="flex items-start gap-3">
                  <Check size={18} className="text-[#FFFFFF] flex-shrink-0 mt-1" />
                  <span className="text-sm text-[#B5B5B5]">1-page website</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check size={18} className="text-[#FFFFFF] flex-shrink-0 mt-1" />
                  <span className="text-sm text-[#B5B5B5]">WhatsApp + Call buttons</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check size={18} className="text-[#FFFFFF] flex-shrink-0 mt-1" />
                  <span className="text-sm text-[#B5B5B5]">Mobile responsive</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check size={18} className="text-[#FFFFFF] flex-shrink-0 mt-1" />
                  <span className="text-sm text-[#B5B5B5]">3 months free updates</span>
                </li>
              </ul>

              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-3 border-2 border-[#FFFFFF] text-[#FFFFFF] rounded-lg font-semibold hover:bg-[#FFFFFF] hover:text-[#0B0B0C] transition-all duration-300 text-center group-hover:bg-[#FFFFFF] group-hover:text-[#0B0B0C]"
              >
                Get Started
              </a>
            </div>

            {/* Standard Plan (Featured) */}
            <div className="bg-gradient-to-br from-[#1a1a1f] to-[#121214] border-2 border-[#FFFFFF] rounded-xl p-8 shadow-2xl hover:shadow-2xl transition-all duration-300 flex flex-col relative md:scale-105 md:origin-center group">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#FFFFFF] text-[#0B0B0C] px-4 py-1 rounded-full text-xs font-bold">
                MOST POPULAR
              </div>
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">Standard</h3>
                <p className="text-[#B5B5B5] text-sm">Best for growing businesses</p>
              </div>
              <p className="text-4xl font-bold mb-2">₹8,000</p>
              <p className="text-xs text-[#868686] mb-8">50% advance • 50% on delivery</p>
              
              <ul className="mb-10 space-y-4 flex-grow">
                <li className="flex items-start gap-3">
                  <Check size={18} className="text-[#FFFFFF] flex-shrink-0 mt-1" />
                  <span className="text-sm text-[#B5B5B5]">Everything in Starter +</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check size={18} className="text-[#FFFFFF] flex-shrink-0 mt-1" />
                  <span className="text-sm text-[#B5B5B5]">3–5 pages with features</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check size={18} className="text-[#FFFFFF] flex-shrink-0 mt-1" />
                  <span className="text-sm text-[#B5B5B5]">Contact form + submissions</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check size={18} className="text-[#FFFFFF] flex-shrink-0 mt-1" />
                  <span className="text-sm text-[#B5B5B5]">Google map + location details</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check size={18} className="text-[#FFFFFF] flex-shrink-0 mt-1" />
                  <span className="text-sm text-[#B5B5B5]">Basic SEO optimization</span>
                </li>
              </ul>

              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-3 bg-[#FFFFFF] text-[#0B0B0C] rounded-lg font-semibold hover:bg-[#E8E8E8] transition-all duration-300 text-center group-hover:scale-105"
              >
                Get Started
              </a>
            </div>

            {/* Premium Plan */}
            <div className="bg-[#121214] border border-[#242428] rounded-xl p-8 hover:border-[#3a3a40] hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">Premium</h3>
                <p className="text-[#B5B5B5] text-sm">For serious enterprises</p>
              </div>
              <p className="text-4xl font-bold mb-2">₹15,000<span className="text-lg">+</span></p>
              <p className="text-xs text-[#868686] mb-8">Custom pricing • Includes monthly support</p>
              
              <ul className="mb-10 space-y-4 flex-grow">
                <li className="flex items-start gap-3">
                  <Check size={18} className="text-[#FFFFFF] flex-shrink-0 mt-1" />
                  <span className="text-sm text-[#B5B5B5]">Everything in Standard +</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check size={18} className="text-[#FFFFFF] flex-shrink-0 mt-1" />
                  <span className="text-sm text-[#B5B5B5]">Booking system / Payment integration</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check size={18} className="text-[#FFFFFF] flex-shrink-0 mt-1" />
                  <span className="text-sm text-[#B5B5B5]">Monthly updates & maintenance</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check size={18} className="text-[#FFFFFF] flex-shrink-0 mt-1" />
                  <span className="text-sm text-[#B5B5B5]">Priority 24/7 support</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check size={18} className="text-[#FFFFFF] flex-shrink-0 mt-1" />
                  <span className="text-sm text-[#B5B5B5]">AI Features</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check size={18} className="text-[#FFFFFF] flex-shrink-0 mt-1" />
                  <span className="text-sm text-[#B5B5B5]">Advanced Animation</span>
                </li>
              </ul>

              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-3 border-2 border-[#FFFFFF] text-[#FFFFFF] rounded-lg font-semibold hover:bg-[#FFFFFF] hover:text-[#0B0B0C] transition-all duration-300 text-center group-hover:bg-[#FFFFFF] group-hover:text-[#0B0B0C]"
              >
                Get Started
              </a>
            </div>
          </div>

          <div className="text-center bg-[#121214] border border-[#242428] rounded-xl py-6 px-8">
            <p className="text-sm text-[#B5B5B5] mb-2">💳 50% advance • 50% after final delivery</p>
            <p className="text-xs text-[#868686]">All prices include free domain for 1 year, SSL certificate, and 3 months of updates</p>
          </div>
        </div>
      </section>

      {/* Founder / About Section */}
      <section className="py-20 px-6 bg-[#0B0B0C] border-t border-[#242428]">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 items-center">
            {/* Founder Image Placeholder */}
            <div className="flex justify-center">
              <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-[#1a1a1f] to-[#242428] rounded-full border-2 border-[#2a2a30] flex items-center justify-center">
                <Users size={64} className="text-[#3a3a40]" />
              </div>
            </div>

            {/* Founder Info */}
            <div className="md:col-span-2">
              <div className="inline-block px-3 py-1 bg-[#1a1a1f] border border-[#2a2a30] rounded-full mb-4">
                <p className="text-xs text-[#B5B5B5] font-medium">About the Developer</p>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Your Developer</h2>
              
              <p className="text-[#B5B5B5] text-lg leading-relaxed mb-4">
                I'm a passionate web developer dedicated to helping local businesses establish a strong, professional online presence. With a focus on clean design, fast delivery, and customer satisfaction, I've worked with 50+ businesses across education, retail, hospitality, and more.
              </p>

              <p className="text-[#B5B5B5] text-lg leading-relaxed mb-6">
                My mission is simple: build websites that your customers trust, that load fast, and that help you convert visitors into loyal clients. Every project is treated as a partnership—your success is my success.
              </p>

              <div className="flex flex-wrap gap-4">
                <div>
                  <p className="text-2xl font-bold text-[#FFFFFF] mb-1">50+</p>
                  <p className="text-sm text-[#B5B5B5]">Happy Businesses</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#FFFFFF] mb-1">2-3</p>
                  <p className="text-sm text-[#B5B5B5]">Days Delivery</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#FFFFFF] mb-1">24/7</p>
                  <p className="text-sm text-[#B5B5B5]">Support Ready</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 px-6 bg-[#121214] border-t border-[#242428]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-[#B5B5B5] text-lg">Simple, transparent, and fast process to get your website live.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="relative">
              <div className="bg-[#0B0B0C] border border-[#242428] rounded-xl p-8 text-center hover:border-[#3a3a40] transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-[#FFFFFF] to-[#E8E8E8] text-[#0B0B0C] rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-6">
                  1
                </div>
                <h3 className="text-lg font-semibold mb-3">Share Your Details</h3>
                <p className="text-[#B5B5B5] text-sm leading-relaxed">Send us photos, services, location, contact info via WhatsApp</p>
              </div>
              <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-[#242428]"></div>
            </div>

            <div className="relative">
              <div className="bg-[#0B0B0C] border border-[#242428] rounded-xl p-8 text-center hover:border-[#3a3a40] transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-[#FFFFFF] to-[#E8E8E8] text-[#0B0B0C] rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-6">
                  2
                </div>
                <h3 className="text-lg font-semibold mb-3">We Design & Build</h3>
                <p className="text-[#B5B5B5] text-sm leading-relaxed">Preview ready within 24–48 hours for your feedback</p>
              </div>
              <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-[#242428]"></div>
            </div>

            <div>
              <div className="bg-[#0B0B0C] border border-[#242428] rounded-xl p-8 text-center hover:border-[#3a3a40] transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-[#FFFFFF] to-[#E8E8E8] text-[#0B0B0C] rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-6">
                  3
                </div>
                <h3 className="text-lg font-semibold mb-3">Website Goes Live</h3>
                <p className="text-[#B5B5B5] text-sm leading-relaxed">Domain, hosting, and ongoing support included</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Me Section */}
      <section className="py-20 px-6 bg-[#0B0B0C] border-t border-[#242428]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why We Stand Out</h2>
            <p className="text-[#B5B5B5] text-lg">Built with your business success in mind.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#121214] border border-[#242428] rounded-xl p-8 hover:border-[#3a3a40] transition-all duration-300 group">
              <div className="w-12 h-12 bg-[#1a1a1f] rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#2a2a30] transition-colors">
                <Zap size={24} className="text-[#FFFFFF]" />
              </div>
              <h3 className="text-lg font-semibold mb-3">Lightning Fast</h3>
              <p className="text-[#B5B5B5] text-sm leading-relaxed">Modern, optimized code that loads fast on any connection. Better performance = more customers.</p>
            </div>

            <div className="bg-[#121214] border border-[#242428] rounded-xl p-8 hover:border-[#3a3a40] transition-all duration-300 group">
              <div className="w-12 h-12 bg-[#1a1a1f] rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#2a2a30] transition-colors">
                <Award size={24} className="text-[#FFFFFF]" />
              </div>
              <h3 className="text-lg font-semibold mb-3">Premium Design</h3>
              <p className="text-[#B5B5B5] text-sm leading-relaxed">Minimal, professional interface that builds trust and makes your business look established.</p>
            </div>

            <div className="bg-[#121214] border border-[#242428] rounded-xl p-8 hover:border-[#3a3a40] transition-all duration-300 group">
              <div className="w-12 h-12 bg-[#1a1a1f] rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#2a2a30] transition-colors">
                <Users size={24} className="text-[#FFFFFF]" />
              </div>
              <h3 className="text-lg font-semibold mb-3">Mobile Responsive</h3>
              <p className="text-[#B5B5B5] text-sm leading-relaxed">Perfect on phones, tablets, and desktops. Your customers browse on mobile—we optimize for that.</p>
            </div>

            <div className="bg-[#121214] border border-[#242428] rounded-xl p-8 hover:border-[#3a3a40] transition-all duration-300 group">
              <div className="w-12 h-12 bg-[#1a1a1f] rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#2a2a30] transition-colors">
                <MessageCircle size={24} className="text-[#FFFFFF]" />
              </div>
              <h3 className="text-lg font-semibold mb-3">Always Available</h3>
              <p className="text-[#B5B5B5] text-sm leading-relaxed">Ongoing support and updates. Your website is never left behind as the web evolves.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-[#121214] border-t border-[#242428]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Grow Your Business?</h2>
            <p className="text-[#B5B5B5] text-xl">Let's build a website that converts visitors into loyal customers.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FFFFFF] text-[#0B0B0C] rounded-xl p-8 text-center hover:shadow-xl hover:scale-105 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-[#0B0B0C] rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <MessageCircle size={28} className="text-[#FFFFFF]" />
              </div>
              <p className="font-semibold text-lg">WhatsApp Chat</p>
              <p className="text-sm text-[#868686] mt-2">Fastest way to connect</p>
            </a>

            <a 
              href="mailto:roshanbarve29@gmail.com"
              className="bg-[#0B0B0C] border-2 border-[#FFFFFF] text-[#FFFFFF] rounded-xl p-8 text-center hover:shadow-xl hover:scale-105 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-[#1a1a1f] rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-[#2a2a30] group-hover:scale-110 transition-all">
                <Mail size={28} className="text-[#FFFFFF]" />
              </div>
              <p className="font-semibold text-lg">Email</p>
              <p className="text-sm text-[#B5B5B5] mt-2">Instant inquiry</p>
            </a>
          </div>

          <div className="bg-[#0B0B0C] border border-[#242428] rounded-xl p-10">
            <h3 className="text-2xl font-bold mb-8 text-center">Quick Inquiry Form</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-3">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#121214] border border-[#242428] rounded-lg px-4 py-3 text-[#F5F5F5] focus:border-[#FFFFFF] outline-none transition placeholder-[#868686]"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3">Phone</label>
                  <input 
                    type="tel" 
                    className="w-full bg-[#121214] border border-[#242428] rounded-lg px-4 py-3 text-[#F5F5F5] focus:border-[#FFFFFF] outline-none transition placeholder-[#868686]"
                    placeholder="Your phone number"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-3">Business Type</label>
                <select 
                  className="w-full bg-[#121214] border border-[#242428] rounded-lg px-4 py-3 text-[#F5F5F5] focus:border-[#FFFFFF] outline-none transition"
                >
                  <option value="">Select your business type</option>
                  <option value="coaching">Coaching Classes</option>
                  <option value="salon">Salon / Beauty</option>
                  <option value="restaurant">Restaurant / Café</option>
                  <option value="gym">Gym / Fitness</option>
                  <option value="clinic">Clinic / Healthcare</option>
                  <option value="shop">Retail Shop</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-3">Tell Us About Your Project</label>
                <textarea 
                  rows="4"
                  className="w-full bg-[#121214] border border-[#242428] rounded-lg px-4 py-3 text-[#F5F5F5] focus:border-[#FFFFFF] outline-none transition resize-none placeholder-[#868686]"
                  placeholder="What do you need? (e.g., online booking, menu display, service showcase)"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#FFFFFF] text-[#0B0B0C] rounded-lg py-3 font-semibold text-lg hover:bg-[#E8E8E8] transition-all duration-300 hover:shadow-lg"
              >
                Send Inquiry
              </button>
            </form>
          </div>

          <p className="text-center text-[#868686] text-sm mt-8">
            We'll respond within 2 hours. No spam, just genuine support for your business.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B0B0C] border-t border-[#242428] py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-lg font-bold mb-4">Code2Client</h3>
              <p className="text-[#B5B5B5] text-sm leading-relaxed">Building professional websites for local businesses to grow online and convert customers.</p>
              <p className="text-[#868686] text-xs mt-4">© 2026. All rights reserved. • Mumbai, India</p>
            </div>

            <div>
              <p className="text-sm font-bold mb-4">Solutions</p>
              <ul className="space-y-3 text-[#B5B5B5] text-sm">
                <li><button onClick={() => scrollToSection('demos')} className="hover:text-[#FFFFFF] transition">View Our Work</button></li>
                <li><button onClick={() => scrollToSection('pricing')} className="hover:text-[#FFFFFF] transition">Pricing Plans</button></li>
                <li><button onClick={() => scrollToSection('process')} className="hover:text-[#FFFFFF] transition">Our Process</button></li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-bold mb-4">Company</p>
              <ul className="space-y-3 text-[#B5B5B5] text-sm">
                <li><button onClick={() => scrollToSection('demos')} className="hover:text-[#FFFFFF] transition">About Us</button></li>
                <li><a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-[#FFFFFF] transition">Contact Us</a></li>
                <li><a href="mailto:roshanbarve29@gmail.com" className="hover:text-[#FFFFFF] transition">Get In Touch</a></li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-bold mb-4">Connect</p>
              <ul className="space-y-3 text-[#B5B5B5] text-sm">
                <li><a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#FFFFFF] transition">
                  <MessageCircle size={16} /> WhatsApp
                </a></li>
                <li><a href="tel:+918600333251" className="flex items-center gap-2 hover:text-[#FFFFFF] transition">
                  <Phone size={16} /> Call Us
                </a></li>
                <li><a href="mailto:roshanbarve29@gmail.com" className="flex items-center gap-2 hover:text-[#FFFFFF] transition">
                  <Mail size={16} /> Email
                </a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#242428] pt-8 flex flex-col md:flex-row justify-between items-center text-[#868686] text-xs">
            <p>Trusted by 50+ local businesses across India</p>
            <p>Fast • Affordable • Professional • Results-Driven</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <a 
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setShowWhatsappTooltip(true)}
          onMouseLeave={() => setShowWhatsappTooltip(false)}
          className="w-16 h-16 bg-gradient-to-br from-[#FFFFFF] to-[#E8E8E8] text-[#0B0B0C] rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 group"
        >
          <MessageCircle size={28} className="group-hover:scale-125 transition-transform" />
        </a>
        
        {/* Tooltip */}
        {showWhatsappTooltip && (
          <div className="absolute right-full mr-3 bottom-1/2 transform translate-y-1/2 px-4 py-2 bg-[#0B0B0C] text-[#F5F5F5] text-sm font-medium rounded-lg whitespace-nowrap border border-[#242428] shadow-lg">
            Chat with us
            <div className="absolute left-full top-1/2 transform -translate-y-1/2 w-2 h-2 bg-[#0B0B0C] border-r border-b border-[#242428]" style={{transform: 'translate(-1px, -50%) rotate(45deg)'}}></div>
          </div>
        )}
      </div>
    </div>
  );
}
