/**
 * motionkit — Lightweight React animation presets
 * 50+ animations in <5KB. CSS-based, no JS animation loop.
 */

import { useRef, useEffect, useState, useCallback, CSSProperties, ReactNode, createElement } from 'react';

// ─── Types ────────────────────────────────────────────────────

export type AnimationPreset = 
  // Fade
  | 'fadeIn' | 'fadeOut' | 'fadeInUp' | 'fadeInDown' | 'fadeInLeft' | 'fadeInRight'
  | 'fadeOutUp' | 'fadeOutDown' | 'fadeOutLeft' | 'fadeOutRight'
  // Slide
  | 'slideInUp' | 'slideInDown' | 'slideInLeft' | 'slideInRight'
  | 'slideOutUp' | 'slideOutDown' | 'slideOutLeft' | 'slideOutRight'
  // Scale
  | 'scaleIn' | 'scaleOut' | 'scaleInCenter' | 'scaleOutCenter'
  // Bounce
  | 'bounceIn' | 'bounceOut' | 'bounceInUp' | 'bounceInDown' | 'bounceInLeft' | 'bounceInRight'
  // Rotate
  | 'rotateIn' | 'rotateOut' | 'rotateInCenter' | 'rotateOutCenter'
  // Flip
  | 'flipInX' | 'flipInY' | 'flipOutX' | 'flipOutY'
  // Zoom
  | 'zoomIn' | 'zoomOut' | 'zoomInUp' | 'zoomInDown'
  // Special
  | 'shakeX' | 'shakeY' | 'swing' | 'tada' | 'wobble' | 'jello'
  | 'heartbeat' | 'flash' | 'rubberBand' | 'headShake';

export type EasingFunction = 'linear' | 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | string;

export interface MotionConfig {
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

export interface MotionProps extends MotionConfig {
  children: ReactNode;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  style?: CSSProperties;
  onComplete?: () => void;
}

// ─── Animation Keyframes ──────────────────────────────────────

const keyframes: Record<string, string> = {
  // Fade
  fadeIn: '{from{opacity:0}to{opacity:1}}',
  fadeOut: '{from{opacity:1}to{opacity:0}}',
  fadeInUp: '{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}',
  fadeInDown: '{from{opacity:0;transform:translateY(-20px)}to{opacity:1;transform:translateY(0)}}',
  fadeInLeft: '{from{opacity:0;transform:translateX(-20px)}to{opacity:1;transform:translateX(0)}}',
  fadeInRight: '{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}',
  fadeOutUp: '{from{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(-20px)}}',
  fadeOutDown: '{from{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(20px)}}',
  fadeOutLeft: '{from{opacity:1;transform:translateX(0)}to{opacity:0;transform:translateX(-20px)}}',
  fadeOutRight: '{from{opacity:1;transform:translateX(0)}to{opacity:0;transform:translateX(20px)}}',

  // Slide
  slideInUp: '{from{transform:translateY(100%)}to{transform:translateY(0)}}',
  slideInDown: '{from{transform:translateY(-100%)}to{transform:translateY(0)}}',
  slideInLeft: '{from{transform:translateX(-100%)}to{transform:translateX(0)}}',
  slideInRight: '{from{transform:translateX(100%)}to{transform:translateX(0)}}',
  slideOutUp: '{from{transform:translateY(0)}to{transform:translateY(-100%)}}',
  slideOutDown: '{from{transform:translateY(0)}to{transform:translateY(100%)}}',
  slideOutLeft: '{from{transform:translateX(0)}to{transform:translateX(-100%)}}',
  slideOutRight: '{from{transform:translateX(0)}to{transform:translateX(100%)}}',

  // Scale
  scaleIn: '{from{transform:scale(0)}to{transform:scale(1)}}',
  scaleOut: '{from{transform:scale(1)}to{transform:scale(0)}}',
  scaleInCenter: '{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}',
  scaleOutCenter: '{from{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.6)}}',

  // Bounce
  bounceIn: '{0%{opacity:0;transform:scale(.3)}50%{opacity:1;transform:scale(1.05)}70%{transform:.95}100%{transform:scale(1)}}',
  bounceOut: '{0%{transform:scale(1)}20%{transform:scale(1.05)}50%{opacity:1;transform:scale(.9)}100%{opacity:0;transform:scale(.3)}}',
  bounceInUp: '{0%{opacity:0;transform:translateY(40px)}60%{opacity:1;transform:translateY(-10px)}80%{transform:translateY(5px)}100%{transform:translateY(0)}}',
  bounceInDown: '{0%{opacity:0;transform:translateY(-40px)}60%{opacity:1;transform:translateY(10px)}80%{transform:translateY(-5px)}100%{transform:translateY(0)}}',
  bounceInLeft: '{0%{opacity:0;transform:translateX(-40px)}60%{opacity:1;transform:translateX(10px)}80%{transform:translateX(-5px)}100%{transform:translateX(0)}}',
  bounceInRight: '{0%{opacity:0;transform:translateX(40px)}60%{opacity:1;transform:translateX(-10px)}80%{transform:translateX(5px)}100%{transform:translateX(0)}}',

  // Rotate
  rotateIn: '{from{opacity:0;transform:rotate(-200deg)}to{opacity:1;transform:rotate(0)}}',
  rotateOut: '{from{opacity:1;transform:rotate(0)}to{opacity:0;transform:rotate(200deg)}}',
  rotateInCenter: '{from{opacity:0;transform:rotate(-360deg)}to{opacity:1;transform:rotate(0)}}',
  rotateOutCenter: '{from{opacity:1;transform:rotate(0)}to{opacity:0;transform:rotate(360deg)}}',

  // Flip
  flipInX: '{from{opacity:0;transform:perspective(400px) rotateX(90deg)}40%{transform:perspective(400px) rotateX(-10deg)}70%{transform:perspective(400px) rotateX(10deg)}100%{opacity:1;transform:perspective(400px) rotateX(0)}}',
  flipInY: '{from{opacity:0;transform:perspective(400px) rotateY(90deg)}40%{transform:perspective(400px) rotateY(-10deg)}70%{transform:perspective(400px) rotateY(10deg)}100%{opacity:1;transform:perspective(400px) rotateY(0)}}',
  flipOutX: '{from{opacity:1;transform:perspective(400px) rotateX(0)}100%{opacity:0;transform:perspective(400px) rotateX(90deg)}}',
  flipOutY: '{from{opacity:1;transform:perspective(400px) rotateY(0)}100%{opacity:0;transform:perspective(400px) rotateY(90deg)}}',

  // Zoom
  zoomIn: '{from{opacity:0;transform:scale(.3)}50%{opacity:1}100%{transform:scale(1)}}',
  zoomOut: '{from{opacity:1;transform:scale(1)}50%{opacity:0;transform:scale(.3)}100%{opacity:0}}',
  zoomInUp: '{from{opacity:0;transform:scale(.3) translateY(40px)}50%{opacity:1;transform:scale(.8) translateY(-10px)}100%{transform:scale(1) translateY(0)}}',
  zoomInDown: '{from{opacity:0;transform:scale(.3) translateY(-40px)}50%{opacity:1;transform:scale(.8) translateY(10px)}100%{transform:scale(1) translateY(0)}}',

  // Special
  shakeX: '{0%,100%{transform:translateX(0)}10%,30%,50%,70%,90%{transform:translateX(-5px)}20%,40%,60%,80%{transform:translateX(5px)}}',
  shakeY: '{0%,100%{transform:translateY(0)}10%,30%,50%,70%,90%{transform:translateY(-5px)}20%,40%,60%,80%{transform:translateY(5px)}}',
  swing: '{20%{transform:rotate(15deg)}40%{transform:rotate(-10deg)}60%{transform:rotate(5deg)}80%{transform:rotate(-5deg)}100%{transform:rotate(0)}}',
  tada: '{0%{transform:scale(1)}10%,20%{transform:scale(.9) rotate(-3deg)}30%,50%,70%,90%{transform:scale(1.1) rotate(3deg)}40%,60%,80%{transform:scale(1.1) rotate(-3deg)}100%{transform:scale(1) rotate(0)}}',
  wobble: '{0%{transform:translateX(0)}15%{transform:translateX(-15px) rotate(-5deg)}30%{transform:translateX(10px) rotate(3deg)}45%{transform:translateX(-10px) rotate(-3deg)}60%{transform:translateX(5px) rotate(2deg)}75%{transform:translateX(-5px) rotate(-1deg)}100%{transform:translateX(0)}}',
  jello: '{0%,100%{transform:scale(1)}22%{transform:scale(.9) skewX(-1deg)}33%{transform:scale(1) skewX(1deg)}44%{transform:scale(.9) skewX(-1deg)}55%{transform:scale(1) skewX(1deg)}66%{transform:scale(.9) skewX(-1deg)}}',
  heartbeat: '{0%{transform:scale(1)}14%{transform:scale(1.1)}28%{transform:scale(1)}42%{transform:scale(1.1)}70%{transform:scale(1)}}',
  flash: '{0%,50%,100%{opacity:1}25%,75%{opacity:0}}',
  rubberBand: '{0%{transform:scale(1)}30%{transform:scaleX(1.25) scaleY(.75)}40%{transform:scaleX(.75) scaleY(1.25)}50%{transform:scaleX(1.15) scaleY(.85)}65%{transform:scaleX(.95) scaleY(1.05)}75%{transform:scaleX(1.05) scaleY(.95)}100%{transform:scale(1)}}',
  headShake: '{0%{transform:translateX(0)}6.5%{transform:translateX(-6px) rotateY(-9deg)}18.5%{transform:translateX(5px) rotateY(7deg)}31.5%{transform:translateX(-3px) rotateY(-5deg)}43.5%{transform:translateX(2px) rotateY(3deg)}50%{transform:translateX(0)}}',
};

// ─── Style Injection ──────────────────────────────────────────

let injected = false;
const styleId = 'motionkit-styles';

function injectStyles(): void {
  if (injected || typeof document === 'undefined') return;
  
  const style = document.createElement('style');
  style.id = styleId;
  
  let css = '';
  for (const [name, frames] of Object.entries(keyframes)) {
    css += `@keyframes mk-${name}${frames}\n`;
    css += `.mk-${name}{animation-name:mk-${name}}\n`;
  }
  
  // Reduced motion support
  css += '@media(prefers-reduced-motion:reduce){.mk-animate{animation:none!important;transition:none!important}}';
  
  style.textContent = css;
  document.head.appendChild(style);
  injected = true;
}

// ─── Hooks ────────────────────────────────────────────────────

/**
 * Hook to trigger animation when element enters viewport
 */
export function useInView(options?: { threshold?: number; triggerOnce?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (options?.triggerOnce !== false) {
            observer.unobserve(el);
          }
        } else if (options?.triggerOnce === false) {
          setIsInView(false);
        }
      },
      { threshold: options?.threshold ?? 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options?.threshold, options?.triggerOnce]);

  return { ref, isInView };
}

/**
 * Hook for stagger animations on children
 */
export function useStagger(count: number, delay: number = 50) {
  return Array.from({ length: count }, (_, i) => ({
    animationDelay: `${i * delay}ms`,
  }));
}

// ─── Motion Component ─────────────────────────────────────────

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
export function Motion({
  children,
  as: Component = 'div',
  preset = 'fadeIn',
  duration = 300,
  delay = 0,
  easing = 'ease',
  fillMode = 'both',
  iterations = 1,
  stagger,
  triggerOnMount = true,
  triggerOnView = false,
  threshold = 0.1,
  className = '',
  style,
  onComplete,
}: MotionProps) {
  const ref = useRef<HTMLElement>(null);
  const [shouldAnimate, setShouldAnimate] = useState(!triggerOnView && triggerOnMount);
  const { ref: viewRef, isInView } = useInView({ threshold, triggerOnce: true });

  // Combine refs
  const combinedRef = useCallback((node: HTMLElement | null) => {
    (ref as React.MutableRefObject<HTMLElement | null>).current = node;
    (viewRef as React.MutableRefObject<HTMLElement | null>).current = node;
  }, [viewRef]);

  // Inject keyframes on mount
  useEffect(() => {
    injectStyles();
  }, []);

  // Trigger on view
  useEffect(() => {
    if (triggerOnView && isInView) {
      setShouldAnimate(true);
    }
  }, [triggerOnView, isInView]);

  // Handle completion
  useEffect(() => {
    if (!shouldAnimate || !onComplete || !ref.current) return;
    
    const el = ref.current;
    const handler = () => onComplete();
    el.addEventListener('animationend', handler, { once: true });
    return () => el.removeEventListener('animationend', handler);
  }, [shouldAnimate, onComplete]);

  const animStyle: CSSProperties = {
    ...style,
    ...(shouldAnimate ? {
      animationName: `mk-${preset}`,
      animationDuration: `${duration}ms`,
      animationDelay: `${delay}ms`,
      animationTimingFunction: easing,
      animationFillMode: fillMode,
      animationIterationCount: typeof iterations === 'number' ? iterations : iterations,
    } : {}),
  };

  // Stagger children
  if (stagger && Array.isArray(children)) {
    return createElement(
      Component,
      { ref: combinedRef, className, style: animStyle },
      ...children.map((child, i) =>
        createElement(
          'div',
          {
            key: i,
            style: { animationDelay: `${delay + i * stagger}ms` },
            className: shouldAnimate ? `mk-${preset}` : undefined,
          },
          child
        )
      )
    );
  }

  return createElement(
    Component,
    { ref: combinedRef, className, style: animStyle },
    children
  );
}

// ─── Utility Functions ────────────────────────────────────────

/**
 * Get CSS animation string for manual use
 */
export function getAnimationCSS(preset: AnimationPreset, config?: Omit<MotionConfig, 'preset'>): string {
  const duration = config?.duration ?? 300;
  const delay = config?.delay ?? 0;
  const easing = config?.easing ?? 'ease';
  const fillMode = config?.fillMode ?? 'both';
  const iterations = config?.iterations ?? 1;

  injectStyles();

  return `mk-${preset} ${duration}ms ${easing} ${delay}ms ${iterations} ${fillMode}`;
}

/**
 * Get all available presets
 */
export function getPresets(): AnimationPreset[] {
  return Object.keys(keyframes) as AnimationPreset[];
}

// ─── Preset Groups ────────────────────────────────────────────

export const presets = {
  fade: [
    'fadeIn', 'fadeOut', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight',
    'fadeOutUp', 'fadeOutDown', 'fadeOutLeft', 'fadeOutRight',
  ],
  slide: [
    'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight',
    'slideOutUp', 'slideOutDown', 'slideOutLeft', 'slideOutRight',
  ],
  scale: ['scaleIn', 'scaleOut', 'scaleInCenter', 'scaleOutCenter'],
  bounce: [
    'bounceIn', 'bounceOut', 'bounceInUp', 'bounceInDown', 'bounceInLeft', 'bounceInRight',
  ],
  rotate: ['rotateIn', 'rotateOut', 'rotateInCenter', 'rotateOutCenter'],
  flip: ['flipInX', 'flipInY', 'flipOutX', 'flipOutY'],
  zoom: ['zoomIn', 'zoomOut', 'zoomInUp', 'zoomInDown'],
  special: ['shakeX', 'shakeY', 'swing', 'tada', 'wobble', 'jello', 'heartbeat', 'flash', 'rubberBand', 'headShake'],
} as const;
