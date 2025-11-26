import { GraduationCap, Award, Heart, Play } from 'lucide-react';
import doctorImage from '../assets/doctor-sarah.png';
import clinicInterior from '../assets/clinic-interior.png';

export default function DoctorSection() {
  return (
    <section id="team" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-[#2C3E50] mb-12">Meet Dr. Sarah</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-[#4A7C59] to-[#2C3E50] rounded-3xl shadow-2xl overflow-hidden">
              <img
                src={doctorImage}
                alt="Dr. Sarah Chen, DDS"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-[#FF6B6B] text-white px-6 py-3 rounded-xl shadow-xl">
              <p className="font-bold">15+ Years Experience</p>
            </div>
          </div>

          <div>
            <div className="mb-8">
              <h3 className="text-3xl font-bold text-[#2C3E50] mb-4">
                Hi, I'm Dr. Sarah
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                I specialize in treating nervous patients and creating positive dental experiences.
                My goal is to change the way people think about going to the dentist.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                After 15 years of practice, I've learned that the best dentistry combines
                cutting-edge technology with genuine compassion. Every patient deserves to feel
                heard, understood, and cared for.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-4">
                <div className="bg-[#4A7C59]/10 p-3 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-[#4A7C59]" />
                </div>
                <div>
                  <h4 className="font-bold text-[#2C3E50] mb-1">Education</h4>
                  <p className="text-gray-600">Harvard School of Dental Medicine</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-[#4A7C59]/10 p-3 rounded-lg">
                  <Award className="w-6 h-6 text-[#4A7C59]" />
                </div>
                <div>
                  <h4 className="font-bold text-[#2C3E50] mb-1">Certifications</h4>
                  <p className="text-gray-600">Invisalign Diamond Provider, Sedation Certified</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-[#4A7C59]/10 p-3 rounded-lg">
                  <Heart className="w-6 h-6 text-[#4A7C59]" />
                </div>
                <div>
                  <h4 className="font-bold text-[#2C3E50] mb-1">Specialty</h4>
                  <p className="text-gray-600">Anxiety-free dentistry & cosmetic procedures</p>
                </div>
              </div>
            </div>

            <div className="bg-[#FAFAFA] rounded-xl p-6 border border-gray-100">
              <h4 className="font-bold text-[#2C3E50] mb-3">What to Expect at Your First Visit</h4>
              <div className="aspect-video relative rounded-lg overflow-hidden shadow-lg group cursor-pointer">
                <img
                  src={clinicInterior}
                  alt="Clinic Tour"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-[#4A7C59] ml-1" fill="#4A7C59" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold text-sm">Video Tour Coming Soon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
