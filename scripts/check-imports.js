const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const src = path.join(root, 'src');

function walk(dir) {
  const files = [];
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) files.push(...walk(full));
    else if (full.endsWith('.js') || full.endsWith('.jsx')) files.push(full);
  }
  return files;
}

const importRegex = /import\s+[^'\"]+['\"]([^'\"]+)['\"]/g;
const files = walk(src);
let missing = [];
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  let m;
  while ((m = importRegex.exec(content)) !== null) {
    const imp = m[1];
    if (imp.startsWith('.') ) {
      // resolve
      const abs = path.resolve(path.dirname(file), imp);
      const candidates = [abs, abs + '.js', abs + '.jsx', abs + '/index.js', abs + '/index.jsx'];
      const exists = candidates.some(c => fs.existsSync(c));
      if (!exists) missing.push({file: path.relative(root, file), import: imp, checked: candidates});
    }
  }
}

if (missing.length === 0) {
  console.log('All relative imports resolved.');
  process.exit(0);
}

console.log('Missing imports:');
for (const m of missing) {
  console.log(`- ${m.file} -> ${m.import}`);
  console.log('  checked:');
  for (const c of m.checked) console.log('    ' + path.relative(root, c));
}
process.exit(1);
