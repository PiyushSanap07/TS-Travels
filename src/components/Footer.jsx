import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const columnsRef = useRef(null);
    const bottomRef = useRef(null);

    const quickLinks = [
        { name: 'Home', path: '/' },
        { name: 'Packages', path: '/packages' },
        { name: 'Vehicles', path: '/vehicles' },
        { name: 'About Us', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    const socialLinks = [
        { icon: <FaFacebook />, href: '#', name: 'Facebook' },
        { icon: <FaTwitter />, href: '#', name: 'Twitter' },
        { icon: <FaInstagram />, href: '#', name: 'Instagram' },
        { icon: <FaLinkedin />, href: '#', name: 'LinkedIn' },
    ];

    return (
        <footer className="bg-brand-footer text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div ref={columnsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* Company Info */}
                    <div>
                        <h3 className="text-2xl font-bold mb-4">
                            <span className="text-white">TS</span>
                            <span className="text-india-saffron-400"> Travels</span>
                        </h3>
                        <p className="text-white/60 mb-5 text-sm leading-relaxed">
                            Your trusted partner for unforgettable journeys across India. Experience the magic of incredible destinations.
                        </p>
                        <div className="flex space-x-3">
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.name}
                                    href={social.href}
                                    whileHover={{ scale: 1.2, rotate: 5 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-primary transition-all duration-300 text-sm"
                                    aria-label={social.name}
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xs font-semibold mb-5 text-white/50 uppercase tracking-widest">Quick Links</h4>
                        <ul className="space-y-2.5">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="text-white/60 hover:text-brand-primary transition-colors duration-200 flex items-center group text-sm"
                                    >
                                        <span className="mr-2 group-hover:mr-3 transition-all duration-200 text-brand-primary">→</span>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-xs font-semibold mb-5 text-white/50 uppercase tracking-widest">Contact Info</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start">
                                <FaMapMarkerAlt className="mt-1 mr-3 text-brand-primary flex-shrink-0" />
                                <span className="text-white/60 text-sm leading-relaxed">
                                    123 Tourism Plaza, Connaught Place<br />
                                    New Delhi, India - 110001
                                </span>
                            </li>
                            <li className="flex items-center">
                                <FaPhone className="mr-3 text-brand-primary flex-shrink-0 text-sm" />
                                <span className="text-white/60 text-sm">+91 98765 43210</span>
                            </li>
                            <li className="flex items-center">
                                <FaEnvelope className="mr-3 text-brand-primary flex-shrink-0 text-sm" />
                                <span className="text-white/60 text-sm">info@tstravels.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-xs font-semibold mb-5 text-white/50 uppercase tracking-widest">Newsletter</h4>
                        <p className="text-white/60 mb-4 text-sm leading-relaxed">
                            Subscribe for special offers and travel tips!
                        </p>
                        <form className="flex flex-col space-y-2">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="px-4 py-2.5 rounded-lg bg-white/10 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-brand-primary text-sm"
                            />
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                className="px-4 py-2.5 bg-brand-primary hover:bg-brand-primary-dark text-white font-semibold rounded-lg transition-colors duration-200 text-sm"
                            >
                                Subscribe
                            </motion.button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div ref={bottomRef} className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/30">
                    <p>© {currentYear} TS Travels. All rights reserved.</p>
                    <div className="flex gap-5">
                        <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
