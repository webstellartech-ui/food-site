'use client';

import { useState, useEffect, useCallback } from 'react';
import { PARALLAX_LAYERS, ParallaxLayer } from '@/lib/constants';

export function useParallaxScroll(layer: ParallaxLayer = 'mainContent') {
    const [offsetY, setOffsetY] = useState(0);
    const speed = PARALLAX_LAYERS[layer];

    const handleScroll = useCallback(() => {
        // Use requestAnimationFrame for smooth updates
        requestAnimationFrame(() => {
            setOffsetY(window.scrollY * speed);
        });
    }, [speed]);

    useEffect(() => {
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [handleScroll]);

    return offsetY;
}

// Hook for element-relative parallax
export function useElementParallax(layer: ParallaxLayer = 'mainContent') {
    const [transform, setTransform] = useState({ y: 0 });
    const speed = PARALLAX_LAYERS[layer];

    useEffect(() => {
        let ticking = false;

        const updatePosition = () => {
            setTransform({ y: window.scrollY * (speed - 1) });
            ticking = false;
        };

        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(updatePosition);
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [speed]);

    return transform;
}
