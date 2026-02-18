const sass = require('sass');
const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, '../assets/scss/components');
const outputDir = path.join(__dirname, '../assets/css/components');
const rootDir = path.join(__dirname, '..');

function compileDirectory(currentDir, relativePath = '') {
    const files = fs.readdirSync(currentDir);

    files.forEach(file => {
        const fullPath = path.join(currentDir, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            compileDirectory(fullPath, path.join(relativePath, file));
        } else if (file.startsWith('_') && file.endsWith('.scss')) {
            const componentName = file.substring(1, file.length - 5);
            const targetSubDir = path.join(outputDir, relativePath);

            if (!fs.existsSync(targetSubDir)) {
                fs.mkdirSync(targetSubDir, { recursive: true });
            }

            const inputFile = fullPath;
            const outputFile = path.join(targetSubDir, `${componentName}.css`);

            console.log(`Compiling ${path.join(relativePath, componentName)}...`);

            try {
                const result = sass.compile(inputFile, {
                    loadPaths: [path.join(rootDir, 'assets/scss')],
                    sourceMap: true
                });

                // Fix image paths: replace ../img with ../../img (need more dots if nested deeper)
                // Fix image paths: normalize to /assets/img (absolute from root)
                let css = result.css;
                css = css.replace(/url\(['"]?(\.\.\/)*assets\/img/g, 'url("/assets/img');
                css = css.replace(/url\(['"]?(\.\.\/)+img/g, 'url("/assets/img');

                fs.writeFileSync(outputFile, css);
                console.log(`Successfully compiled to ${outputFile}`);
            } catch (err) {
                console.error(`Error compiling ${componentName}:`, err);
            }
        }
    });
}

compileDirectory(componentsDir);

