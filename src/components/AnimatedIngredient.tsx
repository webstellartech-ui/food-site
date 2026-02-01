'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { createIngredientVariants } from '@/lib/animations';
import { useElementParallax } from '@/hooks/useParallaxScroll';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import { IngredientConfig } from '@/types';

interface AnimatedIngredientProps extends IngredientConfig {
    className?: string;
}

export default function AnimatedIngredient({
    src,
    alt = '',
    position,
    direction,
    rotation,
    layer,
    delay,
    size = { width: 150, height: 150 },
    className = ''
}: AnimatedIngredientProps) {
    const parallax = useElementParallax(layer);
    const reducedMotion = useReducedMotion();

    const variants = reducedMotion
        ? {
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { duration: 0.3 } }
        }
        : createIngredientVariants(direction, rotation, delay);

    return (
        <motion.div
            className={`absolute pointer-events-none z-30 ${className}`}
            style={{
                ...position,
                transform: reducedMotion ? undefined : `translate3d(0, ${parallax.y}px, 0)`,
                willChange: 'transform'
            }}
            variants={variants}
            initial="hidden"
            whileInView="visible"
            exit="exit"
            viewport={{ once: false, amount: 0.3 }}
        >
            <Image
                src={src}
                alt={alt}
                width={size.width}
                height={size.height}
                className="object-contain"
                style={{ width: 'auto', height: 'auto' }}
                aria-hidden={!alt}
            />
        </motion.div>
    );
}
