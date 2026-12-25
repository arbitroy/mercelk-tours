import { useEffect, useState } from 'react';
import { COLORS } from './COLORS';

// ============= COMPONENTS =============
// Header Component
export const Header = ({ onMenuToggle, isMenuOpen }) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isSolid = scrolled || isMenuOpen;
    const textColor = isSolid ? COLORS.darkRed : COLORS.cream;

    return (
        <header className={`site-header${isSolid ? ' site-header--scrolled' : ''}`}>
            <a
                href="#hero"
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    textDecoration: 'none',
                    color: textColor,
                    transition: 'color 0.3s ease',
                    minWidth: 0
                }}
            >
                <img
                    src="/mercelk_logo.png"
                    alt="Mercelk Tours Logo"
                    className="site-header__logo"
                />
                <span className="site-header__brand">MERCELK TOURS</span>
            </a>

            <button
                onClick={onMenuToggle}
                aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMenuOpen}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    color: textColor,
                    fontWeight: '600',
                    fontSize: '0.95rem',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    fontFamily: 'var(--font-body)',
                    flexShrink: 0,
                    transition: 'color 0.3s ease'
                }}
            >
                <span>{isMenuOpen ? 'Close' : 'Menu'}</span>
                <div style={{
                    width: '16px',
                    height: '16px',
                    position: 'relative',
                    transform: isMenuOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                    transition: 'transform 0.3s ease'
                }}>
                    <span style={{
                        position: 'absolute',
                        left: '50%',
                        top: '50%',
                        width: '100%',
                        height: '2px',
                        background: 'currentColor',
                        transform: 'translate(-50%, -50%)'
                    }} />
                    <span style={{
                        position: 'absolute',
                        left: '50%',
                        top: '50%',
                        width: '100%',
                        height: '2px',
                        background: 'currentColor',
                        transform: 'translate(-50%, -50%) rotate(90deg)'
                    }} />
                </div>
            </button>
        </header>
    );
};
