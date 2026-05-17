import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, Mail, ArrowRight, ExternalLink, Check } from 'lucide-react';

export default function RoshanWebStudio() {
  const [activeSection, setActiveSection] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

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
        isScrolled ? 'bg-[#121214] border-b border-[#242428]' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-semibold tracking-tight">Roshan Web Studio</div>
          
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('demos')} className="text-[#B5B5B5] hover:text-[#F5F5F5] transition text-sm">
              Demos
            </button>
            <button onClick={() => scrollToSection('pricing')} className="text-[#B5B5B5] hover:text-[#F5F5F5] transition text-sm">
              Pricing
            </button>
            <button onClick={() => scrollToSection('process')} className="text-[#B5B5B5] hover:text-[#F5F5F5] transition text-sm">
              Process
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-[#B5B5B5] hover:text-[#F5F5F5] transition text-sm">
              Contact
            </button>
          </div>

          <a 
            href={whatsappLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden md:block px-4 py-2 bg-[#FFFFFF] text-[#0B0B0C] rounded text-sm font-medium hover:bg-[#E8E8E8] transition"
          >
            WhatsApp Me
          </a>

          <button className="md:hidden text-[#FFFFFF]">☰</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">
            Websites that bring customers to your business.
          </h1>
          
          <p className="text-[#B5B5B5] text-lg md:text-xl mb-8 leading-relaxed">
            I build fast, mobile-friendly websites for local businesses with WhatsApp inquiry, Google map integration, and clean design.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a 
              href="#demos"
              onClick={() => scrollToSection('demos')}
              className="px-6 py-3 bg-[#FFFFFF] text-[#0B0B0C] rounded font-medium hover:bg-[#E8E8E8] transition flex items-center justify-center gap-2"
            >
              View Demo Websites <ArrowRight size={18} />
            </a>
            
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-[#FFFFFF] text-[#FFFFFF] rounded font-medium hover:bg-[#242428] transition flex items-center justify-center gap-2"
            >
              <MessageCircle size={18} /> Get Website on WhatsApp
            </a>
          </div>

          <p className="text-[#B5B5B5] text-sm">
            ⚡ Delivery in 2–3 days • 📱 Mobile-first • 💬 WhatsApp inquiries
          </p>
        </div>
      </section>

      {/* Demo Websites Section */}
      <section id="demos" className="py-20 px-6 bg-[#121214] border-t border-[#242428]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Demo Websites</h2>
          <p className="text-[#B5B5B5] mb-12">Explore examples of websites I've built for different business types.</p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Demo Card 1 */}
            <div className="bg-[#0B0B0C] border border-[#242428] rounded p-6 hover:border-[#FFFFFF] transition">
              <h3 className="text-xl font-semibold mb-2">Coaching Classes Landing Page</h3>
              <p className="text-[#B5B5B5] text-sm mb-4">Professional website for educational institutions</p>
              
              <ul className="mb-6 space-y-2">
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> Admissions inquiry form
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> WhatsApp + Call buttons
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> Timings + Google map
                </li>
              </ul>

              <div className="flex gap-3">
                <a 
                  href="https://demo-coaching.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 border border-[#FFFFFF] text-[#FFFFFF] text-sm rounded hover:bg-[#242428] transition text-center flex items-center justify-center gap-2"
                >
                  <ExternalLink size={16} /> Open Demo
                </a>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 bg-[#FFFFFF] text-[#0B0B0C] text-sm rounded font-medium hover:bg-[#E8E8E8] transition text-center flex items-center justify-center"
                >
                  Get Similar
                </a>
              </div>
            </div>

            {/* Demo Card 2 */}
            <div className="bg-[#0B0B0C] border border-[#242428] rounded p-6 hover:border-[#FFFFFF] transition">
              <h3 className="text-xl font-semibold mb-2">Salon & Beauty Studio Website</h3>
              <p className="text-[#B5B5B5] text-sm mb-4">Showcase services and book appointments online</p>
              
              <ul className="mb-6 space-y-2">
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> Services + price list
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> Appointment booking form
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> Gallery + reviews
                </li>
              </ul>

              <div className="flex gap-3">
                <a 
                  href="https://demo-salon.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 border border-[#FFFFFF] text-[#FFFFFF] text-sm rounded hover:bg-[#242428] transition text-center flex items-center justify-center gap-2"
                >
                  <ExternalLink size={16} /> Open Demo
                </a>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 bg-[#FFFFFF] text-[#0B0B0C] text-sm rounded font-medium hover:bg-[#E8E8E8] transition text-center flex items-center justify-center"
                >
                  Get Similar
                </a>
              </div>
            </div>

            {/* Demo Card 3 */}
            <div className="bg-[#0B0B0C] border border-[#242428] rounded p-6 hover:border-[#FFFFFF] transition">
              <h3 className="text-xl font-semibold mb-2">Restaurant / Café Website</h3>
              <p className="text-[#B5B5B5] text-sm mb-4">Drive orders and attract customers online</p>
              
              <ul className="mb-6 space-y-2">
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> Popular menu items
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> WhatsApp order button
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> Location + timings
                </li>
              </ul>

              <div className="flex gap-3">
                <a 
                  href="https://demo-restaurant.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 border border-[#FFFFFF] text-[#FFFFFF] text-sm rounded hover:bg-[#242428] transition text-center flex items-center justify-center gap-2"
                >
                  <ExternalLink size={16} /> Open Demo
                </a>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 bg-[#FFFFFF] text-[#0B0B0C] text-sm rounded font-medium hover:bg-[#E8E8E8] transition text-center flex items-center justify-center"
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple Pricing</h2>
          <p className="text-[#B5B5B5] mb-12">Choose the plan that fits your business needs.</p>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Starter Plan */}
            <div className="bg-[#121214] border border-[#242428] rounded p-6 hover:border-[#FFFFFF] hover:md:scale-105 hover:md:origin-center transition flex flex-col">
              <h3 className="text-xl font-semibold mb-2">Starter</h3>
              <p className="text-3xl font-bold mb-6">₹5,000</p>
              
              <ul className="mb-8 space-y-3 flex-grow">
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> 1-page website
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> WhatsApp + Call buttons
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> Mobile responsive
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> Delivery in 2–3 days
                </li>
              </ul>

              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-3 border border-[#FFFFFF] text-[#FFFFFF] rounded font-medium hover:bg-[#FFFFFF] hover:text-[#0B0B0C] transition text-center text-base"
              >
                Get Started
              </a>
            </div>

            {/* Standard Plan */}
            <div className="bg-[#121214] border border-[#242428] rounded p-6 hover:border-[#FFFFFF] hover:md:scale-105 hover:md:origin-center transition flex flex-col">
              <h3 className="text-xl font-semibold mb-2">Standard</h3>
              <p className="text-3xl font-bold mb-6">₹8,000</p>
              
              <ul className="mb-8 space-y-3 flex-grow">
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> Everything in Starter +
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> 3–5 pages
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> Contact form
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> Google map embed
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> Basic SEO
                </li>
              </ul>

              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-3 border border-[#FFFFFF] text-[#FFFFFF] rounded font-medium hover:bg-[#FFFFFF] hover:text-[#0B0B0C] transition text-center text-base"
              >
                Get Started
              </a>
            </div>

            {/* Premium Plan */}
            <div className="bg-[#121214] border border-[#242428] rounded p-6 hover:border-[#FFFFFF] hover:md:scale-105 hover:md:origin-center transition flex flex-col">
              <h3 className="text-xl font-semibold mb-2">Premium</h3>
              <p className="text-3xl font-bold mb-6">₹15,000+</p>
              
              <ul className="mb-8 space-y-3 flex-grow">
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> Everything in Standard +
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> Booking system / payment link
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> Monthly updates & support
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check size={16} className="text-[#FFFFFF]" /> Best for serious businesses
                </li>
              </ul>

              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-3 border border-[#FFFFFF] text-[#FFFFFF] rounded font-medium hover:bg-[#FFFFFF] hover:text-[#0B0B0C] transition text-center text-base"
              >
                Get Started
              </a>
            </div>
          </div>

          <div className="text-center border-t border-[#242428] pt-8">
            <p className="text-sm text-[#B5B5B5] mb-2">50% advance • 50% after final delivery</p>
            <p className="text-xs text-[#B5B5B5]">Pricing may vary based on requirements.</p>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 px-6 bg-[#121214] border-t border-[#242428]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">How It Works</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative">
              <div className="bg-[#0B0B0C] border border-[#242428] rounded p-6 text-center">
                <div className="w-12 h-12 bg-[#FFFFFF] text-[#0B0B0C] rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  1
                </div>
                <h3 className="text-lg font-semibold mb-2">Share Details on WhatsApp</h3>
                <p className="text-[#B5B5B5] text-sm">Photos, services, location, contact</p>
              </div>
              <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-[#242428]"></div>
            </div>

            <div className="relative">
              <div className="bg-[#0B0B0C] border border-[#242428] rounded p-6 text-center">
                <div className="w-12 h-12 bg-[#FFFFFF] text-[#0B0B0C] rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  2
                </div>
                <h3 className="text-lg font-semibold mb-2">I Build & Share Preview</h3>
                <p className="text-[#B5B5B5] text-sm">Within 24–48 hours</p>
              </div>
              <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-[#242428]"></div>
            </div>

            <div>
              <div className="bg-[#0B0B0C] border border-[#242428] rounded p-6 text-center">
                <div className="w-12 h-12 bg-[#FFFFFF] text-[#0B0B0C] rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  3
                </div>
                <h3 className="text-lg font-semibold mb-2">Website Goes Live</h3>
                <p className="text-[#B5B5B5] text-sm">Domain + hosting + final support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Me Section */}
      <section className="py-20 px-6 bg-[#0B0B0C] border-t border-[#242428]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Why Choose Me</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#121214] border border-[#242428] rounded p-6">
              <h3 className="text-lg font-semibold mb-2">Clean Modern Design</h3>
              <p className="text-[#B5B5B5] text-sm">Premium look with minimal UI that focuses on your business.</p>
            </div>

            <div className="bg-[#121214] border border-[#242428] rounded p-6">
              <h3 className="text-lg font-semibold mb-2">Fast Delivery</h3>
              <p className="text-[#B5B5B5] text-sm">Get your website live in 2–3 days without compromising quality.</p>
            </div>

            <div className="bg-[#121214] border border-[#242428] rounded p-6">
              <h3 className="text-lg font-semibold mb-2">Mobile-First</h3>
              <p className="text-[#B5B5B5] text-sm">Every website is optimized for phones where your customers browse.</p>
            </div>

            <div className="bg-[#121214] border border-[#242428] rounded p-6">
              <h3 className="text-lg font-semibold mb-2">Support After Delivery</h3>
              <p className="text-[#B5B5B5] text-sm">I'm here to help with updates and improvements.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-[#121214] border-t border-[#242428]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Ready to Get Started?</h2>
          <p className="text-[#B5B5B5] text-center mb-12">Let's create a website that brings customers to your business.</p>

          <div className="grid md:grid-cols-3 gap-4 mb-12">
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FFFFFF] text-[#0B0B0C] rounded p-6 text-center hover:bg-[#E8E8E8] transition"
            >
              <MessageCircle size={28} className="mx-auto mb-3" />
              <p className="font-semibold">WhatsApp Message</p>
            </a>

            <a 
              href="tel:+918600333251"
              className="border border-[#FFFFFF] text-[#FFFFFF] rounded p-6 text-center hover:bg-[#242428] transition"
            >
              <Phone size={28} className="mx-auto mb-3" />
              <p className="font-semibold">+91 8600 333 251</p>
            </a>

            <a 
              href="mailto:roshanbarve29@gmail.com"
              className="border border-[#FFFFFF] text-[#FFFFFF] rounded p-6 text-center hover:bg-[#242428] transition"
            >
              <Mail size={28} className="mx-auto mb-3" />
              <p className="font-semibold">Email</p>
            </a>
          </div>

          <form className="bg-[#0B0B0C] border border-[#242428] rounded p-8 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input 
                type="text" 
                className="w-full bg-[#121214] border border-[#242428] rounded px-4 py-2 text-[#F5F5F5] focus:border-[#FFFFFF] outline-none transition"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Phone</label>
              <input 
                type="tel" 
                className="w-full bg-[#121214] border border-[#242428] rounded px-4 py-2 text-[#F5F5F5] focus:border-[#FFFFFF] outline-none transition"
                placeholder="Your phone number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Business Type</label>
              <select 
                className="w-full bg-[#121214] border border-[#242428] rounded px-4 py-2 text-[#F5F5F5] focus:border-[#FFFFFF] outline-none transition"
              >
                <option value="">Select your business</option>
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
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea 
                rows="4"
                className="w-full bg-[#121214] border border-[#242428] rounded px-4 py-2 text-[#F5F5F5] focus:border-[#FFFFFF] outline-none transition resize-none"
                placeholder="Tell me about your requirements"
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full bg-[#FFFFFF] text-[#0B0B0C] rounded py-2 font-medium hover:bg-[#E8E8E8] transition"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B0B0C] border-t border-[#242428] py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-lg font-semibold mb-2">Roshan Web Studio</h3>
              <p className="text-[#B5B5B5] text-sm">Available for new projects</p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3">Quick Links</p>
              <ul className="space-y-2 text-[#B5B5B5] text-sm">
                <li><button onClick={() => scrollToSection('demos')} className="hover:text-[#FFFFFF] transition">Demos</button></li>
                <li><button onClick={() => scrollToSection('pricing')} className="hover:text-[#FFFFFF] transition">Pricing</button></li>
                <li><button onClick={() => scrollToSection('process')} className="hover:text-[#FFFFFF] transition">Process</button></li>
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3">Contact</p>
              <ul className="space-y-2 text-[#B5B5B5] text-sm">
                <li><a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-[#FFFFFF] transition">WhatsApp</a></li>
                <li><a href="tel:+918600333251" className="hover:text-[#FFFFFF] transition">+91 8600 333 251</a></li>
                <li><a href="mailto:roshanbarve29@gmail.com" className="hover:text-[#FFFFFF] transition">roshanbarve29@gmail.com</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#242428] pt-8 text-center text-[#B5B5B5] text-sm">
            <p>© 2026 Roshan Web Studio. All rights reserved. • Mumbai</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#FFFFFF] text-[#0B0B0C] rounded-full flex items-center justify-center shadow-lg hover:bg-[#E8E8E8] transition z-40"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
}
