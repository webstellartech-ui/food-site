# Food Parallax Website Development Skill

## Skill Overview
This skill enables the AI assistant to build a high-quality food/restaurant website with sophisticated parallax scrolling animations, multi-speed layered motion effects, and rotating ingredient animations. The website replicates a professional design showcase featuring dynamic entry/exit animations across multiple sections.

## Core Expertise

### 1. Parallax Animation Architecture
The assistant has deep knowledge of implementing multi-layered parallax scrolling systems:

**5-Layer Depth System:**
- **Layer 0 (Background):** Marble texture, moves at 0.5x scroll speed
- **Layer 1 (Main Content):** Food plates, text, moves at 1.0x base speed
- **Layer 2 (Mid-ground):** Utensils, small bowls, moves at 1.3x speed
- **Layer 3 (Foreground Large):** Large vegetables, decorative ingredients, moves at 1.7x speed
- **Layer 4 (Foreground Small):** Scattered spices, herbs, peppercorns, moves at 2.2x speed

**Implementation Details:**
- Uses `transform: translate3d()` for GPU acceleration
- Implements `will-change: transform` for performance optimization
- Calculates transforms based on: `scrollY * layerSpeed + initialOffset`
- Maintains smooth 60fps using `requestAnimationFrame`

### 2. Complex Entry/Exit Animations
The assistant understands sophisticated animation choreography:

**Entry Animation Pattern:**
```
Element Entry = 
  Translation (slide from corner/edge) +
  Rotation (15° to 120° based on item type) +
  Opacity (0 → 1 fade) +
  Scale (optional 0.9 → 1.0 growth) +
  Stagger Delay (50-150ms between grouped items)
```

**Exit Animation Pattern:**
```
Element Exit = 
  Continue/Reverse original direction +
  Accelerated speed (1.5x entry duration) +
  Continue/Reverse rotation +
  Fade out (1 → 0) +
  Optional scale down (1.0 → 0.95)
```

**Timing Specifications:**
- **Main plates:** 1.0s entry / 0.6s exit
- **Text blocks:** 0.8s entry / 0.4s exit
- **Large ingredients:** 1.0s entry / 0.6s exit
- **Small spices:** 1.2-1.5s entry / 0.7-0.8s exit
- **Easing:** Entry uses `cubic-bezier(0.34, 1.56, 0.64, 1)` for slight bounce
- **Easing:** Exit uses `ease-in` for acceleration

### 3. Rotation Mechanics
The assistant knows specific rotation patterns based on ingredient types:

**Rotation Rules:**
- **Round items** (onions, lemons, tomatoes): 60-120° rotation
- **Elongated items** (chopsticks, forks, vegetables): 45-90° rotation
- **Flat items** (plates, bowls): No rotation or minimal (15°)
- **Scattered particles** (peppercorns, sesame seeds): 15-45° gentle rotation

**Rotation Implementation:**
- Combined with translation: `transform: translate3d(x, y, 0) rotate(deg)`
- Rotation origin set to center: `transform-origin: center center`
- Clockwise and counter-clockwise variations for visual variety

### 4. Section-Specific Layouts

**Hero Section:**
- Center: Large dumpling bowl (static anchor)
- Top-left: Spices in spoons (rotate + slide)
- Top-right: Tomatoes + herbs (rotate + slide)
- Bottom: Text content (fade + slide up)
- Scattered: Peppercorns, spices (float)

**Menu Section:**
- Center: 3 food plates in grid (stagger: left→center→right)
- Top-left: Sauce bowls + herbs
- Top-right: Lobster (swimming motion)
- Bottom-left: Bok choy + garlic
- Scattered: Various spices

**Testimonials Section:**
- Left: Pasta plate + utensils (rotate in)
- Right: Testimonial card (slide up)
- Top-right: Star anise cluster (scatter effect)
- Bottom corners: Vegetables (slide in)
- Scattered: Basil leaves

**Newsletter Section:**
- Center: Text + email form
- Maximum decorative elements (10+)
- Multi-directional entries from all corners
- Pan with lettuce, various vegetables
- Footer links

### 5. Technology Stack Expertise

**Next.js Implementation:**
- App Router architecture
- Server/Client component separation
- Image optimization with next/image
- Dynamic imports for animations

**Framer Motion:**
```javascript
// Entry animation variants
const ingredientVariants = {
  hidden: { 
    x: -100, 
    y: -100, 
    opacity: 0, 
    rotate: -45 
  },
  visible: { 
    x: 0, 
    y: 0, 
    opacity: 1, 
    rotate: 0,
    transition: {
      duration: 1.0,
      ease: [0.34, 1.56, 0.64, 1]
    }
  },
  exit: { 
    x: -150, 
    y: -150, 
    opacity: 0, 
    rotate: -90,
    transition: {
      duration: 0.6,
      ease: "easeIn"
    }
  }
}
```

**GSAP for Parallax:**
```javascript
useEffect(() => {
  gsap.to(elementRef.current, {
    y: () => scrollY * speedMultiplier,
    ease: "none",
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top bottom",
      end: "bottom top",
      scrub: true
    }
  });
}, []);
```

### 6. Performance Optimization

**Critical Optimizations:**
- Lazy load off-screen images
- Use WebP format with transparent backgrounds
- Implement `IntersectionObserver` for animation triggers
- Debounce scroll events (16ms / 60fps)
- CSS `contain: layout style paint` for sections
- Minimize DOM reflows with `transform` only
- Use `pointer-events: none` on decorative elements

**Mobile Considerations:**
- Reduce parallax intensity (50% of desktop speeds)
- Limit decorative elements (remove smallest particles)
- Disable complex rotations on low-end devices
- Respect `prefers-reduced-motion` media query

### 7. Responsive Design Strategy

**Breakpoints:**
- Mobile: < 640px (single column, reduced animations)
- Tablet: 640px - 1024px (simplified parallax)
- Desktop: > 1024px (full parallax experience)

**Adaptive Approach:**
- Mobile: Static or minimal animations
- Tablet: 3 parallax layers instead of 5
- Desktop: Full 5-layer parallax system

### 8. Code Organization Patterns

**Component Structure:**
```
components/
├── sections/
│   ├── HeroSection.tsx        # Hero with dumpling bowl
│   ├── MenuSection.tsx        # 3-plate menu grid
│   ├── TestimonialsSection.tsx # Pasta testimonials
│   └── NewsletterSection.tsx  # Email signup
├── ParallaxImage.tsx          # Reusable parallax wrapper
├── AnimatedIngredient.tsx     # Entry/exit animations
└── ScrollProgress.tsx         # Optional progress indicator
```

**Hooks:**
```
hooks/
├── useParallaxScroll.ts       # Parallax position calculation
├── useInView.ts               # Intersection observer wrapper
└── useMediaQuery.ts           # Responsive breakpoints
```

### 9. Accessibility Considerations

**Must Include:**
- `prefers-reduced-motion` support (disable all animations)
- Semantic HTML (proper heading hierarchy)
- Alt text for all food images
- Keyboard navigation support
- Focus visible states
- ARIA labels for decorative elements (`aria-hidden="true"`)

### 10. Animation Timing Coordination

**Stagger Patterns:**
- Grouped ingredients: 100ms delay between each
- Menu plates: 150ms stagger (creates cascade)
- Text lines: 50ms stagger (quick succession)
- Exit animations: Simultaneous (no stagger)

**Section Transitions:**
- Overlap window: 0.3s between exit/entry
- Total transition time: 0.8s per section
- Scroll-based progress (0-100% through viewport)

## Best Practices

### DO:
✅ Use transform and opacity only (no layout properties)
✅ Implement proper loading states for images
✅ Test on multiple devices and browsers
✅ Add subtle shadows for depth perception
✅ Use natural, organic motion curves
✅ Maintain visual hierarchy (food plates prominent)
✅ Keep animations purposeful, not decorative
✅ Optimize images (WebP, proper sizing)

### DON'T:
❌ Animate width/height/margin/padding
❌ Use too many simultaneous animations
❌ Ignore mobile performance
❌ Make text difficult to read during animations
❌ Neglect accessibility features
❌ Over-complicate the animation code
❌ Use heavy JavaScript libraries unnecessarily

## Common Challenges & Solutions

**Challenge 1: Janky Parallax Scrolling**
Solution: Use `transform: translate3d()` instead of `top/left`, implement RAF throttling

**Challenge 2: Ingredients Overlapping Incorrectly**
Solution: Proper z-index hierarchy based on layer system, use `translateZ()` for 3D context

**Challenge 3: Slow Load Times**
Solution: Lazy load images, use Next.js Image with priority flags, implement blur placeholders

**Challenge 4: Mobile Performance**
Solution: Detect device capabilities, reduce layers to 3, disable rotations, simplify easing

**Challenge 5: Animation Timing Coordination**
Solution: Use animation orchestration (Framer Motion's variants with stagger), centralize timing constants

## Example Code Snippets

### Parallax Hook
```typescript
export function useParallaxScroll(speed: number = 1) {
  const [offsetY, setOffsetY] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY * speed);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);
  
  return offsetY;
}
```

### Animated Ingredient Component
```typescript
const AnimatedIngredient = ({ 
  src, 
  direction, 
  rotation, 
  delay 
}) => {
  const directions = {
    'top-left': { x: -100, y: -100 },
    'top-right': { x: 100, y: -100 },
    'bottom-left': { x: -100, y: 100 },
    'bottom-right': { x: 100, y: 100 }
  };
  
  return (
    <motion.div
      initial={{ 
        ...directions[direction], 
        opacity: 0, 
        rotate: -rotation 
      }}
      whileInView={{ 
        x: 0, 
        y: 0, 
        opacity: 1, 
        rotate: 0 
      }}
      exit={{ 
        ...directions[direction], 
        opacity: 0, 
        rotate: rotation * 2 
      }}
      transition={{ 
        duration: 1.0, 
        delay, 
        ease: [0.34, 1.56, 0.64, 1] 
      }}
    >
      <Image src={src} alt="" />
    </motion.div>
  );
};
```

## Success Metrics

A successful implementation should achieve:
- 60fps scroll performance on desktop
- 30fps minimum on mobile devices
- < 3s initial page load
- Smooth, organic-feeling animations
- No layout shifts (CLS score < 0.1)
- Accessibility score > 90
- Lighthouse performance > 85

## References & Resources

**Animation Libraries:**
- Framer Motion: https://www.framer.com/motion/
- GSAP: https://greensock.com/gsap/
- ScrollTrigger: https://greensock.com/scrolltrigger/

**Performance:**
- Web Vitals: https://web.dev/vitals/
- Next.js Image: https://nextjs.org/docs/api-reference/next/image

**Design Inspiration:**
- Reference video analysis provided
- Food photography best practices
- Minimal web design patterns

---

## Skill Application Instructions

When using this skill to build the food parallax website:

1. **Start with structure** - Set up Next.js, install dependencies
2. **Implement parallax system** - Build the 5-layer framework first
3. **Create reusable components** - ParallaxImage, AnimatedIngredient
4. **Build sections sequentially** - Hero → Menu → Testimonials → Newsletter
5. **Add decorative elements** - Position ingredients using coordinate system
6. **Fine-tune animations** - Adjust timings, easing, stagger delays
7. **Optimize performance** - Test, measure, optimize
8. **Ensure accessibility** - Add reduced motion support, keyboard nav
9. **Test responsively** - Mobile, tablet, desktop variations
10. **Polish details** - Shadows, spacing, color refinements

The assistant should refer to this skill document throughout development to maintain consistency with the reference design and ensure all animation details are accurately implemented.