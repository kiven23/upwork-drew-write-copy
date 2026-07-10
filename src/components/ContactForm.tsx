/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Mail, Check, MessageSquare } from 'lucide-react';
import { PricingPlan } from '../types';

interface ContactFormProps {
  selectedPlan: PricingPlan | null;
  portraitPath: string;
}

export default function ContactForm({ selectedPlan, portraitPath }: ContactFormProps) {
  // Form states
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [website, setWebsite] = useState('');
  const [callOption, setCallOption] = useState<'yes' | 'email'>('yes');
  const [helpText, setHelpText] = useState('');
  const [notes, setNotes] = useState('');
  
  // Submission states
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Pre-fill query if user clicks subscribe in pricing
  useEffect(() => {
    if (selectedPlan) {
      setHelpText(
        `Hey Drew! I want to subscribe to the ${selectedPlan.name} Copywriting Subscription (${selectedPlan.price}/month). Let's get onboarded and set up my Trello board as soon as possible!`
      );
    }
  }, [selectedPlan]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!firstName.trim()) newErrors.firstName = 'First name is required';
    if (!lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!email.trim() || !email.includes('@')) newErrors.email = 'Please provide a valid email';
    if (!company.trim()) newErrors.company = 'Company name is required';
    if (!website.trim()) newErrors.website = 'Website URL is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="w-full bg-[#d2e5be] py-16 md:py-24 px-4 border-b-4 border-black">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Drew Portrait & Note */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left bg-white border-4 border-black rounded-[28px] p-6 md:p-8 shadow-[6px_6px_0px_0px_#000]">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-black overflow-hidden shadow-[4px_4px_0px_0px_#000] mb-6">
            <img 
              src={portraitPath} 
              alt="Drew smiling headshot" 
              className="w-full h-full object-cover scale-110"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <h3 className="font-display font-extrabold text-xl uppercase text-black mb-3">
            Send me a message
          </h3>
          <p className="font-sans font-bold text-sm text-black/85 leading-relaxed">
            Please fill out this quick form, and I'll reach out to you within 24 hours. Talk soon!
          </p>
          <span className="font-display font-black text-[#eb4444] text-base mt-4 block">
            - Drew
          </span>
        </div>
        
        {/* Right Column: Intake Form / Success Box */}
        <div className="lg:col-span-7 bg-white border-4 border-black rounded-[32px] p-6 md:p-10 shadow-[8px_8px_0px_0px_#000]">
          {isSubmitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center border-4 border-black shadow-[3px_3px_0px_0px_#000] mx-auto mb-6">
                <Check className="w-8 h-8 stroke-[4]" />
              </div>
              
              <h3 className="font-display font-black text-2xl uppercase text-black mb-4">
                Awesome! Talk soon!
              </h3>
              
              <div className="font-sans text-sm md:text-base font-semibold text-black/85 space-y-4 mb-8 leading-relaxed max-w-md mx-auto">
                <p>
                  Thanks for reaching out, <span className="text-emerald-700 font-extrabold">{firstName}</span>!
                </p>
                <p>
                  I've received your copywriting details for <span className="underline">{company}</span>. I'll read through your answers and email you back at <span className="text-blue-700 font-bold underline">{email}</span> in less than 24 hours.
                </p>
                <p>
                  Let's make your marketing profitable!
                </p>
              </div>
              
              {/* Reset form button */}
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setFirstName('');
                  setLastName('');
                  setEmail('');
                  setCompany('');
                  setWebsite('');
                  setHelpText('');
                  setNotes('');
                }}
                className="bg-brand-yellow text-black px-6 py-2.5 font-display font-bold text-xs uppercase border-2 border-black shadow-[2px_2px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              
              {/* Names input row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-display font-bold text-xs uppercase text-black mb-1.5">
                    First Name <span className="text-[#eb4444] font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full bg-white border-2 border-black p-3 rounded-xl font-sans font-semibold text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/20 shadow-sm"
                    placeholder="Enter your first name"
                  />
                  {errors.firstName && (
                    <span className="text-xs text-[#eb4444] font-bold block mt-1">{errors.firstName}</span>
                  )}
                </div>
                <div>
                  <label className="block font-display font-bold text-xs uppercase text-black mb-1.5">
                    Last Name <span className="text-[#eb4444] font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full bg-white border-2 border-black p-3 rounded-xl font-sans font-semibold text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/20 shadow-sm"
                    placeholder="Enter your last name"
                  />
                  {errors.lastName && (
                    <span className="text-xs text-[#eb4444] font-bold block mt-1">{errors.lastName}</span>
                  )}
                </div>
              </div>

              {/* Email field */}
              <div>
                <label className="block font-display font-bold text-xs uppercase text-black mb-1.5">
                  Your Email <span className="text-[#eb4444] font-bold">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border-2 border-black p-3 rounded-xl font-sans font-semibold text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/20 shadow-sm"
                  placeholder="name@company.com"
                />
                {errors.email && (
                  <span className="text-xs text-[#eb4444] font-bold block mt-1">{errors.email}</span>
                )}
              </div>

              {/* Company & Website row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-display font-bold text-xs uppercase text-black mb-1.5">
                    Company or brand <span className="text-[#eb4444] font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-white border-2 border-black p-3 rounded-xl font-sans font-semibold text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/20 shadow-sm"
                    placeholder="e.g. Acme fintech"
                  />
                  {errors.company && (
                    <span className="text-xs text-[#eb4444] font-bold block mt-1">{errors.company}</span>
                  )}
                </div>
                <div>
                  <label className="block font-display font-bold text-xs uppercase text-black mb-1.5">
                    Website URL <span className="text-[#eb4444] font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="w-full bg-white border-2 border-black p-3 rounded-xl font-sans font-semibold text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/20 shadow-sm"
                    placeholder="https://company.com"
                  />
                  {errors.website && (
                    <span className="text-xs text-[#eb4444] font-bold block mt-1">{errors.website}</span>
                  )}
                </div>
              </div>

              {/* Meeting option radio */}
              <div>
                <label className="block font-display font-bold text-xs uppercase text-black mb-2.5">
                  Do you want to jump on a quick 15 minute call?
                </label>
                <div className="space-y-2 font-sans font-bold text-sm">
                  <label className="flex items-center gap-2.5 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="callOption"
                      checked={callOption === 'yes'}
                      onChange={() => setCallOption('yes')}
                      className="w-4.5 h-4.5 accent-emerald-500 cursor-pointer"
                    />
                    <span>Yes, pretty pls :)</span>
                  </label>
                  <label className="flex items-center gap-2.5 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="callOption"
                      checked={callOption === 'email'}
                      onChange={() => setCallOption('email')}
                      className="w-4.5 h-4.5 accent-emerald-500 cursor-pointer"
                    />
                    <span>Let's talk through email for now</span>
                  </label>
                </div>
              </div>

              {/* What do you need help with text area */}
              <div>
                <label className="block font-display font-bold text-xs uppercase text-black mb-1.5">
                  What do you need help with? Tell me what you're looking for. <span className="text-black/50 font-normal lowercase">(ideas, blogs, SEO, ads, etc.)</span>
                </label>
                <textarea
                  value={helpText}
                  onChange={(e) => setHelpText(e.target.value)}
                  rows={4}
                  className="w-full bg-white border-2 border-black p-3 rounded-xl font-sans font-semibold text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/20 shadow-sm"
                  placeholder="Specify what copy assets or subscription plan you need help with..."
                />
              </div>

              {/* Anything else text area */}
              <div>
                <label className="block font-display font-bold text-xs uppercase text-black mb-1.5">
                  Anything else you'd like to let me know?
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  className="w-full bg-white border-2 border-black p-3 rounded-xl font-sans font-semibold text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/20 shadow-sm"
                  placeholder="Any extra files, target audiences, or timeline requirements..."
                />
              </div>

              {/* Action Submit Button */}
              <div>
                <button
                  type="submit"
                  className="w-full bg-[#22c55e] text-black py-4 font-display font-extrabold text-sm md:text-base uppercase tracking-wider border-4 border-black rounded-xl shadow-[4px_4px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0px_0px_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-5 h-5 stroke-[2.5]" />
                  <span>Send Message</span>
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </section>
  );
}
