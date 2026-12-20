import React, { useState } from 'react';
import { X, Calendar } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { ViewingAppointment } from '../types';

export function BookingModal() {
  const { isBookingOpen, closeBooking, bookingProductName, submitAppointment } = useStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [salon, setSalon] = useState<ViewingAppointment['salon']>('Lahore Gulberg Salon');
  const [preferredDate, setPreferredDate] = useState('2025-05-24');
  const [notes, setNotes] = useState('');

  if (!isBookingOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitAppointment({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      salon,
      preferredDate,
      productName: bookingProductName || undefined,
      notes: notes.trim() || undefined,
    });
    setName('');
    setEmail('');
    setPhone('');
    setNotes('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-xs p-4 animate-fade-in"
      onClick={closeBooking}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
    >
      <div
        className="bg-surface-container-lowest border border-outline-variant rounded-xl max-w-lg w-full p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-outline-variant/60">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-primary mb-1">
              The Bridal & Private Atelier
            </p>
            <h2 id="booking-title" className="font-editorial text-[26px] leading-[32px] text-on-surface">
              Book Private Viewing
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close booking dialog"
            onClick={closeBooking}
            className="text-on-surface-variant hover:text-on-surface p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-5">
          {bookingProductName && (
            <div className="bg-surface-container-low border border-outline-variant/50 rounded-lg px-4 py-2.5 text-[13px] text-on-surface-variant">
              Requested piece:{' '}
              <span className="font-medium text-on-surface">{bookingProductName}</span>
            </div>
          )}

          <div>
            <label className="block text-[13px] font-medium text-on-surface mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ayesha Khan"
              className="w-full px-3.5 py-2.5 bg-surface border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-medium text-on-surface mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ayesha@example.com"
                className="w-full px-3.5 py-2.5 bg-surface border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-on-surface mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+92 300 5550192"
                className="w-full px-3.5 py-2.5 bg-surface border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-medium text-on-surface mb-1">
                Preferred Salon
              </label>
              <select
                value={salon}
                onChange={(e) => setSalon(e.target.value as ViewingAppointment['salon'])}
                className="w-full px-3.5 py-2.5 bg-surface border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary"
              >
                <option value="Lahore Gulberg Salon">Lahore Gulberg Salon</option>
                <option value="Karachi Clifton Salon">Karachi Clifton Salon</option>
                <option value="Islamabad F-7 Atelier">Islamabad F-7 Atelier</option>
              </select>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-on-surface mb-1">
                Preferred Date
              </label>
              <input
                type="date"
                required
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-surface border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary tabular-nums"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-on-surface mb-1">
              Consultation Notes (Optional)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Bridal suite styling, bespoke sizing, or gift inquiries..."
              className="w-full px-3.5 py-2.5 bg-surface border border-outline-variant rounded-lg text-[14px] text-on-surface focus:outline-none focus:border-primary resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-outline-variant/60">
            <button
              type="button"
              onClick={closeBooking}
              className="px-5 py-2.5 rounded-lg border border-outline-variant text-[13px] font-medium text-on-surface hover:bg-surface-container-low transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-on-surface text-surface text-[13px] font-medium hover:bg-secondary transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Confirm Appointment</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
