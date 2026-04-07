import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const mainJsPath = path.join(__dirname, 'src/main.js');
const styleScssPath = path.join(__dirname, 'src/style.scss');

// 1. Refactor main.js
let js = fs.readFileSync(mainJsPath, 'utf8');
if (!js.includes('burgerMenu')) {
    js += `\n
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
`;
    fs.writeFileSync(mainJsPath, js);
}

// 2. Refactor SCSS
let scss = fs.readFileSync(styleScssPath, 'utf8');

// Insert .burger-menu default styles
if (!scss.includes('.burger-menu {')) {
    scss = scss.replace(/\.navbar \{/, `.burger-menu {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: transparent;
  border: none;
  cursor: pointer;
  z-index: 1000;

  .bar {
    width: 24px;
    height: 3px;
    background: #1E3240;
    transition: 0.3s all ease;
  }
}

.navbar {`);
}

// Fix 1024px
scss = scss.replace(/@media \(max-width: 1024px\) \{([\s\S]*?)\}/, (match, contents) => {
    let modified = contents;
    // Hero
    modified = modified.replace(/\.hero-section \{([\s\S]*?)flex-direction: column-reverse;([\s\S]*?)\}/, '.hero-container {$1flex-direction: column-reverse;$2}');

    // About
    modified = modified.replace(/\.about-section \{([\s\S]*?)padding: 60px 0;([\s\S]*?)flex-direction: column;([\s\S]*?)\}/, '.about-section { padding: 60px 0; }\n  .about-container { flex-direction: column;$3}');
    modified = modified.replace(/\.about-section \{([\s\S]*?)padding: 60px 40px;([\s\S]*?)flex-direction: column;([\s\S]*?)\}/, '.about-section { padding: 60px 0; }\n  .about-container { flex-direction: column;$3}');

    return `@media (max-width: 1024px) {${modified}}`;
});

// Fix 768px
scss = scss.replace(/@media \(max-width: 768px\) \{([\s\S]*?)\}/g, (match, contents) => {
    let modified = contents;

    // Header remove flex
    modified = modified.replace(/\.header \{([\s\S]*?)flex-direction: column;([\s\S]*?)\}/, '.header {$1$2}');
    // Just in case gap was left
    modified = modified.replace(/\.header \{([\s\S]*?)gap: 20px;([\s\S]*?)\}/, '.header {$1$2}');

    // Navbar and Burger menu inject
    modified = modified.replace(/\.navbar \.nav-links \{([\s\S]*?)\}/, `.burger-menu {
    display: flex;
  }

  .navbar {
    position: fixed;
    top: 0;
    right: -100%;
    width: 250px;
    height: 100vh;
    background: #fff;
    box-shadow: -2px 0 10px rgba(0,0,0,0.1);
    z-index: 999;
    padding-top: 80px;
    transition: right 0.3s ease;

    &.active {
      right: 0;
    }

    .nav-links {
      flex-direction: column;
      gap: 30px;
      padding-left: 30px;
      align-items: flex-start;
    }
  }

  .burger-menu.active .bar:nth-child(1) {
    transform: translateY(8px) rotate(45deg);
  }
  .burger-menu.active .bar:nth-child(2) {
    opacity: 0;
  }
  .burger-menu.active .bar:nth-child(3) {
    transform: translateY(-8px) rotate(-45deg);
  }`);

    return `@media (max-width: 768px) {${modified}}`;
});

fs.writeFileSync(styleScssPath, scss);
console.log('Fixed SCSS and JS');
