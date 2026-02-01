'use client';

import { useRef, useEffect, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PARALLAX_LAYERS, ParallaxLayer } from '@/lib/constants';
import { useReducedMotion } from '@/hooks/useMediaQuery';

// Register GSAP plugin
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

interface ParallaxImageProps {
    children: ReactNode;
    layer?: ParallaxLayer;
    className?: string;
    triggerStart?: string;
    triggerEnd?: string;
}

export default function ParallaxImage({
    children,
    layer = 'mainContent',
    className = '',
    triggerStart = 'top bottom',
    triggerEnd = 'bottom top'
}: ParallaxImageProps) {
    const elementRef = useRef<HTMLDivElement>(null);
    const reducedMotion = useReducedMotion();
    const speed = PARALLAX_LAYERS[layer];

    useEffect(() => {
        if (reducedMotion || !elementRef.current) return;

        const element = elementRef.current;

        // Calculate parallax offset based on layer speed
        const yOffset = (speed - 1) * 100; // Percentage-based offset

        const ctx = gsap.context(() => {
            gsap.fromTo(
                element,
                { y: -yOffset },
                {
                    y: yOffset,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: element,
                        start: triggerStart,
                        end: triggerEnd,
                        scrub: true
                    }
                }
            );
        }, element);

        return () => ctx.revert();
    }, [speed, reducedMotion, triggerStart, triggerEnd]);

    return (
        <div
            ref={elementRef}
            className={className}
            style={{ willChange: reducedMotion ? 'auto' : 'transform' }}
        >
            {children}
        </div>
    );
}
