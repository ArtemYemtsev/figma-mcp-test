import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const indexHtmlPath = path.join(__dirname, 'index.html');
const styleScssPath = path.join(__dirname, 'src/style.scss');

// 1. Refactor HTML
let html = fs.readFileSync(indexHtmlPath, 'utf8');

// Header
html = html.replace(
    /<header class="header">([\s\S]*?)<\/header>/,
    '<header class="header">\n      <div class="container header-container">$1      </div>\n    </header>'
);

// Hero
html = html.replace(
    /<section class="hero-section">([\s\S]*?)(<\/section>)/,
    '<section class="hero-section">\n      <div class="container hero-container">$1      </div>\n    $2'
);

// About
html = html.replace(
    /<section class="about-section">([\s\S]*?)(<\/section>)/,
    '<section class="about-section">\n      <div class="container about-container">$1      </div>\n    $2'
);

// Projects
html = html.replace(
    /<section class="projects-section">([\s\S]*?)(<\/section>)/,
    '<section class="projects-section">\n      <div class="container projects-container">$1      </div>\n    $2'
);

// Testimonial
html = html.replace(
    /<section class="testimonial-section">([\s\S]*?)(<\/section>)/,
    '<section class="testimonial-section">\n        <div class="container testimonial-container">$1        </div>\n      $2'
);

// Contact & Footer already have containers, just add .container to them
html = html.replace('class="contact-container"', 'class="container contact-container"');
html = html.replace('class="footer-container"', 'class="container footer-container"');

fs.writeFileSync(indexHtmlPath, html);

// 2. Refactor SCSS
let scss = fs.readFileSync(styleScssPath, 'utf8');

// We need to inject the generic .container class at the top (after basic resets, say around line 39 before basic body styling)
const containerCss = `
.container {
  max-width: 1440px;
  width: 100%;
  margin: 0 auto;
  padding: 0 165px;
}
`;
scss = scss.replace(/(body \{)/, containerCss + '\n$1');

// Now modify the flex containers logic:
// What used to be flex on .header -> .header-container
scss = scss.replace(/\.header \{([\s\S]*?)\}/, (match, contents) => {
    let newContents = contents.replace(/padding: 40px 165px;/, 'padding: 40px 0;');
    return `.header-container {${newContents}}\n.header { width: 100%; }`;
});

// .hero-section -> .hero-container
scss = scss.replace(/\.hero-section \{([\s\S]*?)\}/, (match, contents) => {
    let newContents = contents.replace(/padding: 100px 0 100px 100px;/, 'padding: 100px 0;');
    return `.hero-container {${newContents}}\n.hero-section { width: 100%; overflow: hidden; }`; // Overflow to hide image bleeding
});

// .about-section -> .about-container
scss = scss.replace(/\.about-section \{([\s\S]*?)\}/, (match, contents) => {
    let newContents = contents.replace(/padding: 100px 100px;/, 'padding: 100px 0;');
    newContents = newContents.replace(/display: flex;/, 'display: flex;');
    return `.about-container {${newContents}}\n.about-section { width: 100%; background: #fff; }`;
});

// .projects-section doesn't have flex, just padding
scss = scss.replace(/\.projects-section \{([\s\S]*?)\}/, (match, contents) => {
    let newContents = contents.replace(/padding: 100px 0;/, 'padding: 100px 0;');
    return `.projects-section { width: 100%; }\n.projects-container {${newContents}}`;
});

// .testimonial-section
scss = scss.replace(/\.testimonial-section \{([\s\S]*?)\}/, (match, contents) => {
    let newContents = contents.replace(/padding: 100px 0;/, 'padding: 100px 0;');
    return `.testimonial-section { width: 100%; }\n.testimonial-container {${newContents}}`;
});

// .contact-container already existed, just remove horizontal paddings
scss = scss.replace(/\.contact-container \{([\s\S]*?)\}/, (match, contents) => {
    let newContents = contents.replace(/padding: 0 165px;/, 'padding: 0;');
    return `.contact-container {${newContents}}`;
});

// .footer-container already existed, remove horizontal paddings
scss = scss.replace(/\.footer-container \{([\s\S]*?)\}/, (match, contents) => {
    let newContents = contents.replace(/padding: 0 165px;/, 'padding: 0;');
    return `.footer-container {${newContents}}`;
});

// Let's remove the horizontal padding in media queries too
// 1024px
scss = scss.replace(/@media \(max-width: 1024px\) \{([\s\S]*?)\}/, (match, contents) => {
    let modified = contents
        .replace(/padding: 30px 40px;/g, 'padding: 30px 0;')
        .replace(/padding: 0 40px;/g, 'padding: 0;')
        .replace(/padding: 60px 40px;/g, 'padding: 60px 0;');
    return `@media (max-width: 1024px) {\n  .container { padding: 0 40px; }\n${modified}}`;
});

// 768px
scss = scss.replace(/@media \(max-width: 768px\) \{([\s\S]*?)\}/g, (match, contents) => {
    let modified = contents
        .replace(/padding: 20px;/g, 'padding: 20px 0;')
        .replace(/padding: 0 20px;/g, 'padding: 0;')
        .replace(/padding: 40px 20px;/g, 'padding: 40px 0;')
        .replace(/padding: 60px 20px;/g, 'padding: 60px 0;');
    return `@media (max-width: 768px) {\n  .container { padding: 0 20px; }\n${modified}}`;
});

fs.writeFileSync(styleScssPath, scss);

console.log("Refactoring complete");
