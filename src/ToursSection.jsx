import { useState } from 'react';
import { AIR_TOURS, COLORS, ROAD_TOURS } from './COLORS';
import { TourCard } from './TourCard';
import { TourDetailModal } from './TourDetailModal';
import { AfricanPatternCircle } from './AfricanPatternCircle';
import { Reveal } from './Reveal';

// Tours Section Component
export const ToursSection = ({ PatternBackground }) => {
    const [activeTab, setActiveTab] = useState('road');
    const [selectedTour, setSelectedTour] = useState(null);

    return (
        <>
            <section id="tours" style={{
                background: `linear-gradient(to bottom, ${COLORS.sage}, #fff)`,
                padding: '6rem 2rem',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <AfricanPatternCircle
                    patternSrc="/pattern1_african.svg"
                    position="left"
                    size={520}
                    opacity={0.2}
                    color={COLORS.darkRed}
                    spinDuration={110}
                    reverse
                />
                {PatternBackground && (
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        zIndex: 0
                    }}>
                        <PatternBackground color={COLORS.darkRed} opacity={0.09} />
                    </div>
                )}

                <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
                    <Reveal>
                        <h2 style={{
                            fontSize: 'clamp(2.8rem, 5vw, 4rem)',
                            color: COLORS.darkRed,
                            textAlign: 'center',
                            fontFamily: 'var(--font-display)',
                            marginBottom: '2.5rem',
                            fontWeight: '600',
                            letterSpacing: '1px'
                        }}>Featured Safari Packages</h2>
                    </Reveal>

                    {/* Animated sliding pill tab bar */}
                    <Reveal delay={0.08} style={{ display: 'flex', justifyContent: 'center', marginBottom: '3rem' }}>
                        <div
                            role="tablist"
                            aria-label="Safari package type"
                            style={{
                                position: 'relative',
                                display: 'inline-grid',
                                gridTemplateColumns: '1fr 1fr',
                                padding: '5px',
                                borderRadius: '999px',
                                border: `2px solid ${COLORS.darkRed}`,
                                background: 'rgba(255, 255, 255, 0.55)',
                                backdropFilter: 'blur(6px)'
                            }}
                        >
                            {/* Sliding crimson indicator */}
                            <div
                                aria-hidden="true"
                                style={{
                                    position: 'absolute',
                                    top: '5px',
                                    bottom: '5px',
                                    left: '5px',
                                    width: 'calc(50% - 5px)',
                                    borderRadius: '999px',
                                    background: COLORS.darkRed,
                                    transform: activeTab === 'road' ? 'translateX(0)' : 'translateX(100%)',
                                    transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                                    zIndex: 0
                                }}
                            />
                            {[
                                { id: 'road', label: 'Road Safaris' },
                                { id: 'air', label: 'Air Safaris' }
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    role="tab"
                                    aria-selected={activeTab === tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    style={{
                                        position: 'relative',
                                        zIndex: 1,
                                        background: 'transparent',
                                        color: activeTab === tab.id ? COLORS.cream : COLORS.darkRed,
                                        border: 'none',
                                        padding: '0.85rem 2.4rem',
                                        fontSize: '1.05rem',
                                        cursor: 'pointer',
                                        borderRadius: '999px',
                                        transition: 'color 0.3s ease',
                                        fontFamily: 'var(--font-body)',
                                        fontWeight: '500',
                                        whiteSpace: 'nowrap'
                                    }}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </Reveal>

                    <div
                        key={activeTab}
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                            gap: '2rem',
                            animation: 'tabContentIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both'
                        }}
                    >
                        {(activeTab === 'road' ? ROAD_TOURS : AIR_TOURS).map((tour, idx) => (
                            <div
                                key={tour.name}
                                style={{
                                    animation: `tabContentIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 0.06}s both`
                                }}
                            >
                                <TourCard tour={tour} onViewDetails={() => setSelectedTour(tour)} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {selectedTour && (
                <TourDetailModal
                    tour={selectedTour}
                    onClose={() => setSelectedTour(null)}
                />
            )}
        </>
    );
};
