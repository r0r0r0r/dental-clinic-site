import { useState } from 'react';
import { Calendar } from 'lucide-react';
import { SERVICE_OPTIONS } from '../constants/services';

import heroImage from '../assets/hero-smile.png';

interface HeroProps {
  onQuickBook: (serviceId: string, date: string) => void;
}

export default function Hero({ onQuickBook }: HeroProps) {
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  const handleCheckAvailability = () => {
    if (selectedService && selectedDate) {
      onQuickBook(selectedService, selectedDate);
    }
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <section className="relative bg-gradient-to-br from-[#FAFAFA] to-[#f0f4f3] py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-[#2C3E50] leading-tight mb-6">
              Dentistry You Actually Look Forward To
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Pain-free technology, transparent pricing, and same-day emergency appointments in your city
            </p>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-[#2C3E50] mb-4">Quick Booker</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    I need a...
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4A7C59] focus:border-transparent transition-all"
                  >
                    <option value="">Select a service</option>
                    {SERVICE_OPTIONS.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={minDate}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4A7C59] focus:border-transparent transition-all"
                    />
                    <Calendar className="absolute right-3 top-3.5 w-5 h-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <button
                  onClick={handleCheckAvailability}
                  disabled={!selectedService || !selectedDate}
                  className="w-full bg-[#4A7C59] text-white py-3 rounded-lg font-semibold hover:bg-[#3d6749] transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg"
                >
                  Check Availability
                </button>
              </div>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="relative h-full">
              <div className="aspect-square relative overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src={heroImage}
                  alt="Happy patient smiling"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

                <div className="relative z-10 flex flex-col justify-end h-full p-8 text-white">
                  <p className="text-2xl font-semibold">Happy, Healthy Smiles</p>
                  <p className="text-lg opacity-90 mt-2">Trusted by 5,000+ patients</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#FF6B6B] text-white px-6 py-4 rounded-2xl shadow-xl transform rotate-3 z-20">
                <p className="font-bold text-lg">Same-Day Emergency</p>
                <p className="text-sm">Available 7 Days/Week</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
