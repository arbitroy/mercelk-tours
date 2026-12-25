import { useState } from 'react';
import { COLORS } from './COLORS';

// Tour Card Component
export const TourCard = ({ tour, onViewDetails }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            style={{
                position: 'relative',
                height: '500px',
                borderRadius: '10px',
                overflow: 'hidden',
                border: `2px solid ${isHovered ? '#D4AF37' : COLORS.darkRed}`,
                cursor: 'pointer',
                transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
                boxShadow: isHovered
                    ? '0 22px 44px rgba(35, 20, 11, 0.28)'
                    : '0 8px 24px rgba(35, 20, 11, 0.12)',
                transition: 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease, border-color 0.3s ease'
            }}
            onClick={onViewDetails}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <img
                src={tour.image}
                alt={tour.name}
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: isHovered ? 'scale(1.06)' : 'scale(1)',
                    transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)'
                }}
            />
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: isHovered
                        ? 'linear-gradient(to top, rgba(110, 0, 0, 0.92) 0%, rgba(110, 0, 0, 0.62) 55%, rgba(0, 0, 0, 0.22) 100%)'
                        : 'linear-gradient(to top, rgba(22, 12, 7, 0.9) 0%, rgba(22, 12, 7, 0.42) 55%, rgba(0, 0, 0, 0.12) 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '2rem',
                    transition: 'background 0.4s ease'
                }}
            >
                <h3 style={{
                    color: COLORS.cream,
                    fontSize: '2.15rem',
                    marginBottom: '0.35rem',
                    fontFamily: 'var(--font-display)',
                    fontWeight: '600',
                    lineHeight: 1.1
                }}>{tour.name}</h3>
                <p style={{
                    color: COLORS.sage,
                    fontSize: '1.05rem',
                    marginBottom: '0.75rem',
                    fontFamily: 'var(--font-body)',
                    fontWeight: '500'
                }}>{tour.subtitle}</p>
                <p style={{
                    color: '#D4AF37',
                    fontSize: '0.9rem',
                    letterSpacing: '0.5px',
                    marginBottom: '0.5rem',
                    fontFamily: 'var(--font-body)',
                    fontWeight: '500'
                }}>{tour.days}</p>
                <p style={{
                    color: COLORS.cream,
                    fontSize: '0.88rem',
                    lineHeight: 1.5,
                    opacity: 0.85,
                    fontFamily: 'var(--font-body)',
                    marginBottom: '1.25rem'
                }}>{tour.itinerary}</p>
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        onViewDetails();
                    }}
                    style={{
                        background: isHovered ? '#D4AF37' : COLORS.sage,
                        color: '#23140B',
                        border: 'none',
                        padding: '0.75rem 2rem',
                        borderRadius: '999px',
                        cursor: 'pointer',
                        fontSize: '0.95rem',
                        fontFamily: 'var(--font-body)',
                        fontWeight: '600',
                        alignSelf: 'flex-start',
                        transition: 'background-color 0.3s ease, transform 0.3s ease'
                    }}
                >
                    View Details
                </button>
            </div>
        </div>
    );
};
