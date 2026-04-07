import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const mainJsPath = path.join(__dirname, 'src/main.js');
const styleScssPath = path.join(__dirname, 'src/style.scss');
const indexHtmlPath = path.join(__dirname, 'index.html');

// 1. Refactor SCSS
let scss = fs.readFileSync(styleScssPath, 'utf8');

// Add html scroll-behavior
if (!scss.includes('scroll-behavior: smooth;')) {
    scss = `html {\n  scroll-behavior: smooth;\n}\n\n` + scss;
}

// Fixed Header and padding top on app
scss = scss.replace(/\.header \{([\s\S]*?)\}/, (match, contents) => {
    if (contents.includes('position: fixed;')) return match; // Already fixed
    return `.header {${contents}\n  position: fixed;\n  top: 0;\n  left: 0;\n  z-index: 1000;\n  background-color: #AFD4E2;\n  box-shadow: 0 4px 20px rgba(0,0,0,0.05);\n}`;
});

scss = scss.replace(/#app \{([\s\S]*?)\}/, (match, contents) => {
    if (contents.includes('padding-top:')) return match;
    return `#app {${contents}\n  padding-top: 104px; /* Offset for fixed header */\n}`;
});
fs.writeFileSync(styleScssPath, scss);

// 2. Refactor main.js
let js = fs.readFileSync(mainJsPath, 'utf8');
if (!js.includes('AOS from')) {
    const importStr = `import AOS from 'aos';\nimport 'aos/dist/aos.css';\n`;
    js = importStr + js;
}
if (!js.includes('AOS.init')) {
    js = js.replace(/document\.addEventListener\('DOMContentLoaded',\s*\(\)\s*=>\s*\{/, `document.addEventListener('DOMContentLoaded', () => {\n    AOS.init({\n        duration: 800,\n        once: true,\n        offset: 100\n    });`);
}
fs.writeFileSync(mainJsPath, js);

// 3. Refactor index.html
let html = fs.readFileSync(indexHtmlPath, 'utf8');

// Header items
html = html.replace(/<div class="logo">/, '<div class="logo" data-aos="fade-in">');
html = html.replace(/<nav class="navbar"/, '<nav class="navbar" data-aos="fade-in" data-aos-delay="100"');
html = html.replace(/<button class="burger-menu"/, '<button class="burger-menu" data-aos="fade-in" data-aos-delay="100"');

// Hero section
html = html.replace(/<div class="hero-content">/, '<div class="hero-content" data-aos="fade-in" data-aos-delay="200">');
html = html.replace(/<div class="hero-image">/, '<div class="hero-image" data-aos="fade-in" data-aos-delay="400">');

// About section
html = html.replace(/<div class="about-image">/, '<div class="about-image" data-aos="fade-in" data-aos-delay="100">');
html = html.replace(/<div class="about-content">/, '<div class="about-content" data-aos="fade-in" data-aos-delay="300">');

// Projects section
html = html.replace(/<div class="projects-header">/, '<div class="projects-header" data-aos="fade-in">');
// Apply stagger effect to project cards based on sequence (we use a simple counter replacing them one by one)
let delay = 100;
while (html.includes('<div class="swiper-slide project-card">')) {
    html = html.replace('<div class="swiper-slide project-card">', `<div class="swiper-slide project-card" data-aos="fade-in" data-aos-delay="${delay}">`);
    delay += 100;
}

// Testimonial section
html = html.replace(/<div class="testimonial-header">/, '<div class="testimonial-header" data-aos="fade-in" data-aos-delay="100">');
html = html.replace(/<div class="testimonial-slider-container">/, '<div class="testimonial-slider-container" data-aos="fade-in" data-aos-delay="200">');

// Contact
html = html.replace(/<div class="contact-left">/, '<div class="contact-left" data-aos="fade-in">');
html = html.replace(/<div class="contact-right">/, '<div class="contact-right" data-aos="fade-in" data-aos-delay="200">');

// Footer
html = html.replace(/<div class="footer-top">/, '<div class="footer-top" data-aos="fade-in">');
html = html.replace(/<div class="footer-bottom">/, '<div class="footer-bottom" data-aos="fade-in" data-aos-delay="200">');

fs.writeFileSync(indexHtmlPath, html);
console.log('AOS injected and configured successfully');
