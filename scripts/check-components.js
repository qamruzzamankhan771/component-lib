#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, '../components');
const results = {
    total: 0,
    withHtml: 0,
    withScss: 0,
    withCss: 0,
    complete: 0,
    issues: []
};

function checkComponent(htmlPath, relativePath) {
    results.total++;
    const name = relativePath;

    // Check HTML
    const hasHtml = fs.existsSync(htmlPath);
    if (hasHtml) results.withHtml++;

    // Check SCSS
    const scssPath = htmlPath
        .replace('/components/', '/assets/scss/components/')
        .replace('.html', '.scss')
        .replace(/([^/]+)\.scss$/, '_$1.scss');
    const hasScss = fs.existsSync(scssPath);
    if (hasScss) results.withScss++;

    // Check compiled CSS
    const cssPath = htmlPath
        .replace('/components/', '/assets/css/components/')
        .replace('.html', '.css');
    const hasCss = fs.existsSync(cssPath);
    if (hasCss) results.withCss++;

    // Check if complete
    const isComplete = hasHtml && hasScss && hasCss;
    if (isComplete) {
        results.complete++;
        console.log(`✅ ${name}`);
    } else {
        const missing = [];
        if (!hasHtml) missing.push('HTML');
        if (!hasScss) missing.push('SCSS');
        if (!hasCss) missing.push('CSS');
        console.log(`⚠️  ${name} - Missing: ${missing.join(', ')}`);
        results.issues.push({ name, missing });
    }
}

function walkComponents(dir, basePath = '') {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            walkComponents(fullPath, path.join(basePath, file));
        } else if (file.endsWith('.html')) {
            const relativePath = basePath ? `${basePath}/${file.replace('.html', '')}` : file.replace('.html', '');
            checkComponent(fullPath, relativePath);
        }
    });
}

console.log('\n🔍 Component Health Check\n');
console.log('='.repeat(50));
walkComponents(componentsDir);

console.log('\n' + '='.repeat(50));
console.log('\n📊 Summary:');
console.log(`   Total Components: ${results.total}`);
console.log(`   ✅ Complete (HTML + SCSS + CSS): ${results.complete}`);
console.log(`   📄 With HTML: ${results.withHtml}`);
console.log(`   🎨 With SCSS: ${results.withScss}`);
console.log(`   💅 With Compiled CSS: ${results.withCss}`);

if (results.issues.length > 0) {
    console.log(`\n⚠️  ${results.issues.length} component(s) need attention`);
} else {
    console.log('\n🎉 All components are complete!');
}

console.log('\n');
