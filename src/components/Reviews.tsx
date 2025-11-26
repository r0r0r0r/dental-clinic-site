import { Star, CheckCircle, Quote } from 'lucide-react';

export default function Reviews() {
    const reviews = [
        {
            name: 'Emily R.',
            role: 'Invisalign Patient',
            rating: 5,
            date: '2 weeks ago',
            content: "I was terrified of the dentist until I found Dr. Sarah. The 'Netflix & Drill' option is a game changer! I literally watched my favorite show and didn't feel a thing. My Invisalign results are incredible.",
            verified: true,
        },
        {
            name: 'Michael T.',
            role: 'Emergency Patient',
            rating: 5,
            date: '1 month ago',
            content: "Broke a tooth on a Sunday and they got me in within an hour. No judgment, just immediate relief. The transparent billing meant no surprise costs. Highly recommend!",
            verified: true,
        },
        {
            name: 'Jessica L.',
            role: 'Cosmetic Patient',
            rating: 5,
            date: '3 weeks ago',
            content: "The veneers look so natural! I can't stop smiling. The entire team made me feel special from the moment I walked in. It feels more like a spa than a dental clinic.",
            verified: true,
        },
    ];

    return (
        <section id="reviews" className="py-20 bg-[#f8fafc]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center space-x-2 mb-4">
                        <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                            ))}
                        </div>
                        <span className="text-xl font-bold text-[#2C3E50]">4.9/5</span>
                    </div>
                    <h2 className="text-4xl font-bold text-[#2C3E50] mb-4">
                        Loved by 5,000+ Patients
                    </h2>
                    <p className="text-gray-600 text-lg">
                        See why we're the highest-rated dental clinic in the city
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex space-x-1">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                    ))}
                                </div>
                                <span className="text-sm text-gray-400">{review.date}</span>
                            </div>

                            <div className="mb-6 flex-grow">
                                <Quote className="w-8 h-8 text-[#4A7C59]/20 mb-4" />
                                <p className="text-gray-600 leading-relaxed italic">"{review.content}"</p>
                            </div>

                            <div className="flex items-center pt-6 border-t border-gray-100">
                                <div className="w-10 h-10 bg-[#4A7C59]/10 rounded-full flex items-center justify-center text-[#4A7C59] font-bold text-lg mr-3">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <div className="flex items-center space-x-2">
                                        <h4 className="font-bold text-[#2C3E50]">{review.name}</h4>
                                        {review.verified && (
                                            <div className="flex items-center text-[#4A7C59] text-xs font-medium bg-[#4A7C59]/10 px-2 py-0.5 rounded-full">
                                                <CheckCircle className="w-3 h-3 mr-1" />
                                                Verified
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-sm text-gray-500">{review.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <button className="inline-flex items-center space-x-2 text-[#4A7C59] font-semibold hover:text-[#3d6749] transition-colors">
                        <span>Read all 500+ reviews on Google</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
}
