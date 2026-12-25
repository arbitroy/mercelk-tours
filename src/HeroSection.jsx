import { COLORS, MASONRY_IMAGES } from './COLORS';

const ROW_SPANS = [1, 2, 1, 1, 2, 1, 2, 1];

// Hero Section Component
export const HeroSection = ({ PatternBackground }) => (
    <section id="hero" style={{
        position: 'relative',
        height: '100vh',
        minHeight: '600px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#1E110A'
    }}>
        <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '200%',
            height: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
            gridAutoRows: '1fr',
            gap: '0.75rem',
            padding: '0.75rem',
            animation: 'heroScroll 55s linear infinite'
        }}>
            {[...MASONRY_IMAGES, ...MASONRY_IMAGES, ...MASONRY_IMAGES].map((img, idx) => (
                <div key={idx} style={{
                    gridRow: `span ${ROW_SPANS[idx % ROW_SPANS.length]}`,
                    overflow: 'hidden',
                    borderRadius: '8px'
                }}>
                    <img src={img} alt="" style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'grayscale(15%) brightness(0.65)'
                    }} />
                </div>
            ))}
        </div>

        {/* Rich radial + linear scrim for crisp headline legibility */}
        <div style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at center, rgba(22, 12, 7, 0.72) 0%, rgba(22, 12, 7, 0.45) 55%, rgba(22, 12, 7, 0.78) 100%)',
            zIndex: 2,
            pointerEvents: 'none'
        }} />

        {PatternBackground && (
            <div style={{
                position: 'absolute',
                inset: 0,
                zIndex: 3,
                pointerEvents: 'none'
            }}>
                <PatternBackground color={COLORS.sage} opacity={0.14} />
            </div>
        )}

        <div style={{
            position: 'relative',
            zIndex: 10,
            textAlign: 'center',
            padding: '2.5rem 2rem',
            maxWidth: '960px'
        }}>
            <h1 style={{
                fontSize: 'clamp(2.8rem, 7.5vw, 5.5rem)',
                fontWeight: '600',
                color: COLORS.cream,
                fontFamily: 'var(--font-display)',
                margin: '0 0 1.5rem 0',
                letterSpacing: '3px',
                lineHeight: 1.05,
                textTransform: 'uppercase',
                textShadow: '0 6px 28px rgba(0, 0, 0, 0.65)',
                animation: 'heroFadeUp 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both'
            }}>
                Explore Kenya&apos;s Wild Beauty
            </h1>
            <a href="#contact" style={{
                color: COLORS.cream,
                fontSize: '1.1rem',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                textDecoration: 'none',
                border: `1.5px solid ${COLORS.sage}`,
                background: 'rgba(139, 0, 0, 0.75)',
                backdropFilter: 'blur(6px)',
                fontFamily: 'var(--font-body)',
                fontWeight: '500',
                padding: '0.9rem 2.5rem',
                borderRadius: '999px',
                display: 'inline-block',
                transition: 'background-color 0.3s ease, color 0.3s ease, transform 0.3s ease',
                animation: 'heroFadeUp 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.28s both'
            }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.background = COLORS.sage;
                    e.currentTarget.style.color = COLORS.darkRed;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(139, 0, 0, 0.75)';
                    e.currentTarget.style.color = COLORS.cream;
                    e.currentTarget.style.transform = 'translateY(0)';
                }}>
                Book Now
            </a>
        </div>

        <style>{`
      @keyframes heroScroll {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
    `}</style>
    </section>
);
