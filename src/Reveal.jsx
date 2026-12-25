import { useEffect, useRef, useState } from 'react';

/**
 * Lightweight scroll-reveal wrapper using IntersectionObserver.
 * Animates once on entry and stays visible.
 */
export const Reveal = ({
    children,
    delay = 0,
    duration = 0.65,
    y = 24,
    x = 0,
    scale = 1,
    style = {},
    className = ''
}) => {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.05, rootMargin: '0px 0px -6% 0px' }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible
                    ? 'translate3d(0, 0, 0) scale(1)'
                    : `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
                transition: `opacity ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
                willChange: 'opacity, transform',
                ...style
            }}
        >
            {children}
        </div>
    );
};
