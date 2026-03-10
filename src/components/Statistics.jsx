import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaGlobeAsia, FaStar, FaAward } from 'react-icons/fa';

const Statistics = () => {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    const [hasAnimated, setHasAnimated] = useState(false);
    const [counts, setCounts] = useState({ travelers: 0, destinations: 0, rating: 0, awards: 0 });

    const stats = [
        { id: 1, icon: <FaUsers className="text-5xl text-white" />, end: 10000, suffix: '+', label: 'Happy Travelers', key: 'travelers' },
        { id: 2, icon: <FaGlobeAsia className="text-5xl text-white" />, end: 50, suffix: '+', label: 'Destinations', key: 'destinations' },
        { id: 3, icon: <FaStar className="text-5xl text-white" />, end: 4.8, suffix: '/5', label: 'Average Rating', key: 'rating', decimals: 1 },
        { id: 4, icon: <FaAward className="text-5xl text-white" />, end: 15, suffix: '+', label: 'Awards Won', key: 'awards' },
    ];

    // IntersectionObserver triggers the count-up animation once visible
    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting && !hasAnimated) setHasAnimated(true); },
            { threshold: 0.3 }
        );
        observer.observe(section);
        return () => observer.disconnect();
    }, [hasAnimated]);

    // Pure JS count-up when section is visible
    useEffect(() => {
        if (!hasAnimated) return;
        stats.forEach((stat) => {
            const duration = 2000;
            const steps = 60;
            const increment = stat.end / steps;
            let current = 0;
            const interval = setInterval(() => {
                current += increment;
                if (current >= stat.end) {
                    current = stat.end;
                    clearInterval(interval);
                }
                setCounts(prev => ({
                    ...prev,
                    [stat.key]: stat.decimals ? parseFloat(current.toFixed(stat.decimals)) : Math.floor(current)
                }));
            }, duration / steps);
        });
    }, [hasAnimated]);

    return (
        <section ref={sectionRef} className="py-20 bg-brand-primary relative overflow-hidden">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div ref={headingRef} className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Achievements</h2>
                    <p className="text-xl text-white/80 max-w-2xl mx-auto">Numbers that speak for our excellence</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat) => (
                        <div key={stat.id} className="stat-card text-center group">
                            <motion.div whileHover={{ scale: 1.1, rotate: 5 }} transition={{ duration: 0.3 }} className="flex justify-center mb-4">
                                {stat.icon}
                            </motion.div>
                            <div className="text-5xl font-bold text-white mb-2">
                                {counts[stat.key].toLocaleString()}{stat.suffix}
                            </div>
                            <p className="text-lg text-white/80">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );

};

export default Statistics;
