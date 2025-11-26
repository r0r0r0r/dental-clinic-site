import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#2C3E50] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 mt-1 text-[#4A7C59]" />
                <div>
                  <p className="font-semibold">Phone</p>
                  <a href="tel:5551234567" className="hover:text-[#4A7C59] transition-colors">
                    (555) 123-4567
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 mt-1 text-[#4A7C59]" />
                <div>
                  <p className="font-semibold">Email</p>
                  <a
                    href="mailto:hello@luminadental.com"
                    className="hover:text-[#4A7C59] transition-colors"
                  >
                    hello@luminadental.com
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 mt-1 text-[#4A7C59]" />
                <div>
                  <p className="font-semibold">Address</p>
                  <p className="text-gray-300">
                    123 Dental Street
                    <br />
                    Your City, ST 12345
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
              <Clock className="w-5 h-5 text-[#4A7C59]" />
              <span>Office Hours</span>
            </h3>
            <div className="space-y-2 text-gray-300">
              <div className="flex justify-between">
                <span className="font-semibold text-white">Monday - Friday</span>
                <span>9:00 AM - 5:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-white">Saturday</span>
                <span>10:00 AM - 2:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-white">Sunday</span>
                <span>Closed</span>
              </div>
              <div className="mt-4 p-3 bg-[#FF6B6B]/20 rounded-lg border border-[#FF6B6B]/30">
                <p className="text-sm font-semibold text-[#FF6B6B]">Emergency Services</p>
                <p className="text-sm text-gray-300">Available 24/7 - Call for details</p>
              </div>
            </div>
          </div>

          <div id="insurance">
            <h3 className="text-xl font-bold mb-4">Insurance</h3>
            <p className="text-gray-300 mb-3">We accept most major dental insurance plans:</p>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>• Delta Dental</li>
              <li>• Cigna</li>
              <li>• Aetna</li>
              <li>• MetLife</li>
              <li>• Guardian</li>
              <li>• And many more!</li>
            </ul>
            <p className="text-sm text-gray-400 mt-4">
              Not sure if we accept your plan? Call us and we'll verify your benefits before your
              visit.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-600 pt-8">
          <div className="aspect-video bg-gray-700 rounded-lg overflow-hidden mb-6">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019984193121!2d-122.41941568468226!3d37.77492797975903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sTwitter%20HQ!5e0!3m2!1sen!2sus!4v1234567890123"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Lumina Dental Studio Location"
            ></iframe>
          </div>
        </div>

        <div className="border-t border-gray-600 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© 2024 Lumina Dental Studio. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#privacy" className="hover:text-[#4A7C59] transition-colors">
              Privacy Policy
            </a>
            <a href="#hipaa" className="hover:text-[#4A7C59] transition-colors">
              HIPAA Compliance
            </a>
            <a href="#terms" className="hover:text-[#4A7C59] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
