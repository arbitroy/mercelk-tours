import { useId } from 'react';
import { COLORS } from './COLORS';

const PALETTES = {
    crimson: {
        bg: '#23140B',
        primary: COLORS.darkRed,
        secondary: '#D4AF37',
        accent: COLORS.sage,
        bead: COLORS.cream
    },
    sage: {
        bg: COLORS.darkRed,
        primary: COLORS.sage,
        secondary: '#D4AF37',
        accent: '#23140B',
        bead: COLORS.cream
    },
    gold: {
        bg: '#23140B',
        primary: '#D4AF37',
        secondary: COLORS.darkRed,
        accent: COLORS.cream,
        bead: COLORS.sage
    }
};

/**
 * Reusable East African / Maasai-inspired geometric woven border band.
 * Scales crisply at any viewport width via an inline SVG repeating pattern.
 */
export const AfricanBorderBand = ({
    variant = 'crimson',
    height = 20,
    animated = false
}) => {
    const rawId = useId();
    const patternId = `african-band-${rawId.replace(/:/g, '')}`;
    const p = PALETTES[variant] || PALETTES.crimson;

    return (
        <div
            aria-hidden="true"
            style={{
                width: '100%',
                height: `${height}px`,
                background: p.bg,
                overflow: 'hidden',
                position: 'relative',
                zIndex: 4,
                lineHeight: 0,
                flexShrink: 0
            }}
        >
            <svg
                width="100%"
                height="100%"
                preserveAspectRatio="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{
                    display: 'block',
                    width: animated ? '200%' : '100%',
                    height: '100%',
                    animation: animated ? 'africanBandDrift 36s linear infinite' : 'none'
                }}
            >
                <defs>
                    <pattern
                        id={patternId}
                        width="80"
                        height="20"
                        patternUnits="userSpaceOnUse"
                    >
                        {/* Top and bottom beadwork rail lines */}
                        <line x1="0" y1="2" x2="80" y2="2" stroke={p.secondary} strokeWidth="1.2" opacity="0.85" />
                        <line x1="0" y1="18" x2="80" y2="18" stroke={p.secondary} strokeWidth="1.2" opacity="0.85" />

                        {/* Alternating geometric chevron / diamond weave */}
                        <polygon points="0,10 10,3 20,10 10,17" fill={p.primary} />
                        <polygon points="10,6 14,10 10,14 6,10" fill={p.secondary} />
                        <circle cx="10" cy="10" r="1.4" fill={p.bead} />

                        <polygon points="20,10 30,3 40,10 30,17" fill={p.accent} opacity="0.9" />
                        <polygon points="30,6.5 33.5,10 30,13.5 26.5,10" fill={p.primary} />

                        <polygon points="40,10 50,3 60,10 50,17" fill={p.primary} />
                        <polygon points="50,6 54,10 50,14 46,10" fill={p.secondary} />
                        <circle cx="50" cy="10" r="1.4" fill={p.bead} />

                        <polygon points="60,10 70,3 80,10 70,17" fill={p.accent} opacity="0.9" />
                        <polygon points="70,6.5 73.5,10 70,13.5 66.5,10" fill={p.primary} />

                        {/* Small side beads bridging diamonds */}
                        <circle cx="20" cy="10" r="1.6" fill={p.bead} />
                        <circle cx="40" cy="10" r="1.6" fill={p.bead} />
                        <circle cx="60" cy="10" r="1.6" fill={p.bead} />
                        <circle cx="0" cy="10" r="1.6" fill={p.bead} />
                        <circle cx="80" cy="10" r="1.6" fill={p.bead} />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill={`url(#${patternId})`} />
            </svg>
        </div>
    );
};
