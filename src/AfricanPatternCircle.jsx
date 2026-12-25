export const AfricanPatternCircle = ({
    patternSrc,
    position = 'left',
    size = 500,
    opacity = 0.28,
    color = '#8B0000',
    spinDuration = 95,
    reverse = false,
    top = '50%'
}) => {
    const isLeft = position === 'left';

    return (
        <div
            aria-hidden="true"
            style={{
                position: 'absolute',
                [isLeft ? 'left' : 'right']: `-${size * 0.44}px`,
                top,
                transform: 'translateY(-50%)',
                width: `${size}px`,
                height: `${size}px`,
                pointerEvents: 'none',
                zIndex: 0,
                opacity
            }}
        >
            {/* Outer subtle halo ring */}
            <div
                style={{
                    position: 'absolute',
                    inset: '-14px',
                    borderRadius: '50%',
                    border: `1.5px dashed ${color}`,
                    opacity: 0.45,
                    animation: `africanSpin ${spinDuration * 1.4}s linear infinite ${reverse ? 'normal' : 'reverse'}`
                }}
            />

            {/* Main masked & tinted rotating African medallion */}
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: color,
                    WebkitMaskImage: `url(${patternSrc})`,
                    maskImage: `url(${patternSrc})`,
                    WebkitMaskSize: 'contain',
                    maskSize: 'contain',
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                    WebkitMaskPosition: 'center',
                    maskPosition: 'center',
                    animation: `africanSpin ${spinDuration}s linear infinite ${reverse ? 'reverse' : 'normal'}`,
                    willChange: 'transform'
                }}
            />
        </div>
    );
};
