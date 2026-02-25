import fs from 'fs';
import path from 'path';

async function extract() {
  try {
    const res = await fetch('https://master-control-erp-114603794307.us-west1.run.app/');
    const html = await res.text();
    
    const match = html.match(/<script type="importmap">(.*?)<\/script>/s);
    if (!match) {
      console.log("No importmap found");
      return;
    }
    
    const importmap = JSON.parse(match[1]);
    const imports = importmap.imports;
    
    for (const [key, value] of Object.entries(imports)) {
      if (key.startsWith('@/') && typeof value === 'string' && value.startsWith('data:application/javascript;base64,')) {
        const base64 = value.split(',')[1];
        const content = Buffer.from(base64, 'base64').toString('utf-8');
        
        // Save as .js since it's compiled JS
        let filePath = path.join(process.cwd(), 'src', key.replace('@/', '') + '.js');
        
        const dir = path.dirname(filePath);
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }
        
        fs.writeFileSync(filePath, content);
        console.log(`Wrote ${filePath}`);
      }
    }
    
    // Extract styles and HTML body
    const styleMatches = [...html.matchAll(/<style>(.*?)<\/style>/gs)];
    if (styleMatches.length > 0) {
      const allStyles = styleMatches.map(m => m[1]).join('\n\n');
      fs.writeFileSync(path.join(process.cwd(), 'src', 'extracted-styles.css'), allStyles);
      console.log('Wrote extracted-styles.css');
    }
    
  } catch (e) {
    console.error(e);
  }
}

extract();
