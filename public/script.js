// Broton - Clean Professional JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize smooth entrance animations
    initAnimations();
    // Initialize background audio playback
    initAudio();

    function initAnimations() {
        // Animate BROTON text entrance (SVG text)
        anime({
            targets: '.nucleus-text',
            scale: [0.5, 1],
            opacity: [0, 1],
            duration: 1200,
            easing: 'easeOutBack',
            delay: 200
        });

        // Animate orbit groups entrance (keeps circles' stroke width stable)
        anime({
            targets: '.orbit-group',
            scale: [0.9, 1],
            opacity: [0, 1],
            duration: 900,
            easing: 'easeOutQuad',
            delay: anime.stagger(120, { start: 400 })
        });

        // Animate electrons entrance (SVG circles)
        anime({
            targets: '.electron',
            scale: [0, 1],
            opacity: [0, 1],
            duration: 500,
            easing: 'easeOutBack',
            delay: anime.stagger(50, { start: 900 })
        });

        // Animate navigation entrance
        anime({
            targets: '.nav-link',
            translateY: [30, 0],
            opacity: [0, 1],
            duration: 800,
            easing: 'easeOutQuart',
            delay: anime.stagger(100, {start: 2400})
        });
    }

    function initAudio() {
        const audio = document.getElementById('bg-audio');
        if (!audio) return;

        audio.volume = 0.6;

        // Try to autoplay where allowed
        const tryPlay = () => audio.play().catch(() => {/* ignored: will require gesture */});
        tryPlay();

        // Fallback: start on first user gesture
        const resumeOnGesture = () => {
            audio.play().then(() => {
                window.removeEventListener('click', resumeOnGesture);
                window.removeEventListener('touchstart', resumeOnGesture);
                window.removeEventListener('keydown', resumeOnGesture);
            }).catch(() => {/* keep listeners if still blocked */});
        };
        window.addEventListener('click', resumeOnGesture, { once: false });
        window.addEventListener('touchstart', resumeOnGesture, { once: false });
        window.addEventListener('keydown', resumeOnGesture, { once: false });
    }

    // Subtle hover effects for navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.05,
                duration: 300,
                easing: 'easeOutQuart'
            });
        });

        link.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 300,
                easing: 'easeOutQuart'
            });
        });
    });

    // Subtle atom interaction on hover
    const atomSvg = document.querySelector('.atom-svg');
    if (atomSvg) {
        atomSvg.addEventListener('mouseenter', function() {
            anime({
                targets: '.orbit-group',
                scale: 1.03,
                duration: 500,
                easing: 'easeOutQuart'
            });
        });

        atomSvg.addEventListener('mouseleave', function() {
            anime({
                targets: '.orbit-group',
                scale: 1,
                duration: 500,
                easing: 'easeOutQuart'
            });
        });
    }
});
