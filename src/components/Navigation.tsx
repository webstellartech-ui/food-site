'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const navLinks = [
    { label: 'Menu', href: '#menu' },
    { label: 'About', href: '#about' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'Contact', href: '#contact' }
];

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Detect when user scrolls past hero section (approx 100vh)
            const heroHeight = window.innerHeight * 0.8;
            setIsScrolled(window.scrollY > heroHeight);

            // Close expanded menu when scrolling back to top
            if (window.scrollY <= heroHeight) {
                setIsExpanded(false);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Toggle expanded state when scrolled
    const handleNavClick = () => {
        if (isScrolled) {
            setIsExpanded(!isExpanded);
        }
    };

    return (
        <>
            {/* Full Navigation - Hero Section Only */}
            <AnimatePresence>
                {!isScrolled && (
                    <motion.header
                        className="fixed top-0 left-0 right-0 z-50"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <nav className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
                            {/* Brand */}
                            <Link
                                href="/"
                                className="font-serif text-2xl font-bold text-gray-900 hover:text-orange-500 transition-colors tracking-tight"
                            >
                                LUSCIOUS
                            </Link>

                            {/* Navigation Links */}
                            <ul className="hidden md:flex items-center gap-10">
                                {navLinks.map((link, index) => (
                                    <motion.li
                                        key={link.label}
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 + index * 0.05 }}
                                    >
                                        <Link
                                            href={link.href}
                                            className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium tracking-wide uppercase"
                                        >
                                            {link.label}
                                        </Link>
                                    </motion.li>
                                ))}
                            </ul>

                            {/* CTA Button */}
                            <motion.button
                                className="bg-gray-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Reserve
                            </motion.button>
                        </nav>
                    </motion.header>
                )}
            </AnimatePresence>

            {/* Minimized Floating Navigation - When Scrolled */}
            <AnimatePresence>
                {isScrolled && (
                    <motion.div
                        className="fixed top-6 left-1/2 z-50"
                        initial={{ opacity: 0, y: -50, x: '-50%' }}
                        animate={{ opacity: 1, y: 0, x: '-50%' }}
                        exit={{ opacity: 0, y: -30, x: '-50%' }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <motion.nav
                            className="relative bg-gray-900/95 backdrop-blur-xl rounded-full shadow-2xl shadow-black/20 overflow-hidden"
                            animate={{
                                width: isExpanded ? 'auto' : 'auto',
                                paddingLeft: isExpanded ? 32 : 20,
                                paddingRight: isExpanded ? 32 : 20,
                                paddingTop: 12,
                                paddingBottom: 12
                            }}
                            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div className="flex items-center gap-3">
                                {/* Brand / Toggle */}
                                <motion.button
                                    onClick={handleNavClick}
                                    className="font-serif text-lg font-bold text-white hover:text-orange-400 transition-colors tracking-tight cursor-pointer flex items-center gap-2"
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <span>LUSCIOUS</span>
                                    <motion.svg
                                        className="w-4 h-4 text-white/60"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        animate={{ rotate: isExpanded ? 180 : 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </motion.svg>
                                </motion.button>

                                {/* Expandable Links */}
                                <AnimatePresence>
                                    {isExpanded && (
                                        <>
                                            {/* Divider */}
                                            <motion.div
                                                className="w-px h-5 bg-white/20"
                                                initial={{ scaleY: 0, opacity: 0 }}
                                                animate={{ scaleY: 1, opacity: 1 }}
                                                exit={{ scaleY: 0, opacity: 0 }}
                                                transition={{ duration: 0.2 }}
                                            />

                                            {/* Links */}
                                            {navLinks.map((link, index) => (
                                                <motion.div
                                                    key={link.label}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -10 }}
                                                    transition={{
                                                        duration: 0.3,
                                                        delay: index * 0.05,
                                                        ease: [0.22, 1, 0.36, 1]
                                                    }}
                                                >
                                                    <Link
                                                        href={link.href}
                                                        className="text-white/70 hover:text-white transition-colors text-sm font-medium whitespace-nowrap px-2"
                                                        onClick={() => setIsExpanded(false)}
                                                    >
                                                        {link.label}
                                                    </Link>
                                                </motion.div>
                                            ))}

                                            {/* Divider */}
                                            <motion.div
                                                className="w-px h-5 bg-white/20"
                                                initial={{ scaleY: 0, opacity: 0 }}
                                                animate={{ scaleY: 1, opacity: 1 }}
                                                exit={{ scaleY: 0, opacity: 0 }}
                                                transition={{ duration: 0.2, delay: 0.15 }}
                                            />

                                            {/* CTA */}
                                            <motion.button
                                                className="bg-orange-500 text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-orange-600 transition-colors whitespace-nowrap"
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.8 }}
                                                transition={{ duration: 0.3, delay: 0.2 }}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                Reserve
                                            </motion.button>
                                        </>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
