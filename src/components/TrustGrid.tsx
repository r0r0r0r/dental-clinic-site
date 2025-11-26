import { Clock, Tv, DollarSign, HeartPulse } from 'lucide-react';

export default function TrustGrid() {
  const features = [
    {
      icon: Clock,
      title: 'No-Wait Guarantee',
      description: 'Seen within 10 minutes or your exam is free',
      color: 'text-[#4A7C59]',
    },
    {
      icon: Tv,
      title: 'Netflix & Drill',
      description: 'Watch your favorite shows on ceiling-mounted TVs',
      color: 'text-[#FF6B6B]',
    },
    {
      icon: DollarSign,
      title: 'Transparent Billing',
      description: 'We verify insurance before you sit in the chair',
      color: 'text-[#2C3E50]',
    },
    {
      icon: HeartPulse,
      title: 'Sedation Options',
      description: 'Anxiety-free dentistry available',
      color: 'text-[#4A7C59]',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-[#2C3E50] mb-4">
          Why Patients Choose Lumina
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Experience dentistry done differently
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-[#FAFAFA] rounded-xl p-6 hover:shadow-xl transition-all transform hover:-translate-y-2 border border-gray-100"
              >
                <div className={`${feature.color} mb-4`}>
                  <Icon className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-bold text-[#2C3E50] mb-2">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
