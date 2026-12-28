/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { WEDDING_EVENTS, WEDDING_DETAILS } from '../lib/wedding-data';
import { Send, CheckCircle2, Heart } from 'lucide-react';

interface RSVPFormProps {
  onClose?: () => void;
}

export const RSVPForm: React.FC<RSVPFormProps> = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    guestCount: '1',
    attendance: 'attending',
    selectedFunctions: WEDDING_EVENTS.map((e) => e.titleHindi),
    message: '',
    targetContact: WEDDING_DETAILS.contacts[0].phone,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleFunctionToggle = (titleHindi: string) => {
    setFormData((prev) => {
      const exists = prev.selectedFunctions.includes(titleHindi);
      if (exists) {
        return { ...prev, selectedFunctions: prev.selectedFunctions.filter((f) => f !== titleHindi) };
      } else {
        return { ...prev, selectedFunctions: [...prev.selectedFunctions, titleHindi] };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      return;
    }

    const statusText = formData.attendance === 'attending' ? '✅ Attending with joy' : '❌ Unable to attend (Sending Best Wishes)';
    const funcsText = formData.selectedFunctions.join(', ');

    const whatsappMessage = `*RSVP — DevDeep Wedding*%0A%0A*Guest Name:* ${encodeURIComponent(formData.name)}%0A*Phone:* ${encodeURIComponent(formData.phone)}%0A*Guests Count:* ${encodeURIComponent(formData.guestCount)}%0A*Status:* ${encodeURIComponent(statusText)}%0A*Functions:* ${encodeURIComponent(funcsText)}%0A*Message:* ${encodeURIComponent(formData.message || 'Heartiest congratulations to Dewanshu & Deepika!')}`;

    const whatsappUrl = `https://wa.me/91${formData.targetContact}?text=${whatsappMessage}`;

    window.open(whatsappUrl, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="rsvp" className="py-24 bg-transparent relative px-4">
      <div className="max-w-3xl mx-auto bg-[#FAEDDD]/35 backdrop-blur-[3px] border border-[#C4A46A]/70 rounded-3xl p-8 sm:p-12 relative">
        <div className="text-center mb-10">
          <div className="text-xs uppercase tracking-[0.3em] font-semibold text-[#641F32] mb-2">
            Your Presence Matters
          </div>
          <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#641F32]">
            RSVP &amp; Blessings
          </h2>
          <div className="font-hindi text-xl text-[#8C6D36] font-semibold mt-2">
            आपकी उपस्थिति हमारे लिए सौभाग्य की बात होगी।
          </div>
        </div>

        {submitted ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-[#641F32]/10 text-[#641F32] rounded-full mb-6">
              <CheckCircle2 className="w-12 h-12 text-[#641F32]" />
            </div>
            <h3 className="font-serif-display text-3xl font-bold text-[#641F32] mb-3">
              Thank You, {formData.name}!
            </h3>
            <p className="text-base text-[#262220] mb-6">
              Your RSVP message has been prepared for WhatsApp. We look forward to celebrating together in Jodhpur!
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="px-6 py-3 bg-[#641F32] text-[#FAEDDD] rounded-xl font-medium cursor-pointer"
            >
              Submit Another Response
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-widest font-semibold text-[#641F32] mb-2">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Rajesh Kumar & Family"
                  className="w-full px-4 py-3 bg-[#FAEDDD]/65 border border-[#C4A46A]/65 rounded-xl text-[#262220] placeholder:text-[#262220]/45 focus:outline-none focus:ring-2 focus:ring-[#641F32]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest font-semibold text-[#641F32] mb-2">
                  Mobile Number (WhatsApp) *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="e.g. 9876543210"
                  className="w-full px-4 py-3 bg-[#FAEDDD]/65 border border-[#C4A46A]/65 rounded-xl text-[#262220] placeholder:text-[#262220]/45 focus:outline-none focus:ring-2 focus:ring-[#641F32]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-widest font-semibold text-[#641F32] mb-2">
                  Number of Guests Attending
                </label>
                <select
                  value={formData.guestCount}
                  onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                  className="w-full px-4 py-3 bg-[#FAEDDD]/65 border border-[#C4A46A]/65 rounded-xl text-[#262220] focus:outline-none focus:ring-2 focus:ring-[#641F32]"
                >
                  <option value="1">1 Person</option>
                  <option value="2">2 Persons</option>
                  <option value="3">3 Persons</option>
                  <option value="4">4+ Persons (Family)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest font-semibold text-[#641F32] mb-2">
                  Will You Attend?
                </label>
                <select
                  value={formData.attendance}
                  onChange={(e) => setFormData({ ...formData, attendance: e.target.value })}
                  className="w-full px-4 py-3 bg-[#FAEDDD]/65 border border-[#C4A46A]/65 rounded-xl text-[#262220] focus:outline-none focus:ring-2 focus:ring-[#641F32]"
                >
                  <option value="attending">Yes, Joyfully Attending</option>
                  <option value="unable">Unable to Attend (Sending Blessings)</option>
                </select>
              </div>
            </div>

            {formData.attendance === 'attending' && (
              <div>
                <label className="block text-xs uppercase tracking-widest font-semibold text-[#641F32] mb-2">
                  Select Functions You Will Attend
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#FAEDDD]/45 border border-[#C4A46A]/50 rounded-2xl p-4">
                  {WEDDING_EVENTS.map((event) => (
                    <label key={event.id} className="flex items-center gap-3 cursor-pointer text-sm font-hindi text-[#262220]">
                      <input
                        type="checkbox"
                        checked={formData.selectedFunctions.includes(event.titleHindi)}
                        onChange={() => handleFunctionToggle(event.titleHindi)}
                        className="w-4 h-4 accent-[#641F32] rounded border-[#C4A46A]"
                      />
                      <span>{event.titleHindi} ({event.dateHindi.split(',')[0]})</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs uppercase tracking-widest font-semibold text-[#641F32] mb-2">
                Send WhatsApp RSVP To
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WEDDING_DETAILS.contacts.map((contact, idx) => (
                  <label
                    key={idx}
                    className={`flex items-center justify-center gap-2 p-3 rounded-xl border cursor-pointer text-sm font-medium transition-colors ${
                      formData.targetContact === contact.phone
                        ? 'bg-[#641F32] text-[#FAEDDD] border-[#641F32]'
                        : 'bg-[#FAEDDD]/55 text-[#262220] border-[#C4A46A]/65'
                    }`}
                  >
                    <input
                      type="radio"
                      name="targetContact"
                      value={contact.phone}
                      checked={formData.targetContact === contact.phone}
                      onChange={() => setFormData({ ...formData, targetContact: contact.phone })}
                      className="hidden"
                    />
                    <span>{contact.name} ({contact.phone})</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest font-semibold text-[#641F32] mb-2">
                Personal Message / Wishes for Dewanshu &amp; Deepika
              </label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Write your blessings and warm wishes..."
                className="w-full px-4 py-3 bg-[#FAEDDD]/65 border border-[#C4A46A]/65 rounded-xl text-[#262220] placeholder:text-[#262220]/45 focus:outline-none focus:ring-2 focus:ring-[#641F32]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#641F32] hover:bg-[#461725] text-[#FAEDDD] rounded-xl font-medium tracking-wide transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer text-base"
            >
              <Send className="w-5 h-5 text-[#C4A46A]" />
              <span>Send RSVP via WhatsApp</span>
              <Heart className="w-4 h-4 text-[#C4A46A]" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
