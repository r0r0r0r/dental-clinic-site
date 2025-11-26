import { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { SERVICE_OPTIONS } from '../constants/services';
import { generateTimeSlots, formatTime12Hour, formatDate } from '../utils/timeSlots';
import { Appointment, TimeSlot } from '../types';

interface BookingEngineProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedService?: string;
  preSelectedDate?: string;
}

export default function BookingEngine({
  isOpen,
  onClose,
  preSelectedService,
  preSelectedDate,
}: BookingEngineProps) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(preSelectedService || '');
  const [selectedDate, setSelectedDate] = useState(preSelectedDate || '');
  const [selectedTime, setSelectedTime] = useState('');
  const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    hasInsurance: false,
  });

  useEffect(() => {
    if (preSelectedService) setSelectedService(preSelectedService);
    if (preSelectedDate) setSelectedDate(preSelectedDate);
  }, [preSelectedService, preSelectedDate]);

  useEffect(() => {
    if (selectedDate && selectedService) {
      fetchAvailableSlots();
    }
  }, [selectedDate, selectedService]);

  const fetchAvailableSlots = async () => {
    if (!selectedDate || !selectedService) return;

    setLoading(true);
    try {
      const service = SERVICE_OPTIONS.find((s) => s.id === selectedService);
      if (!service) return;

      const date = new Date(selectedDate);
      const dayOfWeek = date.getDay();

      const { data: availability } = await supabase
        .from('availability_blocks')
        .select('*')
        .eq('day_of_week', dayOfWeek)
        .eq('is_active', true)
        .maybeSingle();

      const { data: blockedDate } = await supabase
        .from('blocked_dates')
        .select('*')
        .eq('blocked_date', selectedDate)
        .maybeSingle();

      if (blockedDate || !availability) {
        setAvailableSlots([]);
        return;
      }

      const { data: appointments } = await supabase
        .from('appointments')
        .select('appointment_time')
        .eq('appointment_date', selectedDate)
        .neq('status', 'cancelled');

      const bookedTimes = appointments?.map((apt) => apt.appointment_time) || [];

      const slots = generateTimeSlots(
        availability.start_time,
        availability.end_time,
        service.duration,
        bookedTimes
      );

      setAvailableSlots(slots);
    } catch (error) {
      console.error('Error fetching slots:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    const service = SERVICE_OPTIONS.find((s) => s.id === selectedService);
    if (!service) return;

    setLoading(true);
    try {
      const appointment: Appointment = {
        patient_name: formData.name,
        patient_email: formData.email,
        patient_phone: formData.phone,
        service_type: service.name,
        appointment_date: selectedDate,
        appointment_time: selectedTime,
        duration_minutes: service.duration,
        has_insurance: formData.hasInsurance,
        status: 'pending',
      };

      const { error } = await supabase.from('appointments').insert([appointment]);

      if (error) throw error;

      setShowConfetti(true);
      setTimeout(() => {
        setStep(4);
      }, 1000);
    } catch (error) {
      console.error('Error creating appointment:', error);
      alert('Failed to book appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetBooking = () => {
    setStep(1);
    setSelectedService('');
    setSelectedDate('');
    setSelectedTime('');
    setFormData({ name: '', email: '', phone: '', hasInsurance: false });
    setShowConfetti(false);
    onClose();
  };

  if (!isOpen) return null;

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                fontSize: `${Math.random() * 20 + 10}px`,
              }}
            >
              🎉
            </div>
          ))}
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-[#2C3E50]">Book Your Appointment</h2>
            <div className="flex items-center space-x-2 mt-2">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`h-2 w-12 rounded-full transition-all ${
                    s <= step ? 'bg-[#4A7C59]' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>
          <button onClick={resetBooking} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-4">
                <Calendar className="w-6 h-6 text-[#4A7C59]" />
                <h3 className="text-xl font-bold text-[#2C3E50]">Select Service & Date</h3>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Service Type
                </label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4A7C59] focus:border-transparent"
                >
                  <option value="">Choose a service</option>
                  {SERVICE_OPTIONS.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name} ({service.duration} min)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={minDate}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4A7C59] focus:border-transparent"
                />
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!selectedService || !selectedDate}
                className="w-full bg-[#4A7C59] text-white py-3 rounded-lg font-semibold hover:bg-[#3d6749] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Time Selection
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-4">
                <Clock className="w-6 h-6 text-[#4A7C59]" />
                <h3 className="text-xl font-bold text-[#2C3E50]">Choose Your Time</h3>
              </div>

              <div className="bg-[#FAFAFA] rounded-lg p-4 mb-4">
                <p className="text-sm text-gray-600">
                  <strong>Service:</strong>{' '}
                  {SERVICE_OPTIONS.find((s) => s.id === selectedService)?.name}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Date:</strong> {formatDate(new Date(selectedDate + 'T00:00:00'))}
                </p>
              </div>

              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#4A7C59] border-t-transparent mx-auto"></div>
                  <p className="text-gray-600 mt-4">Loading available times...</p>
                </div>
              ) : availableSlots.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-600">No available slots for this date.</p>
                  <button
                    onClick={() => setStep(1)}
                    className="mt-4 text-[#4A7C59] font-semibold hover:underline"
                  >
                    Choose a different date
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-3">
                  {availableSlots
                    .filter((slot) => slot.available)
                    .map((slot) => (
                      <button
                        key={slot.time}
                        onClick={() => setSelectedTime(slot.time)}
                        className={`py-3 px-4 rounded-lg font-semibold transition-all ${
                          selectedTime === slot.time
                            ? 'bg-[#4A7C59] text-white'
                            : 'bg-white border-2 border-gray-200 hover:border-[#4A7C59] text-gray-700'
                        }`}
                      >
                        {formatTime12Hour(slot.time)}
                      </button>
                    ))}
                </div>
              )}

              <div className="flex space-x-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!selectedTime}
                  className="flex-1 bg-[#4A7C59] text-white py-3 rounded-lg font-semibold hover:bg-[#3d6749] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-4">
                <User className="w-6 h-6 text-[#4A7C59]" />
                <h3 className="text-xl font-bold text-[#2C3E50]">Your Details</h3>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4A7C59] focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4A7C59] focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4A7C59] focus:border-transparent"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div className="bg-[#FAFAFA] rounded-lg p-4">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.hasInsurance}
                    onChange={(e) => setFormData({ ...formData, hasInsurance: e.target.checked })}
                    className="w-5 h-5 text-[#4A7C59] border-gray-300 rounded focus:ring-[#4A7C59]"
                  />
                  <span className="text-sm font-medium text-gray-700">I have dental insurance</span>
                </label>
                {formData.hasInsurance && (
                  <p className="text-xs text-gray-600 mt-2 ml-8">
                    Please bring your insurance card to your appointment
                  </p>
                )}
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!formData.name || !formData.email || !formData.phone || loading}
                  className="flex-1 bg-[#FF6B6B] text-white py-3 rounded-lg font-semibold hover:bg-[#ff5252] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Booking...' : 'Confirm Appointment'}
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center py-8">
              <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-[#2C3E50] mb-2">All Set!</h3>
              <p className="text-xl text-gray-600 mb-6">
                See you on {formatDate(new Date(selectedDate + 'T00:00:00'))} at{' '}
                {formatTime12Hour(selectedTime)}!
              </p>

              <div className="bg-[#FAFAFA] rounded-lg p-6 mb-6 text-left">
                <h4 className="font-bold text-[#2C3E50] mb-3">Appointment Details:</h4>
                <p className="text-sm text-gray-600 mb-1">
                  <strong>Service:</strong>{' '}
                  {SERVICE_OPTIONS.find((s) => s.id === selectedService)?.name}
                </p>
                <p className="text-sm text-gray-600 mb-1">
                  <strong>Date:</strong> {formatDate(new Date(selectedDate + 'T00:00:00'))}
                </p>
                <p className="text-sm text-gray-600 mb-1">
                  <strong>Time:</strong> {formatTime12Hour(selectedTime)}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Patient:</strong> {formData.name}
                </p>
              </div>

              <p className="text-sm text-gray-600 mb-6">
                A confirmation email has been sent to {formData.email}
              </p>

              <button
                onClick={resetBooking}
                className="bg-[#4A7C59] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#3d6749] transition-all"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
