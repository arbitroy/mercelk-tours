import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { COLORS, EXCURSIONS } from './COLORS';
import { AfricanPatternCircle } from './AfricanPatternCircle';
import { Reveal } from './Reveal';

// Excursions Section Component
export const ExcursionsSection = ({ PatternBackground }) => {
    const trackRef = useRef(null);
    const [canPrev, setCanPrev] = useState(false);
    const [canNext, setCanNext] = useState(true);

    const updateButtons = useCallback(() => {
        const el = trackRef.current;
        if (!el) return;
        setCanPrev(el.scrollLeft > 4);
        setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
    }, []);

    useEffect(() => {
        updateButtons();
        window.addEventListener('resize', updateButtons);
        return () => window.removeEventListener('resize', updateButtons);
    }, [updateButtons]);

    const scrollByCard = (direction) => {
        const el = trackRef.current;
        if (!el) return;
        el.scrollBy({ left: direction * 340, behavior: 'smooth' });
    };

    const navButtonStyle = (enabled) => ({
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        border: `1.5px solid ${COLORS.sage}`,
        background: enabled ? 'rgba(35, 20, 11, 0.72)' : 'rgba(35, 20, 11, 0.25)',
        color: COLORS.cream,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: enabled ? 'pointer' : 'default',
        opacity: enabled ? 1 : 0.35,
        backdropFilter: 'blur(6px)',
        transition: 'background-color 0.25s ease, transform 0.25s ease, opacity 0.25s ease'
    });

    return (
        <section style={{
            background: COLORS.darkRed,
            padding: '4.5rem 2rem',
            overflow: 'hidden',
            position: 'relative'
        }}>
            <AfricanPatternCircle
                patternSrc="/pattern1_african.svg"
                position="right"
                size={420}
                opacity={0.16}
                color="#D4AF37"
                spinDuration={90}
            />
            {PatternBackground && (
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 0
                }}>
                    <PatternBackground color={COLORS.sage} opacity={0.12} />
                </div>
            )}

            <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
                <Reveal>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '1rem',
                        marginBottom: '2rem',
                        flexWrap: 'wrap'
                    }}>
                        <h2 style={{
                            fontSize: 'clamp(2.4rem, 4vw, 3.2rem)',
                            color: COLORS.cream,
                            fontFamily: 'var(--font-display)',
                            margin: 0,
                            fontWeight: '600',
                            letterSpacing: '1px'
                        }}>Special Excursions</h2>

                        <div style={{ display: 'flex', gap: '0.65rem' }}>
                            <button
                                type="button"
                                aria-label="Previous excursions"
                                disabled={!canPrev}
                                onClick={() => scrollByCard(-1)}
                                style={navButtonStyle(canPrev)}
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <button
                                type="button"
                                aria-label="Next excursions"
                                disabled={!canNext}
                                onClick={() => scrollByCard(1)}
                                style={navButtonStyle(canNext)}
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>
                </Reveal>

                <div style={{ position: 'relative' }}>
                    {/* Subtle edge fades */}
                    {canPrev && (
                        <div
                            aria-hidden="true"
                            style={{
                                position: 'absolute',
                                top: 0,
                                bottom: 0,
                                left: 0,
                                width: '48px',
                                background: `linear-gradient(to right, ${COLORS.darkRed}, transparent)`,
                                pointerEvents: 'none',
                                zIndex: 2
                            }}
                        />
                    )}
                    {canNext && (
                        <div
                            aria-hidden="true"
                            style={{
                                position: 'absolute',
                                top: 0,
                                bottom: 0,
                                right: 0,
                                width: '56px',
                                background: `linear-gradient(to left, ${COLORS.darkRed}, transparent)`,
                                pointerEvents: 'none',
                                zIndex: 2
                            }}
                        />
                    )}

                    <div
                        ref={trackRef}
                        onScroll={updateButtons}
                        className="hide-scrollbar"
                        style={{
                            display: 'flex',
                            gap: '1.5rem',
                            overflowX: 'auto',
                            scrollSnapType: 'x mandatory',
                            paddingBottom: '0.5rem'
                        }}
                    >
                        {EXCURSIONS.map((exc, idx) => (
                            <div
                                key={idx}
                                style={{
                                    minWidth: '310px',
                                    height: '220px',
                                    position: 'relative',
                                    borderRadius: '10px',
                                    overflow: 'hidden',
                                    border: `1.5px solid rgba(205, 202, 150, 0.7)`,
                                    scrollSnapAlign: 'start',
                                    flexShrink: 0,
                                    transition: 'border-color 0.3s ease, transform 0.35s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = '#D4AF37';
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    const img = e.currentTarget.querySelector('img');
                                    if (img) img.style.transform = 'scale(1.07)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = 'rgba(205, 202, 150, 0.7)';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    const img = e.currentTarget.querySelector('img');
                                    if (img) img.style.transform = 'scale(1)';
                                }}
                            >
                                <img
                                    src={exc.image}
                                    alt={exc.name}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)'
                                    }}
                                />
                                <div style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'linear-gradient(to top, rgba(22, 12, 7, 0.9) 0%, rgba(22, 12, 7, 0.25) 55%, transparent 100%)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'flex-end',
                                    padding: '1.5rem'
                                }}>
                                    <h3 style={{
                                        color: COLORS.cream,
                                        fontSize: '1.45rem',
                                        fontFamily: 'var(--font-display)',
                                        fontWeight: '600',
                                        marginBottom: '0.25rem'
                                    }}>{exc.name}</h3>
                                    <p style={{
                                        color: COLORS.sage,
                                        fontSize: '0.88rem',
                                        fontFamily: 'var(--font-body)',
                                        opacity: 0.9,
                                        margin: 0
                                    }}>{exc.location}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
