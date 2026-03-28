const fs = require('fs');
const path = require('path');

function walk(d, l=[]) {
  fs.readdirSync(d).forEach(f => {
    const df = path.join(d, f);
    if (fs.statSync(df).isDirectory()) {
      walk(df, l);
    } else if (df.endsWith('.jsx')) {
      l.push(df);
    }
  });
  return l;
}

const files = walk('C:/Users/navee/OneDrive/Desktop/project/frontend/src');
files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  content = content.replace(/>\$\{/g, '>₹{');
  content = content.replace(/`\$\$\{/g, '`₹${');
  
  // also check spaces or quotes before $ like > ${ or "${
  content = content.replace(/> \$\{/g, '> ₹{');
  content = content.replace(/"\$\{/g, '"₹{'); // e.g. placeholder="${price}" if any

  // also replace direct $ followed by a number if there's any hardcoded. But mostly it's expressions.
  fs.writeFileSync(f, content);
});
console.log('Currency replaced successfully');
