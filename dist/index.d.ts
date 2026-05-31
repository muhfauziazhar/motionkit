import * as react from 'react';
import { ReactNode, CSSProperties } from 'react';

type AnimationPreset = 'fadeIn' | 'fadeOut' | 'fadeInUp' | 'fadeInDown' | 'fadeInLeft' | 'fadeInRight' | 'fadeOutUp' | 'fadeOutDown' | 'fadeOutLeft' | 'fadeOutRight' | 'slideInUp' | 'slideInDown' | 'slideInLeft' | 'slideInRight' | 'slideOutUp' | 'slideOutDown' | 'slideOutLeft' | 'slideOutRight' | 'scaleIn' | 'scaleOut' | 'scaleInCenter' | 'scaleOutCenter' | 'bounceIn' | 'bounceOut' | 'bounceInUp' | 'bounceInDown' | 'bounceInLeft' | 'bounceInRight' | 'rotateIn' | 'rotateOut' | 'rotateInCenter' | 'rotateOutCenter' | 'flipInX' | 'flipInY' | 'flipOutX' | 'flipOutY' | 'zoomIn' | 'zoomOut' | 'zoomInUp' | 'zoomInDown' | 'shakeX' | 'shakeY' | 'swing' | 'tada' | 'wobble' | 'jello' | 'heartbeat' | 'flash' | 'rubberBand' | 'headShake';
type EasingFunction = 'linear' | 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | string;
interface MotionConfig {
    /** Animation preset */
    preset?: AnimationPreset;
    /** Duration in ms (default: 300) */
    duration?: number;
    /** Delay in ms (default: 0) */
    delay?: number;
    /** Easing function (default: 'ease') */
    easing?: EasingFunction;
    /** Animation fill mode (default: 'both') */
    fillMode?: 'none' | 'forwards' | 'backwards' | 'both';
    /** Play count (default: 1, 'infinite' for loop) */
    iterations?: number | 'infinite';
    /** Stagger children by N ms */
    stagger?: number;
    /** Trigger animation on mount (default: true) */
    triggerOnMount?: boolean;
    /** Trigger animation on viewport enter */
    triggerOnView?: boolean;
    /** Intersection observer threshold (default: 0.1) */
    threshold?: number;
}
interface MotionProps extends MotionConfig {
    children: ReactNode;
    as?: keyof JSX.IntrinsicElements;
    className?: string;
    style?: CSSProperties;
    onComplete?: () => void;
}
/**
 * Hook to trigger animation when element enters viewport
 */
declare function useInView(options?: {
    threshold?: number;
    triggerOnce?: boolean;
}): {
    ref: react.RefObject<HTMLElement>;
    isInView: boolean;
};
/**
 * Hook for stagger animations on children
 */
declare function useStagger(count: number, delay?: number): {
    animationDelay: string;
}[];
/**
 * Motion wrapper component
 *
 * @example
 * <Motion preset="fadeInUp" duration={500}>
 *   <div>Hello</div>
 * </Motion>
 *
 * @example
 * <Motion preset="fadeInUp" stagger={100}>
 *   <div>Item 1</div>
 *   <div>Item 2</div>
 *   <div>Item 3</div>
 * </Motion>
 */
declare function Motion({ children, as: Component, preset, duration, delay, easing, fillMode, iterations, stagger, triggerOnMount, triggerOnView, threshold, className, style, onComplete, }: MotionProps): react.ReactElement<{
    ref: (node: HTMLElement | null) => void;
    className: string;
    style: CSSProperties;
}, string | react.JSXElementConstructor<any>>;
/**
 * Get CSS animation string for manual use
 */
declare function getAnimationCSS(preset: AnimationPreset, config?: Omit<MotionConfig, 'preset'>): string;
/**
 * Get all available presets
 */
declare function getPresets(): AnimationPreset[];
declare const presets: {
    readonly fade: readonly ["fadeIn", "fadeOut", "fadeInUp", "fadeInDown", "fadeInLeft", "fadeInRight", "fadeOutUp", "fadeOutDown", "fadeOutLeft", "fadeOutRight"];
    readonly slide: readonly ["slideInUp", "slideInDown", "slideInLeft", "slideInRight", "slideOutUp", "slideOutDown", "slideOutLeft", "slideOutRight"];
    readonly scale: readonly ["scaleIn", "scaleOut", "scaleInCenter", "scaleOutCenter"];
    readonly bounce: readonly ["bounceIn", "bounceOut", "bounceInUp", "bounceInDown", "bounceInLeft", "bounceInRight"];
    readonly rotate: readonly ["rotateIn", "rotateOut", "rotateInCenter", "rotateOutCenter"];
    readonly flip: readonly ["flipInX", "flipInY", "flipOutX", "flipOutY"];
    readonly zoom: readonly ["zoomIn", "zoomOut", "zoomInUp", "zoomInDown"];
    readonly special: readonly ["shakeX", "shakeY", "swing", "tada", "wobble", "jello", "heartbeat", "flash", "rubberBand", "headShake"];
};

export { type AnimationPreset, type EasingFunction, Motion, type MotionConfig, type MotionProps, getAnimationCSS, getPresets, presets, useInView, useStagger };
