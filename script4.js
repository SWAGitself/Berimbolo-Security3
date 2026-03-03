const animateBars = () => {
    const graphicsContainer = document.querySelector('.hero-graphics');
    const bars = document.querySelectorAll('.graphic-bar');

    const options = {
        threshold: 0.2 
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                bars.forEach((bar, index) => {
                    setTimeout(() => {
                        bar.style.transform = 'translateX(0)';
                        bar.style.opacity = '1';
                    }, index * 150);
                });
                observer.unobserve(entry.target);
            }
        });
    }, options);

    if (graphicsContainer) {
        observer.observe(graphicsContainer);
    }
};

document.addEventListener('DOMContentLoaded', animateBars);