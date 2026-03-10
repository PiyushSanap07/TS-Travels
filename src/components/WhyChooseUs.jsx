import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaHeadset, FaMapMarkedAlt, FaUsers } from 'react-icons/fa';

const WhyChooseUs = () => {
    const headingRef = useRef(null);
    const gridRef = useRef(null);

    const features = [
        {
            id: 1,
            icon: <FaCheckCircle className="text-5xl text-brand-primary" />,
            title: 'Best Price Guarantee',
            description: 'We offer the most competitive prices for all our tour packages without compromising quality.',
        },
        {
            id: 2,
            icon: <FaHeadset className="text-5xl text-brand-primary" />,
            title: '24/7 Support',
            description: 'Our dedicated team is available round the clock to assist you throughout your journey.',
        },
        {
            id: 3,
            icon: <FaMapMarkedAlt className="text-5xl text-brand-primary" />,
            title: 'Custom Itineraries',
            description: 'Personalized travel plans tailored to your preferences and requirements.',
        },
        {
            id: 4,
            icon: <FaUsers className="text-5xl text-brand-primary" />,
            title: 'Trusted by 10,000+ Travelers',
            description: 'Join thousands of satisfied travelers who have experienced India with us.',
        },
    ];

    return (
        <section id="about" className="py-20 bg-brand-bg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div ref={headingRef} className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-brand-text mb-4">
                        Why Choose Us
                    </h2>
                    <p className="text-xl text-brand-muted max-w-2xl mx-auto">
                        Your trusted partner for unforgettable journeys across India
                    </p>
                </div>

                {/* Features Grid */}
                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature) => (
                        <motion.div
                            key={feature.id}
                            whileHover={{ y: -5 }}
                            className="bg-brand-card p-8 rounded-2xl shadow-sm hover:shadow-md border border-brand-border transition-all duration-300 text-center group"
                        >
                            <motion.div
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                transition={{ duration: 0.3 }}
                                className="flex justify-center mb-4"
                            >
                                {feature.icon}
                            </motion.div>
                            <h3 className="text-lg font-bold text-brand-text mb-3 group-hover:text-brand-primary transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-brand-muted text-sm leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );

};

export default WhyChooseUs;
