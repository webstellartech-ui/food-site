'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import AnimatedIngredient from '@/components/AnimatedIngredient';
import { textVariants, staggerContainerVariants, buttonVariants, plateVariants } from '@/lib/animations';
import { IngredientConfig } from '@/types';

// Hero section decorative ingredients
const heroIngredients: IngredientConfig[] = [
    {
        src: '/assets/scattered/cinnamon-sticks.webp',
        position: { top: '18%', left: '8%' },
        direction: 'left',
        rotation: 30,
        layer: 'midground',
        delay: 0.4,
        size: { width: 120, height: 120 }
    },
    {
        src: '/assets/ingredients/tomatoes-stem.webp',
        position: { top: '5%', right: '20%' },
        direction: 'top-right',
        rotation: -60,
        layer: 'foregroundLarge',
        delay: 0.35,
        size: { width: 150, height: 150 }
    },
    {
        src: '/assets/ingredients/parsley-bunch.webp',
        position: { top: '20%', right: '8%' },
        direction: 'top-right',
        rotation: -30,
        layer: 'midground',
        delay: 0.45,
        size: { width: 80, height: 80 }
    },
    {
        src: '/assets/scattered/basil-leaves.webp',
        position: { bottom: '25%', right: '5%' },
        direction: 'bottom-right',
        rotation: 25,
        layer: 'foregroundSmall',
        delay: 0.55,
        size: { width: 90, height: 90 }
    },
    {
        src: '/assets/scattered/mixed-spices.webp',
        position: { bottom: '20%', left: '45%' },
        direction: 'bottom-left',
        rotation: -20,
        layer: 'foregroundSmall',
        delay: 0.6,
        size: { width: 110, height: 110 }
    }
];

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Decorative Ingredients */}
            {heroIngredients.map((ingredient, index) => (
                <AnimatedIngredient key={index} {...ingredient} />
            ))}

            {/* Main Content */}
            <div className="relative z-20 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    className="text-center lg:text-left"
                    variants={staggerContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <motion.h1
                        className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6"
                        variants={textVariants}
                    >
                        Exquisite Asian
                        <span className="block text-orange-500">Cuisine</span>
                    </motion.h1>

                    <motion.p
                        className="text-gray-600 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-8"
                        variants={textVariants}
                    >
                        Experience the perfect blend of traditional recipes and modern culinary
                        artistry. Every dish tells a story of flavors, culture, and passion.
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                        variants={textVariants}
                    >
                        <motion.button
                            className="bg-orange-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-orange-600 transition-colors shadow-xl shadow-orange-500/30"
                            variants={buttonVariants}
                            whileHover="hover"
                            whileTap="tap"
                        >
                            Explore Menu
                        </motion.button>
                        <motion.button
                            className="border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-900 hover:text-white transition-colors"
                            variants={buttonVariants}
                            whileHover="hover"
                            whileTap="tap"
                        >
                            Book a Table
                        </motion.button>
                    </motion.div>
                </motion.div>

                {/* Hero Image - Dumpling Bowl */}
                <div className="relative flex justify-center">
                    <div className="relative">
                        {/* Main Bowl with rotation */}
                        <motion.div
                            variants={plateVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, amount: 0.3 }}
                        >
                            <Image
                                src="/assets/main/dumpling-bowl-hero.webp"
                                alt="Delicious dumpling bowl with chopsticks"
                                width={600}
                                height={600}
                                className="object-contain drop-shadow-2xl"
                                style={{ width: 'auto', height: 'auto' }}
                                priority
                            />
                        </motion.div>
                        {/* Dipping Sauce Bowl */}
                        <motion.div
                            className="absolute -bottom-4 -right-10 md:right-0"
                            initial={{ opacity: 0, x: 50, y: 50, rotate: -90 }}
                            whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
                            viewport={{ once: false }}
                            transition={{ duration: 0.8, delay: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                        >
                            <Image
                                src="/assets/main/dipping-sauce-bowl.webp"
                                alt="Dipping sauce"
                                width={150}
                                height={150}
                                className="object-contain drop-shadow-lg"
                                style={{ width: 'auto', height: 'auto' }}
                            />
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
            >
                <motion.div
                    className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center pt-2"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    <div className="w-1.5 h-2.5 bg-gray-400 rounded-full" />
                </motion.div>
            </motion.div>
        </section>
    );
}
