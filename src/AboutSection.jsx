import { AfricanPatternCircle } from './AfricanPatternCircle';
import { COLORS, CORE_VALUES } from './COLORS';
import { Reveal } from './Reveal';

// About Section Component
export const AboutSection = ({ PatternBackground }) => (
    <section id="about" style={{
        background: COLORS.sage,
        padding: '6rem 2rem',
        position: 'relative',
        overflow: 'hidden'
    }}>
        <AfricanPatternCircle
            patternSrc="/pattern2_african.svg"
            position="right"
            size={520}
            opacity={0.22}
            color={COLORS.darkRed}
            spinDuration={100}
        />
        {PatternBackground && <PatternBackground color={COLORS.darkRed} opacity={0.1} />}

        <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem',
            alignItems: 'center',
            position: 'relative',
            zIndex: 1
        }}>
            <Reveal y={28} duration={0.75}>
                <div style={{
                    position: 'relative',
                    height: '500px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    boxShadow: '0 16px 40px rgba(35, 20, 11, 0.18)'
                }}>
                    <img src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800" alt="Safari" style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }} />
                </div>
            </Reveal>

            <div>
                <Reveal delay={0.08}>
                    <h2 style={{
                        fontSize: 'clamp(2.5rem, 4.5vw, 3.5rem)',
                        color: COLORS.darkRed,
                        fontFamily: 'var(--font-display)',
                        marginBottom: '1.5rem',
                        fontWeight: '600',
                        letterSpacing: '1px'
                    }}>About Mercelk Tours</h2>
                    <p style={{
                        fontSize: '1.1rem',
                        lineHeight: '1.8',
                        color: COLORS.brown,
                        fontFamily: 'var(--font-body)',
                        marginBottom: '2rem'
                    }}>
                        To create unforgettable travel experiences that connect people with Kenya's rich wildlife, culture, and landscapes while promoting sustainable and responsible tourism.
                    </p>
                </Reveal>

                <div style={{
                    display: 'grid',
                    gap: '1.5rem',
                    marginTop: '3rem'
                }}>
                    {CORE_VALUES.map((value, idx) => (
                        <Reveal key={idx} delay={0.12 + idx * 0.08} x={18} y={0}>
                            <div style={{
                                background: 'white',
                                padding: '1.5rem',
                                borderRadius: '8px',
                                border: `2px solid ${value.color}`,
                                transform: `translateX(${idx * 8}px)`,
                                boxShadow: '0 4px 15px rgba(139,0,0,0.1)',
                                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = `translateX(${idx * 8}px) translateY(-4px)`;
                                    e.currentTarget.style.boxShadow = '0 10px 24px rgba(139,0,0,0.18)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = `translateX(${idx * 8}px)`;
                                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(139,0,0,0.1)';
                                }}>
                                <h3 style={{
                                    color: value.color,
                                    marginBottom: '0.5rem',
                                    fontSize: '1.35rem',
                                    fontFamily: 'var(--font-display)',
                                    fontWeight: '600'
                                }}>{value.title}</h3>
                                <p style={{
                                    color: COLORS.brown,
                                    margin: 0,
                                    fontFamily: 'var(--font-body)'
                                }}>{value.desc}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </div>
    </section>
);