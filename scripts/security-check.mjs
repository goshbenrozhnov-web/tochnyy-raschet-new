import fs from 'node:fs';

const read = path => fs.readFileSync(path, 'utf8');
const html = read('everytool/index.html');
const js = read('everytool/app.js');
const sw = read('everytool/sw.js');
const manifest = JSON.parse(read('everytool/manifest.webmanifest'));
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };

check(/Content-Security-Policy/.test(html), 'Main page must define a CSP.');
check(/script-src 'self'/.test(html) && !/script-src[^"]*unsafe-inline/.test(html), 'Main CSP must not allow inline scripts.');
check(/style-src 'self'/.test(html) && !/style-src[^"]*unsafe-inline/.test(html), 'Main CSP must not allow inline styles.');
check(!/<script>/.test(html), 'Inline script block detected in main HTML.');
check(!/\sstyle=/.test(html), 'Inline style attribute detected in main HTML.');
check(/<script src="\.\/app\.js" defer><\/script>/.test(html), 'External app.js must be loaded with defer.');
check(/<link rel="stylesheet" href="\.\/app\.css">/.test(html), 'External app.css must be linked.');
check(!/\beval\s*\(|new Function\s*\(|\.innerHTML\s*=|insertAdjacentHTML\s*\(/.test(js), 'Potentially dangerous JavaScript HTML/eval sink detected.');
check(/textContent/.test(js), 'QR output should be rendered as text.');
check(/w\.opener=null/.test(js), 'New PDF window must have its opener severed.');
check(/request\.method !== 'GET'/.test(sw), 'Service worker must ignore non-GET requests.');
check(/CORE_URLS\.has\(url\.href\)/.test(sw), 'Service worker must cache only allowlisted app assets.');
check(manifest.scope === './', 'PWA manifest scope must remain app-local.');
check(manifest.start_url === './', 'PWA start_url must remain app-local.');

if (failures.length) {
  console.error('EVERYTOOL security checks FAILED:');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
console.log('EVERYTOOL security checks passed.');
