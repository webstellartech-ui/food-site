'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import AnimatedIngredient from '@/components/AnimatedIngredient';
import { textVariants, cardVariants, staggerContainerVariants, utensilVariants } from '@/lib/animations';
import { IngredientConfig, Testimonial } from '@/types';

// Testimonial data
const testimonial: Testimonial = {
    id: '1',
    name: 'Sarah Chen',
    avatar: '',
    quote: 'The most authentic Asian cuisine I\'ve ever tasted outside of Asia. The flavors are incredible, and the presentation is absolutely stunning. A must-visit!',
    rating: 5
};

// Additional reviewers
const reviewers = [
    { name: 'Mike L.', rating: 5 },
    { name: 'Emma W.', rating: 5 },
    { name: 'David K.', rating: 4 }
];

// Testimonials section decorative ingredients
const testimonialIngredients: IngredientConfig[] = [
    {
        src: '/assets/ingredients/star-anise-cluster.webp',
        position: { top: '8%', right: '8%' },
        direction: 'top-right',
        rotation: 360,
        layer: 'foregroundSmall',
        delay: 0.2,
        size: { width: 140, height: 140 }
    },
    {
        src: '/assets/scattered/basil-leaves.webp',
        position: { top: '35%', right: '5%' },
        direction: 'right',
        rotation: 25,
        layer: 'foregroundSmall',
        delay: 0.4,
        size: { width: 100, height: 100 }
    },
    {
        src: '/assets/ingredients/red-chilies.webp',
        position: { bottom: '15%', left: '5%' },
        direction: 'bottom-left',
        rotation: -35,
        layer: 'midground',
        delay: 0.35,
        size: { width: 120, height: 120 }
    },
    {
        src: '/assets/scattered/peppercorns-scattered.webp',
        position: { bottom: '25%', right: '10%' },
        direction: 'bottom-right',
        rotation: 20,
        layer: 'foregroundSmall',
        delay: 0.5,
        size: { width: 90, height: 90 }
    }
];

export default function TestimonialsSection() {
    return (
        <section id="testimonials" className="relative min-h-screen py-24 overflow-hidden">
            {/* Decorative Ingredients */}
            {testimonialIngredients.map((ingredient, index) => (
                <AnimatedIngredient key={index} {...ingredient} />
            ))}

            {/* Content */}
            <div className="relative z-20 max-w-7xl mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-20"
                    variants={staggerContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <motion.span
                        className="inline-block text-orange-500 font-medium tracking-wide uppercase text-sm mb-4"
                        variants={textVariants}
                    >
                        Testimonials
                    </motion.span>
                    <motion.h2
                        className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900"
                        variants={textVariants}
                    >
                        Let&apos;s see what others say
                    </motion.h2>
                </motion.div>

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Pasta Plate with Utensils */}
                    <motion.div
                        className="relative flex justify-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <div className="relative">
                            {/* Fork */}
                            <motion.div
                                className="absolute -left-16 top-1/4 z-10"
                                variants={utensilVariants(45, 0.3)}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                            >
                                <Image
                                    src="/assets/utensils/fork-silver.webp"
                                    alt="Fork"
                                    width={80}
                                    height={200}
                                    className="object-contain drop-shadow-lg"
                                    style={{ width: 'auto', height: 'auto' }}
                                />
                            </motion.div>

                            {/* Main Pasta Plate with circular rotation */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.85, rotate: -180 }}
                                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{
                                    duration: 1.2,
                                    ease: [0.22, 1, 0.36, 1],
                                    rotate: { duration: 1.4 }
                                }}
                            >
                                <Image
                                    src="/assets/main/spaghetti-pasta-plate.webp"
                                    alt="Delicious spaghetti pasta"
                                    width={500}
                                    height={500}
                                    className="object-contain drop-shadow-2xl"
                                    style={{ width: 'auto', height: 'auto' }}
                                />
                            </motion.div>

                            {/* Spoon */}
                            <motion.div
                                className="absolute -right-12 top-1/3 z-10"
                                variants={utensilVariants(-50, 0.4)}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                            >
                                <Image
                                    src="/assets/utensils/spoon-silver.webp"
                                    alt="Spoon"
                                    width={70}
                                    height={180}
                                    className="object-contain drop-shadow-lg"
                                    style={{ width: 'auto', height: 'auto' }}
                                />
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Testimonial Card */}
                    <motion.div
                        className="relative"
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-gray-200/50">
                            {/* Quote Icon */}
                            <div className="text-orange-500 text-6xl font-serif leading-none mb-4">
                                &ldquo;
                            </div>

                            {/* Quote Text */}
                            <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8">
                                {testimonial.quote}
                            </p>

                            {/* Rating Stars */}
                            <div className="flex gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <motion.svg
                                        key={i}
                                        initial={{ opacity: 0, scale: 0 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.5 + i * 0.1 }}
                                        className={`w-6 h-6 ${i < testimonial.rating ? 'text-orange-400' : 'text-gray-300'}`}
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </motion.svg>
                                ))}
                            </div>

                            {/* Reviewer Info */}
                            <div className="flex items-center justify-between">
                                <div>
                                    <h4 className="font-semibold text-gray-900 text-lg">
                                        {testimonial.name}
                                    </h4>
                                    <p className="text-gray-500 text-sm">Food Enthusiast</p>
                                </div>

                                {/* Other Reviewers */}
                                <div className="flex -space-x-3">
                                    {reviewers.map((reviewer, i) => (
                                        <motion.div
                                            key={reviewer.name}
                                            className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 border-2 border-white flex items-center justify-center text-white font-medium text-sm"
                                            initial={{ opacity: 0, x: 20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.6 + i * 0.1 }}
                                        >
                                            {reviewer.name[0]}
                                        </motion.div>
                                    ))}
                                    <motion.div
                                        className="w-10 h-10 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-gray-600 font-medium text-xs"
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.9 }}
                                    >
                                        +99
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
