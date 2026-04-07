import AOS from 'aos';
import 'aos/dist/aos.css';
import './style.scss';
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 800,
        once: true,
        offset: 100
    });
    new Swiper('.projects-slider', {
        modules: [Navigation],
        slidesPerView: 1.2,
        spaceBetween: 20,
        navigation: {
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
        },
        breakpoints: {
            768: {
                slidesPerView: 2.2,
                spaceBetween: 30
            },
            1024: {
                slidesPerView: 3.5,
                spaceBetween: 30
            }
        }
    });

    new Swiper('.testimonial-slider', {
        modules: [Navigation],
        slidesPerView: 1,
        spaceBetween: 30,
        navigation: {
            nextEl: '.swiper-button-next-testimonial',
            prevEl: '.swiper-button-prev-testimonial',
        }
    });
});


    // Burger Menu Logic
    const burgerMenu = document.getElementById('burger-menu');
    const navbar = document.getElementById('navbar');
    
    if (burgerMenu && navbar) {
        burgerMenu.addEventListener('click', () => {
            burgerMenu.classList.toggle('active');
            navbar.classList.toggle('active');
        });
        
        const navLinks = document.querySelectorAll('.nav-links a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burgerMenu.classList.remove('active');
                navbar.classList.remove('active');
            });
        });
    }
