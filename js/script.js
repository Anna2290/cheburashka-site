document.addEventListener('DOMContentLoaded', () => {
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    const form = document.getElementById('contactForm');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('.btn-submit');
            
            btn.innerHTML = 'Отправка... ✈️';
            btn.style.backgroundColor = '#FF6B00'; 

            setTimeout(() => {
                btn.innerHTML = 'Письмо доставлено! ✅';
                form.reset();
                
                setTimeout(() => {
                    btn.innerHTML = '📮 ОТПРАВИТЬ';
                    btn.style.backgroundColor = '#FF9F00';
                }, 3000);
            }, 1500);
        });
    }
});