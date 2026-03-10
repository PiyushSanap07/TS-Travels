import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane } from 'react-icons/fa';

const NewsletterCTA = () => {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const contentRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => { setEmail(''); setIsSubmitted(false); }, 3000);
    };

    return (
        <section className="py-20 relative overflow-hidden bg-brand-footer">
            {/* Subtle glow accents */}
            <div className="absolute top-20 left-20 w-56 h-56 bg-brand-primary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-20 w-56 h-56 bg-brand-primary/10 rounded-full blur-3xl" />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div ref={contentRef} className="text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Get Exclusive Travel Deals
                    </h2>
                    <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
                        Subscribe to our newsletter and receive special offers, travel tips, and destination guides
                    </p>

                    {!isSubmitted ? (
                        <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
                            <div className="flex flex-col sm:flex-row gap-3">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email address"
                                    required
                                    className="flex-1 px-6 py-4 rounded-full text-brand-text placeholder-brand-muted focus:outline-none focus:ring-4 focus:ring-brand-primary/30 text-base bg-white"
                                />
                                <motion.button
                                    type="submit"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-8 py-4 bg-brand-primary hover:bg-brand-primary-dark text-white font-bold rounded-full transition-colors duration-200 shadow-lg flex items-center justify-center gap-2 whitespace-nowrap"
                                >
                                    Subscribe <FaPaperPlane />
                                </motion.button>
                            </div>
                        </form>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white/10 border border-white/20 rounded-2xl p-8 max-w-xl mx-auto"
                        >
                            <div className="text-6xl mb-4">✅</div>
                            <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
                            <p className="text-white/70">Check your email for exclusive deals</p>
                        </motion.div>
                    )}

                    <p className="text-white/40 text-sm mt-6">
                        We respect your privacy. Unsubscribe anytime.
                    </p>
                </div>
            </div>
        </section>
    );

};

export default NewsletterCTA;
