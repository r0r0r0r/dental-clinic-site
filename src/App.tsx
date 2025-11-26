import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustGrid from './components/TrustGrid';
import Services from './components/Services';
import DoctorSection from './components/DoctorSection';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import BookingEngine from './components/BookingEngine';

function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preSelectedService, setPreSelectedService] = useState<string>();
  const [preSelectedDate, setPreSelectedDate] = useState<string>();

  const handleBookClick = () => {
    setBookingOpen(true);
  };

  const handleQuickBook = (serviceId: string, date: string) => {
    setPreSelectedService(serviceId);
    setPreSelectedDate(date);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onBookClick={handleBookClick} />
      <Hero onQuickBook={handleQuickBook} />
      <TrustGrid />
      <Services />
      <DoctorSection />
      <Reviews />
      <Footer />
      <BookingEngine
        isOpen={bookingOpen}
        onClose={() => {
          setBookingOpen(false);
          setPreSelectedService(undefined);
          setPreSelectedDate(undefined);
        }}
        preSelectedService={preSelectedService}
        preSelectedDate={preSelectedDate}
      />
    </div>
  );
}

export default App;
