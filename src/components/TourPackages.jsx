import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const TourPackages = ({ preview = false }) => {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    const filterRef = useRef(null);
    const [filter, setFilter] = useState('all');
    const [pkgLoading, setPkgLoading] = useState(false);
    const [packages, setPackages] = useState([
        { id: 1, name: 'Golden Triangle Tour', category: 'heritage', duration: '6 Days / 5 Nights', price: 15999, originalPrice: 22000, rating: 4.8, reviews: 124, image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=800&auto=format&fit=crop', highlights: ['Taj Mahal', 'Amber Fort', 'Qutub Minar'], status: 'active' },
        { id: 2, name: 'Kerala Backwaters', category: 'nature', duration: '5 Days / 4 Nights', price: 18500, originalPrice: 25000, rating: 4.9, reviews: 89, image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop', highlights: ['Houseboat Stay', 'Munnar Tea Gardens', 'Kovalam Beach'], status: 'active' },
        { id: 3, name: 'Goa Beach Escape', category: 'beach', duration: '4 Days / 3 Nights', price: 12999, originalPrice: 18000, rating: 4.7, reviews: 210, image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=800&auto=format&fit=crop', highlights: ['Candolim Beach', 'Water Sports', 'Night Markets'], status: 'active' },
        { id: 4, name: 'Manali Adventure', category: 'mountain', duration: '7 Days / 6 Nights', price: 22000, originalPrice: 30000, rating: 4.8, reviews: 156, image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=800&auto=format&fit=crop', highlights: ['Rohtang Pass', 'River Rafting', 'Solang Valley'], status: 'active' },
        { id: 5, name: 'Kashmir Paradise', category: 'mountain', duration: '6 Days / 5 Nights', price: 28000, originalPrice: 38000, rating: 4.9, reviews: 98, image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=800&auto=format&fit=crop', highlights: ['Dal Lake Shikara', 'Gulmarg Gondola', 'Pahalgam Valley'], status: 'active' },
        { id: 6, name: 'Rajasthan Royal', category: 'heritage', duration: '8 Days / 7 Nights', price: 32000, originalPrice: 45000, rating: 4.8, reviews: 143, image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800&auto=format&fit=crop', highlights: ['City Palace', 'Sam Sand Dunes', 'Mehrangarh Fort'], status: 'active' },
    ]);

    const filters = [
        { name: 'All Packages', value: 'all' },
        { name: 'Beach', value: 'beach' },
        { name: 'Mountain', value: 'mountain' },
        { name: 'Heritage', value: 'heritage' },
        { name: 'Adventure', value: 'adventure' },
    ];

    const filteredPackages = filter === 'all'
        ? packages
        : packages.filter(pkg => pkg.category === filter);

    return (
        <section id="packages" className="py-20 bg-brand-bg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div ref={headingRef} className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-brand-text mb-4">
                        Our Tour Packages
                    </h2>
                    <p className="text-xl text-brand-muted max-w-2xl mx-auto">
                        Handpicked experiences across India's most beautiful destinations
                    </p>
                </div>

                {/* Filter Buttons */}
                {!preview && (
                    <div ref={filterRef} className="flex flex-wrap gap-2 justify-center mb-10">
                        {filters.map((f) => (
                            <motion.button
                                key={f.value}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setFilter(f.value)}
                                className={`px-5 py-2 rounded-full font-medium text-sm transition-all duration-200 border ${filter === f.value
                                        ? 'bg-brand-primary text-white border-brand-primary shadow-sm'
                                        : 'bg-brand-card text-brand-muted border-brand-border hover:border-brand-primary hover:text-brand-primary'
                                    }`}
                            >
                                {f.name}
                            </motion.button>
                        ))}
                    </div>
                )}

                {/* Packages Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {pkgLoading ? (
                        [...Array(preview ? 3 : 6)].map((_, i) => (
                            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg animate-pulse">
                                <div className="h-64 bg-gray-200" />
                                <div className="p-6 space-y-3">
                                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                                </div>
                            </div>
                        ))
                    ) : (
                        (preview ? filteredPackages.slice(0, 3) : filteredPackages).map((pkg) => (
                            <motion.div
                                key={pkg.id}
                                whileHover={{ y: -15 }}
                                className="package-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group relative"
                            >
                                {/* Image */}
                                <div className="relative h-64 overflow-hidden">
                                    <motion.img
                                        src={pkg.image}
                                        alt={pkg.name}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-all duration-700"
                                        whileHover={{ scale: 1.15, filter: "brightness(1.1)" }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg">
                                        <span className="text-2xl">{pkg.emoji}</span>
                                    </div>
                                    <div className="absolute bottom-4 left-4">
                                        <span className="text-white/90 text-sm font-medium bg-india-blue-600/80 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg">
                                            {pkg.duration}
                                        </span>
                                    </div>

                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                                        <button className="px-8 py-3 bg-white text-india-blue-800 font-bold rounded-full shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                            Book Now
                                        </button>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 relative">
                                    <div className="absolute inset-0 bg-gradient-to-br from-india-blue-50/0 to-india-saffron-50/0 group-hover:from-india-blue-50/50 group-hover:to-india-saffron-50/50 transition-all duration-500 rounded-b-2xl" />

                                    <div className="relative z-10">
                                        <h3 className="text-2xl font-bold text-india-blue-800 mb-2 group-hover:text-india-blue-900 transition-colors">
                                            {pkg.name}
                                        </h3>
                                        <p className="text-gray-600 mb-4 group-hover:text-gray-700 transition-colors">{pkg.destinations}</p>

                                        <div className="flex items-center justify-between mt-6">
                                            <div>
                                                <p className="text-sm text-gray-500">Starting from</p>
                                                <p className="text-2xl font-bold text-india-saffron-600 group-hover:text-india-saffron-700 transition-colors">
                                                    {pkg.price}
                                                </p>
                                            </div>
                                            <motion.button
                                                whileHover={{ scale: 1.08, boxShadow: "0 10px 25px rgba(0, 86, 214, 0.3)" }}
                                                whileTap={{ scale: 0.95 }}
                                                className="px-6 py-2 bg-india-blue-600 text-white font-semibold rounded-full hover:bg-india-blue-700 transition-all duration-300 shadow-md"
                                            >
                                                View Details
                                            </motion.button>
                                        </div>
                                    </div>
                                </div>

                                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-india-saffron-300/50 transition-all duration-500 pointer-events-none" />
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
        </section>
    );
};

export default TourPackages;
