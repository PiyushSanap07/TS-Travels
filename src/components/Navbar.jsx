import React, { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';

const NAV_LINKS = [
    { name: 'Home', path: '/' },
    { name: 'Packages', path: '/packages' },
    { name: 'Vehicles', path: '/vehicles' },
    { name: 'Book Ride', path: '/booking' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
];

// ── colours from brand palette ──────────────────────────────────────────────
const COLOR = {
    teal: '#156879',
    lime: '#C5D033',
    dark: '#0B2027',
    white: '#ffffff',
    whiteCard: 'rgba(255,255,255,0.97)',
};

export default function Navbar() {
    const location = useLocation();
    const ref = useRef(null);
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [hovered, setHovered] = useState(null);

    // Close mobile menu on route change
    React.useEffect(() => { setMobileOpen(false); }, [location]);

    useMotionValueEvent(scrollY, 'change', (latest) => {
        setScrolled(latest > 80);
    });

    return (
        <div className="fixed inset-x-0 top-0 z-[9999] w-full">

            {/* ── Desktop nav ──────────────────────────────────────────────── */}
            <motion.div
                ref={ref}
                animate={scrolled ? {
                    width: '72%',
                    maxWidth: '960px',
                    marginTop: '12px',
                    borderRadius: '9999px',
                    paddingTop: '10px',
                    paddingBottom: '10px',
                    paddingLeft: '28px',
                    paddingRight: '28px',
                    backgroundColor: COLOR.whiteCard,
                    boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
                } : {
                    width: '100%',
                    maxWidth: '100%',
                    marginTop: '0px',
                    borderRadius: '0px',
                    paddingTop: '18px',
                    paddingBottom: '18px',
                    paddingLeft: '32px',
                    paddingRight: '32px',
                    backgroundColor: 'rgba(255,255,255,0)',
                    boxShadow: 'none',
                }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="mx-auto hidden lg:flex flex-row items-center justify-between"
            >
                {/* Logo */}
                <Link to="/" className="flex items-center shrink-0 mr-6">
                    <span style={{ color: scrolled ? COLOR.dark : COLOR.white }}
                        className="font-bold text-xl transition-colors duration-300">
                        TS
                    </span>
                    <span style={{ color: COLOR.lime }} className="font-bold text-xl"> Travels</span>
                </Link>

                {/* Links */}
                <div
                    onMouseLeave={() => setHovered(null)}
                    className="flex flex-1 items-center justify-center space-x-1 text-sm font-medium"
                >
                    {NAV_LINKS.map((link, idx) => {
                        const isActive = location.pathname === link.path;
                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                onMouseEnter={() => setHovered(idx)}
                                onMouseLeave={() => setHovered(null)}
                                style={{
                                    color: hovered === idx
                                        ? COLOR.teal
                                        : scrolled
                                            ? (isActive ? COLOR.teal : COLOR.dark)
                                            : (isActive ? COLOR.lime : COLOR.white),
                                }}
                                className="relative px-3 py-2 font-semibold transition-colors duration-200"
                            >
                                <span className="relative z-20">{link.name}</span>
                                <span
                                    style={{
                                        transform: (hovered === idx || isActive) ? 'scaleX(1)' : 'scaleX(0)',
                                        backgroundColor: scrolled ? COLOR.teal : COLOR.lime,
                                    }}
                                    className="absolute bottom-0 left-0 h-0.5 w-full origin-left transition-transform duration-300 rounded-full"
                                />
                            </Link>
                        );
                    })}
                </div>

                {/* CTA */}
                <Link
                    to="/booking"
                    style={{
                        backgroundColor: scrolled ? COLOR.teal : COLOR.white,
                        color: scrolled ? COLOR.white : COLOR.dark,
                    }}
                    className="px-5 py-2 rounded-full text-sm font-bold shrink-0 hover:-translate-y-0.5 transition-all duration-200 shadow-md"
                >
                    Book Now
                </Link>
            </motion.div>

            {/* ── Mobile nav ───────────────────────────────────────────────── */}
            <motion.div
                animate={scrolled ? {
                    backgroundColor: COLOR.whiteCard,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.10)',
                    paddingTop: '10px',
                    paddingBottom: '10px',
                } : {
                    backgroundColor: 'rgba(255,255,255,0)',
                    boxShadow: 'none',
                    paddingTop: '14px',
                    paddingBottom: '14px',
                }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="relative z-50 flex lg:hidden w-full flex-col items-center justify-between px-4"
            >
                {/* Mobile header row */}
                <div className="flex w-full items-center justify-between">
                    <Link to="/" className="flex items-center">
                        <span style={{ color: scrolled ? COLOR.dark : COLOR.white }}
                            className="font-bold text-xl transition-colors duration-300">
                            TS
                        </span>
                        <span style={{ color: COLOR.lime }} className="font-bold text-xl"> Travels</span>
                    </Link>

                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        style={{ color: scrolled ? COLOR.dark : COLOR.white }}
                        className="p-2"
                        aria-label="Toggle menu"
                    >
                        <motion.div
                            animate={mobileOpen ? 'open' : 'closed'}
                            className="flex flex-col gap-1.5 w-6"
                        >
                            <motion.span
                                variants={{ open: { rotate: 45, y: 8 }, closed: { rotate: 0, y: 0 } }}
                                className="block h-0.5 w-6 rounded-full bg-current"
                            />
                            <motion.span
                                variants={{ open: { opacity: 0 }, closed: { opacity: 1 } }}
                                className="block h-0.5 w-6 rounded-full bg-current"
                            />
                            <motion.span
                                variants={{ open: { rotate: -45, y: -8 }, closed: { rotate: 0, y: 0 } }}
                                className="block h-0.5 w-6 rounded-full bg-current"
                            />
                        </motion.div>
                    </button>
                </div>

                {/* Mobile dropdown menu */}
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute inset-x-0 top-full z-50 flex w-full flex-col gap-3 rounded-2xl bg-white mx-2 px-6 py-8 shadow-xl"
                            style={{ width: 'calc(100% - 16px)', left: '8px' }}
                        >
                            {NAV_LINKS.map((link) => {
                                const isActive = location.pathname === link.path;
                                return (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        onClick={() => setMobileOpen(false)}
                                        style={{ color: isActive ? COLOR.teal : COLOR.dark }}
                                        className="block font-medium text-base py-1 border-b border-gray-100 last:border-0"
                                    >
                                        {link.name}
                                    </Link>
                                );
                            })}
                            <Link
                                to="/booking"
                                onClick={() => setMobileOpen(false)}
                                style={{ backgroundColor: COLOR.teal, color: COLOR.white }}
                                className="mt-2 w-full text-center px-5 py-2.5 rounded-full text-sm font-bold shadow-md"
                            >
                                Book Now
                            </Link>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
