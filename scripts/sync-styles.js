const fs = require('fs');
const path = require('path');

const projectRoots = [
    '/Users/mba12/Desktop/neogreens-ui/src/assets/scss',
    '/Users/mba12/Desktop/fanzart/fanzartfans-ui/src/assets/scss'
];

const destRoot = '/Users/mba12/Desktop/component-collections/assets/scss/components';
const componentsRoot = '/Users/mba12/Desktop/component-collections/components';

// Helper to find SCSS files recursively
function getAllScssFiles(dir) {
    if (!fs.existsSync(dir)) return [];
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(getAllScssFiles(file));
        } else {
            if (file.endsWith('.scss')) results.push(file);
        }
    });
    return results;
}

// Helper to extract first class from HTML
function getRootClass(htmlPath) {
    const content = fs.readFileSync(htmlPath, 'utf8');
    const match = content.match(/class=["']([^"'\s]+)/);
    return match ? match[1] : null;
}

// Helper to extract CSS block
function extractBlock(scssContent, className) {
    // Escape regex special chars in className
    const escapedClass = className.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\.${escapedClass}\\s*\\{`, 'g');
    const match = regex.exec(scssContent);
    if (!match) return null;

    let startIndex = match.index;
    let openBraces = 0;
    let endIndex = -1;
    let foundStart = false;

    for (let i = startIndex; i < scssContent.length; i++) {
        const char = scssContent[i];
        if (char === '{') {
            openBraces++;
            foundStart = true;
        } else if (char === '}') {
            openBraces--;
        }

        if (foundStart && openBraces === 0) {
            endIndex = i + 1;
            break;
        }
    }

    if (endIndex !== -1) {
        return scssContent.substring(startIndex, endIndex);
    }
    return null;
}

// Main logic
console.log('Scanning source SCSS files...');
const scssFiles = projectRoots.flatMap(getAllScssFiles);
console.log(`Found ${scssFiles.length} SCSS files.`);

const components = []; // Collect list of { htmlPath, name, scssPath }

function walkComponents(dir) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            walkComponents(fullPath);
        } else if (file.endsWith('.html')) {
            const relPath = path.relative(componentsRoot, fullPath);
            // Construct target SCSS path: _filename.scss, preserving folder structure
            const scssRelPath = path.dirname(relPath);
            const scssName = '_' + path.basename(relPath, '.html') + '.scss';
            const targetScss = path.join(destRoot, scssRelPath, scssName);

            components.push({
                htmlPath: fullPath,
                targetScss,
                rootClass: getRootClass(fullPath)
            });
        }
    });
}

walkComponents(componentsRoot);
console.log(`Found ${components.length} components.`);

let matched = 0;
components.forEach(comp => {
    if (!comp.rootClass) {
        console.log(`No class found for ${path.basename(comp.htmlPath)}`);
        return;
    }

    let found = false;
    for (const file of scssFiles) {
        const content = fs.readFileSync(file, 'utf8');
        const block = extractBlock(content, comp.rootClass);
        if (block) {
            // Write to target
            fs.mkdirSync(path.dirname(comp.targetScss), { recursive: true });
            fs.writeFileSync(comp.targetScss, block);
            console.log(`✅ ${path.basename(comp.htmlPath)} (.${comp.rootClass}) -> Found in ${path.basename(file)}`);
            found = true;
            matched++;
            break; // Stop after first match
        }
    }
    if (!found) {
        console.log(`❌ ${path.basename(comp.htmlPath)} (.${comp.rootClass}) -> Not found in any source SCSS.`);
    }
});

console.log(`Sync complete. Matched ${matched}/${components.length} components.`);
