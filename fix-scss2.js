import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const styleScssPath = path.join(__dirname, 'src/style.scss');

let scss = fs.readFileSync(styleScssPath, 'utf8');

// 1. In @media (max-width: 1024px)
// Replacement for .hero-section
scss = scss.replace(
    /\.hero-section\s*\{\s*padding:\s*0\s*40px;\s*flex-direction:\s*column-reverse;\s*text-align:\s*center;\s*gap:\s*40px;\s*\}/g,
    '.hero-section {\n    padding: 0 40px;\n  }\n\n  .hero-container {\n    flex-direction: column-reverse;\n    text-align: center;\n    gap: 40px;\n  }'
);

// Replacement for .about-section
scss = scss.replace(
    /\.about-section\s*\{\s*padding:\s*60px\s*40px;\s*flex-direction:\s*column;\s*text-align:\s*center;\s*gap:\s*40px;\s*\}/g,
    '.about-section {\n    padding: 60px 40px;\n  }\n\n  .about-container {\n    flex-direction: column;\n    text-align: center;\n    gap: 40px;\n  }'
);

// 2. In @media (max-width: 768px)
scss = scss.replace(
    /\.header\s*\{\s*padding:\s*20px\s*0;\s*flex-direction:\s*column;\s*gap:\s*20px;\s*\}/g,
    '.header {\n    padding: 20px 0;\n  }\n\n  .burger-menu {\n    display: flex;\n  }'
);

scss = scss.replace(
    /\.navbar\s*\.nav-links\s*\{\s*gap:\s*20px;\s*flex-wrap:\s*wrap;\s*justify-content:\s*center;\s*\}/g,
    `.navbar {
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
      flex-wrap: nowrap;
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
  }`
);

fs.writeFileSync(styleScssPath, scss);
console.log("SCSS updated beautifully!");
