import { Direction, ParallaxLayer } from '@/lib/constants';

export interface IngredientConfig {
    src: string;
    alt?: string;
    position: {
        top?: string;
        bottom?: string;
        left?: string;
        right?: string;
    };
    direction: Direction;
    rotation: number;
    layer: ParallaxLayer;
    delay: number;
    size?: {
        width: number;
        height: number;
    };
}

export interface FoodPlate {
    id: string;
    name: string;
    description: string;
    price: string;
    image: string;
}

export interface Testimonial {
    id: string;
    name: string;
    avatar: string;
    quote: string;
    rating: number;
}

export interface NavLink {
    label: string;
    href: string;
}

export interface FooterColumn {
    title: string;
    links: NavLink[];
}
