
document.addEventListener('DOMContentLoaded', () => {
    const bars = document.querySelectorAll('.graphic-bar');
    const container = document.querySelector('.hero-graphics');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                bars.forEach((bar, index) => {
                    setTimeout(() => {
                        bar.style.transform = 'translateX(0)';
                        bar.style.opacity = '1';
                    }, index * 150);
                });
            }
        });
    }, { threshold: 0.5 });

    observer.observe(container);
});

