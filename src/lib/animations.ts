import { Variants } from 'framer-motion';
import { TIMING, EASING, DIRECTIONS, Direction } from './constants';

// Entry/exit animation for decorative ingredients
export const createIngredientVariants = (
    direction: Direction,
    rotation: number = 0,
    delay: number = 0
): Variants => {
    const dir = DIRECTIONS[direction];

    return {
        hidden: {
            x: dir.x,
            y: dir.y,
            opacity: 0,
            rotate: -rotation,
            scale: 0.8
        },
        visible: {
            x: 0,
            y: 0,
            opacity: 1,
            rotate: 0,
            scale: 1,
            transition: {
                duration: TIMING.entry.largeIngredients,
                ease: EASING.entryBounce,
                delay
            }
        },
        exit: {
            x: dir.x * 1.2,
            y: dir.y * 1.2,
            opacity: 0,
            rotate: rotation * 1.5,
            scale: 0.9,
            transition: {
                duration: TIMING.exit.largeIngredients,
                ease: EASING.exitAccelerate
            }
        }
    };
};

// Main food plate/bowl animations with circular spin rotation
export const plateVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 80,
        rotate: -180,
        scale: 0.85
    },
    visible: {
        opacity: 1,
        y: 0,
        rotate: 0,
        scale: 1,
        transition: {
            duration: 1.2,
            ease: EASING.entryBounce,
            rotate: {
                duration: 1.4,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    },
    exit: {
        opacity: 0,
        y: -100,
        rotate: 180,
        scale: 0.9,
        transition: {
            duration: TIMING.exit.mainPlates,
            ease: EASING.exitAccelerate
        }
    }
};

// Text content animations
export const textVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 30
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: TIMING.entry.textBlocks,
            ease: EASING.smooth
        }
    },
    exit: {
        opacity: 0,
        y: -20,
        transition: {
            duration: TIMING.exit.textBlocks,
            ease: EASING.exitAccelerate
        }
    }
};

// Staggered container for children
export const staggerContainerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: TIMING.stagger.grouped,
            delayChildren: 0.2
        }
    },
    exit: {
        transition: {
            staggerChildren: 0.05,
            staggerDirection: -1
        }
    }
};

// Menu plates stagger
export const menuContainerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: TIMING.stagger.menuPlates,
            delayChildren: 0.3
        }
    }
};

// Floating animation for scattered elements
export const floatVariants: Variants = {
    hidden: {
        opacity: 0,
        scale: 0.5
    },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: TIMING.entry.smallSpices,
            ease: EASING.entryBounce
        }
    }
};

// Section fade in
export const sectionVariants: Variants = {
    hidden: {
        opacity: 0
    },
    visible: {
        opacity: 1,
        transition: {
            duration: 0.6,
            ease: EASING.smooth
        }
    }
};

// Button hover animation
export const buttonVariants: Variants = {
    initial: {
        scale: 1
    },
    hover: {
        scale: 1.05,
        transition: {
            duration: 0.2,
            ease: 'easeOut'
        }
    },
    tap: {
        scale: 0.98
    }
};

// Card slide up animation
export const cardVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 60
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: EASING.entryBounce
        }
    }
};

// Utensil rotation animation
export const utensilVariants = (rotation: number, delay: number = 0): Variants => ({
    hidden: {
        opacity: 0,
        rotate: -rotation,
        scale: 0.8
    },
    visible: {
        opacity: 1,
        rotate: 0,
        scale: 1,
        transition: {
            duration: 1.2,
            ease: EASING.entryBounce,
            delay
        }
    }
});
