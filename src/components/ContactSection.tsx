import React, { useState } from 'react';
import { Phone, MapPin, Send, CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const ContactSection: React.FC = () => {
  const { showToast } = useShop();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Product & Fabric Availability');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      showToast('Please fill in your name, contact phone, and message', 'error');
      return;
    }

    setSubmitted(true);
    showToast('Your message has been sent to Sayar Store team!', 'success');
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-white border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-[#FAF4EB] text-[#8C6D2B] border border-[#E8DFC8] mb-3">
            <Sparkles className="w-3 h-3 text-[#A47E38]" />
            <span>Get in Touch</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#141414]">
            Connect with Sayar Store
          </h2>
          <p className="text-sm sm:text-base text-[#6B655D] mt-2">
            Have questions about specific silk patterns, sizes in stock, or planning a group wedding visit? Send us a message or call our Nagaon store.
          </p>
        </div>

        {/* 2-Column Contact Info and Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & Quick Call */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FAF7F2] p-8 rounded-3xl border border-[#E8E2D9] space-y-6">
              <h3 className="font-editorial text-2xl font-bold text-[#141414]">
                Store Contact Information
              </h3>
              
              <div className="space-y-4">
                {/* Phone */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-[#E8E2D9]">
                  <div className="w-10 h-10 rounded-xl bg-[#141414] text-[#C5A059] flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#7A7368]">
                      Store Helpline
                    </p>
                    <a
                      href="tel:09395503674"
                      className="text-lg font-bold text-[#141414] hover:text-[#8C6D2B] transition-colors block mt-0.5"
                    >
                      093955 03674
                    </a>
                    <p className="text-[11px] text-[#8C8377] mt-0.5">
                      Call for instant stock check & in-store sizing
                    </p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-[#E8E2D9]">
                  <div className="w-10 h-10 rounded-xl bg-[#141414] text-[#C5A059] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#7A7368]">
                      Store Address
                    </p>
                    <p className="text-sm font-semibold text-[#141414] mt-0.5">
                      Sayar Store
                    </p>
                    <p className="text-xs text-[#554F46] leading-relaxed mt-0.5">
                      Haibargaon, Daccapatty<br />
                      Nagaon, Assam 782001
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#EFE8DE] border border-[#DDD4C5] text-xs text-[#554F46] space-y-1">
                <p className="font-bold text-[#141414] flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-[#8C6D2B]" />
                  <span>Personal Shopping & Sizing Consultation</span>
                </p>
                <p className="text-[11px] leading-relaxed text-[#6B655D]">
                  Visiting from outside Nagaon? Call ahead so our staff can keep selected silk sarees or kurtas ready for your trial.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 bg-[#FAF7F2] p-8 sm:p-10 rounded-3xl border border-[#E8E2D9] shadow-sm">
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#141414]">
                  Message Sent Successfully!
                </h3>
                <p className="text-sm text-[#554F46] max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out, <strong>{name}</strong>. Our team at Sayar Store (Haibargaon, Nagaon) will review your query regarding <em>{inquiryType}</em> and get back to you shortly.
                </p>
                <button
                  onClick={handleReset}
                  className="mt-4 px-6 py-2.5 rounded-full bg-[#141414] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#2C2925] transition-all cursor-pointer"
                  id="contact-send-another-btn"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-editorial text-2xl font-bold text-[#141414] mb-2">
                  Send a Direct Inquiry
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Nilakshi Goswami"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E8E2D9] focus:ring-2 focus:ring-[#C5A059] text-xs sm:text-sm text-[#141414]"
                      id="contact-name-input"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 093955 03674"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E8E2D9] focus:ring-2 focus:ring-[#C5A059] text-xs sm:text-sm text-[#141414]"
                      id="contact-phone-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.name@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E8E2D9] focus:ring-2 focus:ring-[#C5A059] text-xs sm:text-sm text-[#141414]"
                      id="contact-email-input"
                    />
                  </div>

                  {/* Inquiry Type */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                      Inquiry Topic
                    </label>
                    <select
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E8E2D9] focus:ring-2 focus:ring-[#C5A059] text-xs sm:text-sm text-[#141414]"
                      id="contact-topic-select"
                    >
                      <option value="Product & Fabric Availability">Product & Fabric Availability</option>
                      <option value="Bridal & Festive Bulk Order">Bridal & Festive Bulk Order</option>
                      <option value="Custom Alteration & Sizing">Custom Alteration & Sizing</option>
                      <option value="Store Visit & Appointment">Store Visit & Appointment</option>
                      <option value="General Feedback">General Feedback</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                    Your Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what size, color, or specific dress style you are looking for..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E8E2D9] focus:ring-2 focus:ring-[#C5A059] text-xs sm:text-sm text-[#141414]"
                    id="contact-message-textarea"
                  />
                </div>

                {/* Submit */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#141414] text-white hover:bg-[#C5A059] hover:text-[#141414] text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer"
                    id="contact-submit-btn"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
