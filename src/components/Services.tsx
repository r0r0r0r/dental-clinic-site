import { useState } from 'react';
import { Smile, Sparkles, Scissors } from 'lucide-react';
import generalCareImage from '../assets/general-care.png';
import surgicalCareImage from '../assets/surgical-care.png';
import invisalignBefore from '../assets/invisalign-before.png';
import invisalignAfter from '../assets/invisalign-after.png';

export default function Services() {
  const [activeTab, setActiveTab] = useState('general');
  const [sliderPosition, setSliderPosition] = useState(50);

  const tabs = [
    { id: 'general', label: 'General Care', icon: Smile },
    { id: 'cosmetic', label: 'Cosmetic', icon: Sparkles },
    { id: 'surgical', label: 'Surgical', icon: Scissors },
  ];

  const services = {
    general: [
      { name: 'Routine Cleanings', description: 'Professional teeth cleaning every 6 months' },
      { name: 'Dental Exams', description: 'Comprehensive oral health evaluation' },
      { name: 'Fillings', description: 'Tooth-colored composite restorations' },
      { name: 'Root Canals', description: 'Save infected teeth with gentle care' },
      { name: 'Crowns & Bridges', description: 'Restore damaged or missing teeth' },
    ],
    cosmetic: [
      { name: 'Teeth Whitening', description: 'Professional brightening treatment' },
      { name: 'Veneers', description: 'Transform your smile with porcelain shells' },
      { name: 'Invisalign', description: 'Clear aligners for straight teeth' },
      { name: 'Bonding', description: 'Fix chips and gaps quickly' },
    ],
    surgical: [
      { name: 'Extractions', description: 'Gentle tooth removal when necessary' },
      { name: 'Dental Implants', description: 'Permanent tooth replacement solution' },
      { name: 'Wisdom Teeth', description: 'Safe wisdom tooth removal' },
      { name: 'Gum Surgery', description: 'Periodontal health restoration' },
    ],
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-white to-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-[#2C3E50] mb-12">Our Services</h2>

        <div className="flex justify-center mb-8 border-b border-gray-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 font-semibold transition-all ${activeTab === tab.id
                    ? 'text-[#4A7C59] border-b-2 border-[#4A7C59]'
                    : 'text-gray-500 hover:text-gray-700'
                  }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <div className="space-y-4">
              {services[activeTab as keyof typeof services].map((service, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-5 shadow-md hover:shadow-xl transition-all border border-gray-100"
                >
                  <h3 className="text-xl font-bold text-[#2C3E50] mb-2">{service.name}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-xl border border-gray-100">
            {activeTab === 'cosmetic' && (
              <div>
                <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">
                  Before & After: Invisalign
                </h3>
                <div className="relative rounded-lg overflow-hidden bg-gray-100 h-80 group">
                  <div className="absolute inset-0">
                    <img
                      src={invisalignAfter}
                      alt="After Invisalign"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ width: `${sliderPosition}%` }}
                  >
                    <img
                      src={invisalignBefore}
                      alt="Before Invisalign"
                      className="absolute inset-0 w-full h-full object-cover max-w-none"
                      style={{ width: '100%' }} // Ensure image doesn't scale with container width
                    />
                  </div>

                  {/* Labels */}
                  <div className="absolute top-4 left-4 bg-black/50 text-white px-2 py-1 rounded text-sm font-semibold">BEFORE</div>
                  <div className="absolute top-4 right-4 bg-[#4A7C59]/80 text-white px-2 py-1 rounded text-sm font-semibold">AFTER</div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderPosition}
                    onChange={(e) => setSliderPosition(Number(e.target.value))}
                    className="absolute top-1/2 left-0 w-full -translate-y-1/2 z-10 opacity-0 cursor-col-resize h-full"
                  />
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-20 pointer-events-none"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
                      <div className="flex space-x-0.5">
                        <div className="w-0.5 h-4 bg-gray-400"></div>
                        <div className="w-0.5 h-4 bg-gray-400"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-center text-gray-600 mt-4 text-sm">
                  Drag the slider to see the transformation
                </p>
              </div>
            )}

            {activeTab === 'general' && (
              <div className="h-full flex flex-col">
                <div className="relative h-80 rounded-lg overflow-hidden shadow-md">
                  <img
                    src={generalCareImage}
                    alt="General Dental Care"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">Gentle & Thorough</h3>
                    <p className="opacity-90">Experience the most comfortable cleaning of your life.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'surgical' && (
              <div className="h-full flex flex-col">
                <div className="relative h-80 rounded-lg overflow-hidden shadow-md">
                  <img
                    src={surgicalCareImage}
                    alt="Surgical Dental Care"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">Advanced Technology</h3>
                    <p className="opacity-90">Minimally invasive procedures for faster recovery.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
