'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import AnimatedIngredient from '@/components/AnimatedIngredient';
import { textVariants, cardVariants, menuContainerVariants, staggerContainerVariants } from '@/lib/animations';
import { IngredientConfig, FoodPlate } from '@/types';

// Menu categories
const categories = ['Appetizers', 'Main Dish', 'Dessert'];

// Menu plates data
const menuPlates: FoodPlate[] = [
    {
        id: '1',
        name: 'Kung Pao Chicken',
        description: 'Tender chicken with peanuts, vegetables, and chili peppers in a savory sauce',
        price: '$18.99',
        image: '/assets/main/kung-pao-chicken-bowl.webp'
    },
    {
        id: '2',
        name: 'Stirred Egg Delight',
        description: 'Fluffy scrambled eggs with fresh vegetables and aromatic herbs',
        price: '$14.99',
        image: '/assets/main/stirred-egg-bowl.webp'
    },
    {
        id: '3',
        name: 'Sweet Pork Chops',
        description: 'Caramelized pork chops glazed with honey and sesame',
        price: '$22.99',
        image: '/assets/main/sweet-pork-chops-bowl.webp'
    }
];

// Menu section decorative ingredients
const menuIngredients: IngredientConfig[] = [
    {
        src: '/assets/ingredients/lobster-whole.webp',
        position: { top: '5%', right: '3%' },
        direction: 'top-right',
        rotation: -45,
        layer: 'foregroundLarge',
        delay: 0.2,
        size: { width: 220, height: 220 }
    },
    {
        src: '/assets/ingredients/green-onions.webp',
        position: { bottom: '10%', left: '2%' },
        direction: 'bottom-left',
        rotation: 30,
        layer: 'foregroundLarge',
        delay: 0.3,
        size: { width: 180, height: 180 }
    },
    {
        src: '/assets/ingredients/garlic-cluster.webp',
        position: { bottom: '20%', left: '8%' },
        direction: 'left',
        rotation: 20,
        layer: 'midground',
        delay: 0.4,
        size: { width: 100, height: 100 }
    },
    {
        src: '/assets/scattered/sesame-seeds.webp',
        position: { top: '20%', left: '5%' },
        direction: 'top-left',
        rotation: 15,
        layer: 'foregroundSmall',
        delay: 0.5,
        size: { width: 80, height: 80 }
    },
    {
        src: '/assets/ingredients/bell-pepper.webp',
        position: { bottom: '15%', right: '5%' },
        direction: 'bottom-right',
        rotation: -25,
        layer: 'midground',
        delay: 0.45,
        size: { width: 120, height: 120 }
    }
];

export default function MenuSection() {
    const [activeCategory, setActiveCategory] = useState(1); // Default to Main Dish

    return (
        <section id="menu" className="relative min-h-screen py-24 overflow-hidden">
            {/* Decorative Ingredients */}
            {menuIngredients.map((ingredient, index) => (
                <AnimatedIngredient key={index} {...ingredient} />
            ))}

            {/* Content */}
            <div className="relative z-20 max-w-7xl mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-16"
                    variants={staggerContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <motion.span
                        className="inline-block text-orange-500 font-medium tracking-wide uppercase text-sm mb-4"
                        variants={textVariants}
                    >
                        Discover Our Menu
                    </motion.span>
                    <motion.h2
                        className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
                        variants={textVariants}
                    >
                        What&apos;s on our Plate
                    </motion.h2>
                    <motion.p
                        className="text-gray-600 text-lg max-w-2xl mx-auto"
                        variants={textVariants}
                    >
                        Handcrafted dishes made with the freshest ingredients and authentic recipes
                    </motion.p>
                </motion.div>

                {/* Category Tabs */}
                <motion.div
                    className="flex justify-center gap-4 mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    {categories.map((category, index) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(index)}
                            className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${activeCategory === index
                                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </motion.div>

                {/* Menu Plates Grid */}
                <motion.div
                    className="grid md:grid-cols-3 gap-8 lg:gap-12"
                    variants={menuContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {menuPlates.map((plate) => (
                        <motion.div
                            key={plate.id}
                            className="group relative bg-white rounded-3xl p-6 shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-shadow duration-300"
                            variants={cardVariants}
                        >
                            {/* Plate Image with rotation */}
                            <div className="relative mb-6 flex justify-center">
                                <motion.div
                                    initial={{ opacity: 0, rotate: -180, scale: 0.85 }}
                                    whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
                                    viewport={{ once: false, amount: 0.5 }}
                                    transition={{
                                        duration: 1.2,
                                        ease: [0.22, 1, 0.36, 1],
                                        rotate: { duration: 1.4 }
                                    }}
                                    whileHover={{ scale: 1.05, rotate: 5 }}
                                >
                                    <Image
                                        src={plate.image}
                                        alt={plate.name}
                                        width={280}
                                        height={280}
                                        className="object-contain drop-shadow-lg"
                                        style={{ width: 'auto', height: 'auto' }}
                                    />
                                </motion.div>
                            </div>

                            {/* Plate Info */}
                            <div className="text-center">
                                <h3 className="font-serif text-2xl font-bold text-gray-900 mb-2">
                                    {plate.name}
                                </h3>
                                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                                    {plate.description}
                                </p>
                                <div className="flex items-center justify-between">
                                    <span className="text-orange-500 font-bold text-xl">
                                        {plate.price}
                                    </span>
                                    <motion.button
                                        className="bg-gray-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-orange-500 transition-colors"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        Add to Cart
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
