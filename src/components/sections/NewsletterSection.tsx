'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedIngredient from '@/components/AnimatedIngredient';
import { textVariants, staggerContainerVariants, buttonVariants } from '@/lib/animations';
import { IngredientConfig, FooterColumn } from '@/types';

// Footer columns data
const footerColumns: FooterColumn[] = [
    {
        title: 'Get Cooking',
        links: [
            { label: 'Recipes', href: '#' },
            { label: 'Meal Plans', href: '#' },
            { label: 'Cooking Tips', href: '#' },
            { label: 'Ingredients', href: '#' }
        ]
    },
    {
        title: 'Information',
        links: [
            { label: 'About Us', href: '#' },
            { label: 'Our Story', href: '#' },
            { label: 'Careers', href: '#' },
            { label: 'Press', href: '#' }
        ]
    },
    {
        title: 'Follow Us',
        links: [
            { label: 'Instagram', href: '#' },
            { label: 'Twitter', href: '#' },
            { label: 'Facebook', href: '#' },
            { label: 'YouTube', href: '#' }
        ]
    }
];

// Newsletter section decorative ingredients - maximum quantity
const newsletterIngredients: IngredientConfig[] = [
    {
        src: '/assets/ingredients/pan-lettuce.webp',
        position: { top: '10%', right: '5%' },
        direction: 'top-right',
        rotation: -30,
        layer: 'foregroundLarge',
        delay: 0.2,
        size: { width: 180, height: 180 }
    },
    {
        src: '/assets/ingredients/lemon-slices.webp',
        position: { top: '30%', right: '8%' },
        direction: 'right',
        rotation: 60,
        layer: 'midground',
        delay: 0.3,
        size: { width: 150, height: 150 }
    },
    {
        src: '/assets/ingredients/red-chilies.webp',
        position: { bottom: '35%', right: '10%' },
        direction: 'bottom-right',
        rotation: 45,
        layer: 'foregroundSmall',
        delay: 0.4,
        size: { width: 100, height: 100 }
    },
    {
        src: '/assets/ingredients/tomatoes-stem.webp',
        position: { top: '15%', left: '3%' },
        direction: 'top-left',
        rotation: 40,
        layer: 'foregroundLarge',
        delay: 0.25,
        size: { width: 160, height: 160 }
    },
    {
        src: '/assets/ingredients/garlic-cluster.webp',
        position: { top: '40%', left: '5%' },
        direction: 'left',
        rotation: -25,
        layer: 'midground',
        delay: 0.35,
        size: { width: 90, height: 90 }
    },
    {
        src: '/assets/scattered/cinnamon-sticks.webp',
        position: { bottom: '40%', left: '8%' },
        direction: 'bottom-left',
        rotation: 35,
        layer: 'foregroundSmall',
        delay: 0.45,
        size: { width: 110, height: 110 }
    },
    {
        src: '/assets/scattered/basil-leaves.webp',
        position: { top: '55%', right: '3%' },
        direction: 'right',
        rotation: -20,
        layer: 'foregroundSmall',
        delay: 0.5,
        size: { width: 85, height: 85 }
    },
    {
        src: '/assets/ingredients/parsley-bunch.webp',
        position: { bottom: '5%', left: '3%' },
        direction: 'bottom-left',
        rotation: 50,
        layer: 'midground',
        delay: 0.55,
        size: { width: 130, height: 130 }
    },
    {
        src: '/assets/scattered/mixed-spices.webp',
        position: { top: '8%', left: '20%' },
        direction: 'top',
        rotation: 15,
        layer: 'foregroundSmall',
        delay: 0.6,
        size: { width: 80, height: 80 }
    },
    {
        src: '/assets/scattered/peppercorns-scattered.webp',
        position: { bottom: '45%', right: '18%' },
        direction: 'bottom',
        rotation: -30,
        layer: 'foregroundSmall',
        delay: 0.65,
        size: { width: 70, height: 70 }
    }
];

export default function NewsletterSection() {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setIsSubmitted(true);
            setTimeout(() => {
                setIsSubmitted(false);
                setEmail('');
            }, 3000);
        }
    };

    return (
        <section id="contact" className="relative min-h-screen py-24 overflow-hidden">
            {/* Decorative Ingredients */}
            {newsletterIngredients.map((ingredient, index) => (
                <AnimatedIngredient key={index} {...ingredient} />
            ))}

            {/* Content */}
            <div className="relative z-20 max-w-7xl mx-auto px-6">
                {/* Newsletter Section */}
                <motion.div
                    className="text-center mb-24"
                    variants={staggerContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <motion.span
                        className="inline-block text-orange-500 font-medium tracking-wide uppercase text-sm mb-4"
                        variants={textVariants}
                    >
                        Stay Updated
                    </motion.span>
                    <motion.h2
                        className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 max-w-3xl mx-auto"
                        variants={textVariants}
                    >
                        Easy recipes will send to your inbox
                    </motion.h2>
                    <motion.p
                        className="text-gray-600 text-lg max-w-xl mx-auto mb-10"
                        variants={textVariants}
                    >
                        Subscribe to our newsletter and get exclusive recipes, cooking tips,
                        and special offers delivered straight to you.
                    </motion.p>

                    {/* Email Form */}
                    <motion.form
                        onSubmit={handleSubmit}
                        className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
                        variants={textVariants}
                    >
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="flex-1 px-6 py-4 rounded-full border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all text-gray-900 placeholder:text-gray-400"
                            required
                        />
                        <motion.button
                            type="submit"
                            className={`px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg ${isSubmitted
                                ? 'bg-green-500 text-white shadow-green-500/30'
                                : 'bg-orange-500 text-white hover:bg-orange-600 shadow-orange-500/30'
                                }`}
                            variants={buttonVariants}
                            whileHover={!isSubmitted ? "hover" : undefined}
                            whileTap={!isSubmitted ? "tap" : undefined}
                        >
                            {isSubmitted ? '✓ Subscribed!' : 'Subscribe'}
                        </motion.button>
                    </motion.form>
                </motion.div>

                {/* Footer */}
                <motion.footer
                    className="border-t border-gray-100 pt-16"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
                >
                    <div className="grid md:grid-cols-4 gap-12">
                        {/* Brand */}
                        <div>
                            <h3 className="font-serif text-3xl font-bold text-gray-900 mb-4">
                                luscious
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                Bringing the finest Asian cuisine to your table. Every dish is a
                                celebration of flavor, tradition, and culinary artistry.
                            </p>
                        </div>

                        {/* Footer Columns */}
                        {footerColumns.map((column, colIndex) => (
                            <motion.div
                                key={column.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 + colIndex * 0.1 }}
                            >
                                <h4 className="font-semibold text-gray-900 mb-4">
                                    {column.title}
                                </h4>
                                <ul className="space-y-3">
                                    {column.links.map((link) => (
                                        <li key={link.label}>
                                            <a
                                                href={link.href}
                                                className="text-gray-600 hover:text-orange-500 transition-colors text-sm"
                                            >
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>

                    {/* Copyright */}
                    <div className="mt-16 pt-8 border-t border-gray-100 text-center">
                        <p className="text-gray-500 text-sm">
                            © 2026 Luscious. All rights reserved. Made with ❤️ for food lovers by webstellar.
                        </p>
                    </div>
                </motion.footer>
            </div>
        </section>
    );
}
