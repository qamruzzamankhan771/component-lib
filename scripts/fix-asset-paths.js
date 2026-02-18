#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, '../components');

function fixAssetPaths(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    const original = content;

    // Replace ../../assets with assets
    content = content.replace(/\.\.\/\.\.\/assets/g, 'assets');

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`✅ Fixed: ${path.relative(componentsDir, filePath)}`);
        return true;
    }
    return false;
}

function walkDirectory(dir) {
    let fixedCount = 0;
    const files = fs.readdirSync(dir);

    files.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            fixedCount += walkDirectory(fullPath);
        } else if (file.endsWith('.html')) {
            if (fixAssetPaths(fullPath)) {
                fixedCount++;
            }
        }
    });

    return fixedCount;
}

console.log('🔧 Fixing asset paths in all components...\n');
const fixed = walkDirectory(componentsDir);
console.log(`\n✨ Fixed ${fixed} file(s)`);
